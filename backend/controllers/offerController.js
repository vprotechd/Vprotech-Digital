
import asyncHandler from "express-async-handler";
import mongoose from "mongoose";
import Offer from "../models/Offer.js";

// ======================================================
// HELPERS
// ======================================================

const throwBadRequest = (message) => {
  const error = new Error(message);
  error.statusCode = 400;
  throw error;
};

const parseBoolean = (value, defaultValue = true) => {
  if (value === undefined || value === null || value === "") {
    return defaultValue;
  }

  return value === true || value === "true";
};

// Generate slug from course name when one is not supplied.
const generateSlug = (name = "") => {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

// Only one course OR all courses.
const normalizeCourseSelection = (body, existingOffer = null) => {
  const appliesTo =
    body.appliesTo !== undefined
      ? body.appliesTo
      : existingOffer?.appliesTo || "selected";

  if (!["selected", "all"].includes(appliesTo)) {
    throwBadRequest("Invalid offer application type");
  }

  // ALL COURSES
  if (appliesTo === "all") {
    return {
      appliesTo: "all",
      courseName: "All Courses",
      courseSlug: "",
      courseSlugs: [],
    };
  }

  // SINGLE COURSE
  const courseName =
    body.courseName !== undefined
      ? String(body.courseName).trim()
      : existingOffer?.courseName || "";

  let courseSlug =
    body.courseSlug !== undefined
      ? String(body.courseSlug).trim()
      : existingOffer?.courseSlug || "";

  // Support older records that only contain courseSlugs.
  if (!courseSlug && Array.isArray(body.courseSlugs)) {
    courseSlug = body.courseSlugs[0] || "";
  }

  if (!courseSlug && existingOffer?.courseSlugs?.length) {
    courseSlug = existingOffer.courseSlugs[0];
  }

  // Generate slug from course name if necessary.
  if (!courseSlug && courseName) {
    courseSlug = generateSlug(courseName);
  }

  if (!courseName || !courseSlug) {
    throwBadRequest("Please select a course");
  }

  return {
    appliesTo: "selected",
    courseName,
    courseSlug,
    courseSlugs: [courseSlug],
  };
};

const getOfferPricing = ({
  originalPrice,
  offerPrice,
  discountPercentage,
}) => {
  const hasOriginalPrice =
    originalPrice !== undefined &&
    originalPrice !== null &&
    originalPrice !== "";

  const hasOfferPrice =
    offerPrice !== undefined &&
    offerPrice !== null &&
    offerPrice !== "";

  const hasDiscount =
    discountPercentage !== undefined &&
    discountPercentage !== null &&
    discountPercentage !== "";

  const original = hasOriginalPrice ? Number(originalPrice) : null;
  const discounted = hasOfferPrice ? Number(offerPrice) : null;

  let discount = hasDiscount ? Number(discountPercentage) : 0;

  if (
    (original !== null && !Number.isFinite(original)) ||
    (discounted !== null && !Number.isFinite(discounted)) ||
    !Number.isFinite(discount)
  ) {
    throwBadRequest("Invalid offer pricing values");
  }

  if (original !== null && original < 0) {
    throwBadRequest("Original price cannot be negative");
  }

  if (discounted !== null && discounted < 0) {
    throwBadRequest("Offer price cannot be negative");
  }

  if (discount < 0 || discount > 100) {
    throwBadRequest("Discount percentage must be between 0 and 100");
  }

  if (
    original !== null &&
    discounted !== null &&
    discounted > original
  ) {
    throwBadRequest("Offer price cannot be greater than original price");
  }

  if (original !== null && discounted !== null && !hasDiscount) {
    discount =
      original > 0
        ? Math.round(((original - discounted) / original) * 100)
        : 0;
  }

  return {
    originalPrice: original,
    offerPrice: discounted,
    discountPercentage: discount,
  };
};

const validateDates = (startDate, endDate) => {
  const start = startDate ? new Date(startDate) : null;
  const end = endDate ? new Date(endDate) : null;

  if (
    (start && Number.isNaN(start.getTime())) ||
    (end && Number.isNaN(end.getTime()))
  ) {
    throwBadRequest("Invalid offer date");
  }

  if (start && end && end < start) {
    throwBadRequest("End date cannot be before start date");
  }

  return { start, end };
};

const normalizeOffer = (offer) => {
  const courseSlug =
    offer.courseSlug ||
    offer.courseSlugs?.[0] ||
    "";

  return {
    ...offer,
    appliesTo: offer.appliesTo || "selected",
    courseName:
      offer.appliesTo === "all"
        ? "All Courses"
        : offer.courseName || "",
    courseSlug:
      offer.appliesTo === "all" ? "" : courseSlug,
    courseSlugs:
      offer.appliesTo === "all"
        ? []
        : courseSlug
          ? [courseSlug]
          : [],
  };
};

// ======================================================
// GET POPUP OFFERS
// GET /api/offers/popup
// ======================================================

export const getPopupOffers = asyncHandler(async (req, res) => {
  res.set("Cache-Control", "no-store");

  const now = new Date();

  const offers = await Offer.find({
    isActive: { $ne: false },
    showPopup: { $ne: false },

    $and: [
      {
        $or: [
          { startDate: null },
          { startDate: { $exists: false } },
          { startDate: { $lte: now } },
        ],
      },
      {
        $or: [
          { endDate: null },
          { endDate: { $exists: false } },
          { endDate: { $gte: now } },
        ],
      },
    ],
  })
    .sort({ priority: -1, createdAt: -1 })
    .select("-createdBy -__v")
    .lean();

  res.status(200).json({
    success: true,
    count: offers.length,
    data: offers.map(normalizeOffer),
  });
});

// ======================================================
// GET ALL OFFERS - ADMIN
// GET /api/offers/admin/all
// ======================================================

export const getAdminOffers = asyncHandler(async (req, res) => {
  const offers = await Offer.find()
    .sort({ priority: -1, createdAt: -1 })
    .populate("createdBy", "name email")
    .select("-__v")
    .lean();

  res.status(200).json({
    success: true,
    count: offers.length,
    data: offers.map(normalizeOffer),
  });
});

// ======================================================
// GET SINGLE OFFER - ADMIN
// GET /api/offers/:id
// ======================================================

export const getOfferById = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    throwBadRequest("Invalid offer ID");
  }

  const offer = await Offer.findById(req.params.id);

  if (!offer) {
    res.status(404);
    throw new Error("Offer not found");
  }

  res.status(200).json({
    success: true,
    data: normalizeOffer(offer.toObject()),
  });
});

