
import mongoose from "mongoose";

const offerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    appliesTo: {
      type: String,
      enum: ["selected", "all"],
      default: "selected",
    },

    courseSlugs: {
      type: [String],
      default: [],
    },

    courseName: {
      type: String,
      default: "",
      trim: true,
    },

    courseSlug: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    originalPrice: {
      type: Number,
      default: null,
      min: 0,
    },

    offerPrice: {
      type: Number,
      default: null,
      min: 0,
    },

    discountPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    buttonText: {
      type: String,
      default: "View Course",
    },

    buttonLink: {
      type: String,
      default: "/courses",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    showPopup: {
      type: Boolean,
      default: true,
    },

    startDate: {
      type: Date,
      default: null,
    },

    endDate: {
      type: Date,
      default: null,
    },

    priority: {
      type: Number,
      default: 0,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

// ============================================
// COURSE VALIDATION AND NORMALIZATION
// ============================================

offerSchema.pre("validate", function () {
  if (this.appliesTo === "all") {
    this.courseName = "All Courses";
    this.courseSlug = "All Courses";
    this.courseSlugs = ["All Courses"];

    return;
  }

  if (this.appliesTo === "selected") {
    const selectedName =
      this.courseName?.trim() ||
      this.courseSlug?.trim() ||
      this.courseSlugs?.[0]?.trim() ||
      "";

    if (!selectedName) {
      this.invalidate(
        "courseSlug",
        "Please select a course"
      );

      return;
    }

    // Course name is also used as the slug.
    this.courseName = selectedName;
    this.courseSlug = selectedName;
    this.courseSlugs = [selectedName];
  }
});

const Offer = mongoose.model("Offer", offerSchema);

export default Offer;