// ======================================================
// CREATE OFFER - ADMIN
// POST /api/offers
// ======================================================

export const createOffer = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    image,
    originalPrice,
    offerPrice,
    discountPercentage,
    buttonText,
    buttonLink,
    startDate,
    endDate,
    priority,
  } = req.body;

  if (!title || !String(title).trim()) {
    throwBadRequest("Offer title is required");
  }

  const courseSelection = normalizeCourseSelection(req.body);

  const pricing = getOfferPricing({
    originalPrice,
    offerPrice,
    discountPercentage,
  });

  const { start, end } = validateDates(startDate, endDate);

  const offer = await Offer.create({
    title: String(title).trim(),

    ...courseSelection,
    ...pricing,

    description: description || "",
    image: image || "",

    buttonText: buttonText || "View Course",
    buttonLink: buttonLink || "/courses",

    isActive: parseBoolean(req.body.isActive, true),
    showPopup: parseBoolean(req.body.showPopup, true),

    startDate: start,
    endDate: end,

    priority: Number(priority) || 0,
    createdBy: req.user?._id,
  });

  res.status(201).json({
    success: true,
    message: "Offer created successfully",
    data: offer,
  });
});

// ======================================================
// UPDATE OFFER - ADMIN
// PUT /api/offers/:id
// ======================================================

export const updateOffer = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    throwBadRequest("Invalid offer ID");
  }

  const offer = await Offer.findById(req.params.id);

  if (!offer) {
    res.status(404);
    throw new Error("Offer not found");
  }

  const {
    title,
    description,
    image,
    originalPrice,
    offerPrice,
    discountPercentage,
    buttonText,
    buttonLink,
    startDate,
    endDate,
    priority,
  } = req.body;

  if (title !== undefined) {
    if (!String(title).trim()) {
      throwBadRequest("Offer title is required");
    }

    offer.title = String(title).trim();
  }

  // Update course selection when selection fields are supplied.
  if (
    req.body.appliesTo !== undefined ||
    req.body.courseSlug !== undefined ||
    req.body.courseName !== undefined ||
    req.body.courseSlugs !== undefined
  ) {
    const courseSelection = normalizeCourseSelection(
      req.body,
      offer
    );

    Object.assign(offer, courseSelection);
  }

  if (description !== undefined) offer.description = description;
  if (image !== undefined) offer.image = image;
  if (buttonText !== undefined) offer.buttonText = buttonText;
  if (buttonLink !== undefined) offer.buttonLink = buttonLink;

  if (req.body.isActive !== undefined) {
    offer.isActive = parseBoolean(req.body.isActive);
  }

  if (req.body.showPopup !== undefined) {
    offer.showPopup = parseBoolean(req.body.showPopup);
  }

  if (
    originalPrice !== undefined ||
    offerPrice !== undefined ||
    discountPercentage !== undefined
  ) {
    const pricing = getOfferPricing({
      originalPrice:
        originalPrice !== undefined
          ? originalPrice
          : offer.originalPrice,

      offerPrice:
        offerPrice !== undefined
          ? offerPrice
          : offer.offerPrice,

      discountPercentage:
        discountPercentage !== undefined
          ? discountPercentage
          : offer.discountPercentage,
    });

    Object.assign(offer, pricing);
  }

  const newStartDate =
    startDate !== undefined ? startDate : offer.startDate;

  const newEndDate =
    endDate !== undefined ? endDate : offer.endDate;

  const { start, end } = validateDates(newStartDate, newEndDate);

  offer.startDate = start;
  offer.endDate = end;

  if (priority !== undefined) {
    offer.priority = Number(priority) || 0;
  }

  const updatedOffer = await offer.save();

  res.status(200).json({
    success: true,
    message: "Offer updated successfully",
    data: updatedOffer,
  });
});

// ======================================================
// DELETE OFFER - ADMIN
// DELETE /api/offers/:id
// ======================================================

export const deleteOffer = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    throwBadRequest("Invalid offer ID");
  }

  const offer = await Offer.findById(req.params.id);

  if (!offer) {
    res.status(404);
    throw new Error("Offer not found");
  }

  await offer.deleteOne();

  res.status(200).json({
    success: true,
    message: "Offer deleted successfully",
  });
});

// ======================================================
// TOGGLE ACTIVE STATUS - ADMIN
// PATCH /api/offers/:id/toggle
// ======================================================

export const toggleOfferStatus = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    throwBadRequest("Invalid offer ID");
  }

  const offer = await Offer.findById(req.params.id);

  if (!offer) {
    res.status(404);
    throw new Error("Offer not found");
  }

  offer.isActive = !offer.isActive;
  await offer.save();

  res.status(200).json({
    success: true,
    message: `Offer ${offer.isActive ? "activated" : "deactivated"} successfully`,
    data: offer,
  });
});

// ======================================================
// TOGGLE POPUP VISIBILITY - ADMIN
// PATCH /api/offers/:id/toggle-popup
// ======================================================

export const toggleOfferPopup = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    throwBadRequest("Invalid offer ID");
  }

  const offer = await Offer.findById(req.params.id);

  if (!offer) {
    res.status(404);
    throw new Error("Offer not found");
  }

  offer.showPopup = !offer.showPopup;
  await offer.save();

  res.status(200).json({
    success: true,
    message: `Popup ${offer.showPopup ? "enabled" : "disabled"} successfully`,
    data: offer,
  });
});
