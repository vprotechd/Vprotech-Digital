
import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Power,
  X,
  Save,
} from "lucide-react";

import { offerService } from "../../services/api";
import { toast, Toaster } from "react-hot-toast";
import "./AdminOffers.css";

// ============================================
// COURSE IMAGES
// ============================================

import cCppImage from "../../assets/images/courses/c-cpp.jpg";
import webDesigningImage from "../../assets/images/courses/web-designing.jpg";
import digitalMarketingImage from "../../assets/images/courses/digital-marketing.jpg";
import javaPythonImage from "../../assets/images/courses/java-python.jpg";
import javascriptImage from "../../assets/images/courses/javascript.jpg";
import machineLearningImage from "../../assets/images/courses/machine-learning.jpg";
import iotImage from "../../assets/images/courses/iot.jpg";
import networkingImage from "../../assets/images/courses/networking.jpg";
import dataScienceImage from "../../assets/images/courses/data-science.jpg";
import artificialIntelligenceImage from "../../assets/images/courses/artificial-intelligence.jpg";
import autocadMechanicalImage from "../../assets/images/courses/autocad-mechanical.jpg";
import autocadCivilImage from "../../assets/images/courses/autocad-civil.jpg";
import solidworksImage from "../../assets/images/courses/solidworks.jpg";
import catiaImage from "../../assets/images/courses/catia.jpg";
import creoImage from "../../assets/images/courses/creo.jpg";
import staadProImage from "../../assets/images/courses/staad-pro.jpg";
import revitImage from "../../assets/images/courses/revit.jpg";
import matlabImage from "../../assets/images/courses/matlab.jpg";
import embeddedSystemImage from "../../assets/images/courses/embedded-system.jpg";
import roboticsImage from "../../assets/images/courses/robotics.jpg";
import fullStackImage from "../../assets/images/courses/fulls.jpg";
import ethicalHackingImage from "../../assets/images/courses/ethical.jpg";
import cyberSecurityImage from "../../assets/images/courses/cyber.jpg";
import dataAnalyticsImage from "../../assets/images/courses/data-analytics.jpg";
import webGraphicsImage from "../../assets/images/courses/web-graphics.jpg";
import appDevelopmentImage from "../../assets/images/courses/app-development.jpg";
import flutterImage from "../../assets/images/courses/flutter.jpg";
import primaveraImage from "../../assets/images/courses/primavera.jpg";
import etabsImage from "../../assets/images/courses/etabs.jpg";
import vlsiVhdlImage from "../../assets/images/courses/vlsi-vhdl.jpg";
import plcScadaImage from "../../assets/images/courses/plc-scada.jpg";

// ============================================
// COURSES
// ============================================

const courses = [
  { name: "C/C++", slug: "c-cpp", image: cCppImage },
  { name: "Web Designing", slug: "web-designing", image: webDesigningImage },
  { name: "Digital Marketing", slug: "digital-marketing", image: digitalMarketingImage },
  { name: "Java & Python", slug: "java-python", image: javaPythonImage },
  { name: "JavaScript", slug: "javascript", image: javascriptImage },
  { name: "Machine Learning", slug: "machine-learning", image: machineLearningImage },
  { name: "IoT", slug: "iot", image: iotImage },
  { name: "Networking", slug: "networking", image: networkingImage },
  { name: "Data Science", slug: "data-science", image: dataScienceImage },
  { name: "Artificial Intelligence", slug: "artificial-intelligence", image: artificialIntelligenceImage },
  { name: "AutoCAD Mechanical", slug: "autocad-mechanical", image: autocadMechanicalImage },
  { name: "AutoCAD Civil", slug: "autocad-civil", image: autocadCivilImage },
  { name: "SolidWorks", slug: "solidworks", image: solidworksImage },
  { name: "CATIA", slug: "catia", image: catiaImage },
  { name: "Creo", slug: "creo", image: creoImage },
  { name: "STAAD Pro", slug: "staad-pro", image: staadProImage },
  { name: "Revit", slug: "revit", image: revitImage },
  { name: "MATLAB", slug: "matlab", image: matlabImage },
  { name: "Embedded System", slug: "embedded-system", image: embeddedSystemImage },
  { name: "Robotics", slug: "robotics", image: roboticsImage },
  { name: "Full Stack Development", slug: "full-stack", image: fullStackImage },
  { name: "Ethical Hacking", slug: "ethical-hacking", image: ethicalHackingImage },
  { name: "Cyber Security", slug: "cyber-security", image: cyberSecurityImage },
  { name: "Data Analytics", slug: "data-analytics", image: dataAnalyticsImage },
  { name: "Web Graphics", slug: "web-graphics", image: webGraphicsImage },
  { name: "App Development", slug: "app-development", image: appDevelopmentImage },
  { name: "Flutter", slug: "flutter", image: flutterImage },
  { name: "Primavera", slug: "primavera", image: primaveraImage },
  { name: "ETABS", slug: "etabs", image: etabsImage },
  { name: "VLSI & VHDL", slug: "vlsi-vhdl", image: vlsiVhdlImage },
  { name: "PLC & SCADA", slug: "plc-scada", image: plcScadaImage },
];

// ============================================
// COURSE HELPERS
// ============================================

const findCourse = (value) => {
  if (!value || value === "All Courses") return null;

  return courses.find(
    (course) =>
      course.name === value ||
      course.slug === value
  );
};

const getOfferCourseValue = (offer) => {
  if (offer?.appliesTo === "all") {
    return "all";
  }

  const value =
    offer?.courseSlug ||
    offer?.courseName ||
    offer?.courseSlugs?.[0] ||
    "";

  return findCourse(value)?.name || value;
};

const getCourseImage = (offer) => {
  if (!offer) return "";

  if (offer.image && !offer.image.startsWith("/src/")) {
    return offer.image;
  }

  const course = findCourse(getOfferCourseValue(offer));

  return course?.image || "";
};

// ============================================
// PRICE VALIDATION
// ============================================

const hasValidPrice = (price) => {
  if (
    price === null ||
    price === undefined ||
    price === ""
  ) {
    return false;
  }

  const numericPrice = Number(price);

  return Number.isFinite(numericPrice) && numericPrice > 0;
};

// ============================================
// EMPTY FORM
// ============================================

const emptyForm = {
  title: "",
  appliesTo: "selected",
  courseSlugs: [],
  courseName: "",
  courseSlug: "",
  description: "",
  image: "",
  originalPrice: "",
  offerPrice: "",
  discountPercentage: "",
  buttonText: "View Course",
  buttonLink: "/courses",
  isActive: true,
  showPopup: true,
  startDate: "",
  endDate: "",
  priority: 0,
};

// ============================================
// ADMIN OFFERS
// ============================================

const AdminOffers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ ...emptyForm });

  // ==========================================
  // FETCH OFFERS
  // ==========================================

  const fetchOffers = async () => {
    try {
      setLoading(true);

      const response = await offerService.getAdminOffers();

      setOffers(response.data || []);
    } catch (error) {
      console.error("Failed to load offers:", error);

      toast.error(
        error.response?.data?.message ||
        "Failed to load offers"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  // ==========================================
  // NORMAL INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ==========================================
  // COURSE DROPDOWN
  // ==========================================

  const handleCourseDropdownChange = (e) => {
    const value = e.target.value;

    // ALL COURSES
    if (value === "all") {
      setForm((previous) => ({
        ...previous,
        appliesTo: "all",
        courseName: "All Courses",
        courseSlug: "All Courses",
        courseSlugs: ["All Courses"],
        image: previous.image,
      }));

      return;
    }

    // NO COURSE SELECTED
    if (!value) {
      setForm((previous) => ({
        ...previous,
        appliesTo: "selected",
        courseName: "",
        courseSlug: "",
        courseSlugs: [],
        image: "",
      }));

      return;
    }

    const selectedCourse = courses.find(
      (course) => course.name === value
    );

    if (!selectedCourse) {
      toast.error("Invalid course selection");
      return;
    }

    // INDIVIDUAL COURSE
    setForm((previous) => ({
      ...previous,
      appliesTo: "selected",
      courseName: selectedCourse.name,
      courseSlug: selectedCourse.name,
      courseSlugs: [selectedCourse.name],
      image: selectedCourse.image,
    }));
  };

  // ==========================================
  // RESET FORM
  // ==========================================

  const resetForm = () => {
    setForm({ ...emptyForm });
    setEditingId(null);
    setShowForm(false);
  };

  // ==========================================
  // SUBMIT OFFER
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      toast.error("Please enter an offer title");
      return;
    }

    if (
      form.appliesTo === "selected" &&
      !findCourse(form.courseName)
    ) {
      toast.error("Please select a valid course");
      return;
    }

    const isAllCourses = form.appliesTo === "all";

    const selectedCourse = isAllCourses
      ? null
      : findCourse(form.courseName);

    const payload = {
      ...form,

      appliesTo: isAllCourses ? "all" : "selected",

      courseName: isAllCourses
        ? "All Courses"
        : selectedCourse.name,

      courseSlug: isAllCourses
        ? "All Courses"
        : selectedCourse.name,

      courseSlugs: isAllCourses
        ? ["All Courses"]
        : [selectedCourse.name],

      image: form.image || "",

      // Empty optional prices are saved as null.
      originalPrice:
        form.originalPrice === ""
          ? null
          : Number(form.originalPrice),

      offerPrice:
        form.offerPrice === ""
          ? null
          : Number(form.offerPrice),

      discountPercentage:
        form.discountPercentage === ""
          ? 0
          : Number(form.discountPercentage),

      priority: Number(form.priority || 0),
    };

    try {
      if (editingId) {
        await offerService.updateOffer(editingId, payload);
        toast.success("Offer updated successfully");
      } else {
        await offerService.createOffer(payload);
        toast.success("Offer created successfully");
      }

      resetForm();
      await fetchOffers();
    } catch (error) {
      console.error("Failed to save offer:", error);

      toast.error(
        error.response?.data?.message ||
        "Failed to save offer"
      );
    }
  };

  // ==========================================
  // EDIT OFFER
  // ==========================================

  const handleEdit = (offer) => {
    const isAllCourses = offer.appliesTo === "all";

    const courseValue = getOfferCourseValue(offer);
    const selectedCourse = findCourse(courseValue);

    setEditingId(offer._id);

    setForm({
      title: offer.title || "",

      appliesTo: isAllCourses ? "all" : "selected",

      courseName: isAllCourses
        ? "All Courses"
        : selectedCourse?.name || "",

      courseSlug: isAllCourses
        ? "All Courses"
        : selectedCourse?.name || "",

      courseSlugs: isAllCourses
        ? ["All Courses"]
        : selectedCourse
          ? [selectedCourse.name]
          : [],

      description: offer.description || "",
      image: getCourseImage(offer),

      // Hide previously saved zero prices in the edit form.
      originalPrice: hasValidPrice(offer.originalPrice)
        ? offer.originalPrice
        : "",

      offerPrice: hasValidPrice(offer.offerPrice)
        ? offer.offerPrice
        : "",

      discountPercentage: offer.discountPercentage ?? "",

      buttonText: offer.buttonText || "View Course",
      buttonLink: offer.buttonLink || "/courses",

      isActive: offer.isActive ?? true,
      showPopup: offer.showPopup ?? true,

      startDate: offer.startDate
        ? offer.startDate.slice(0, 10)
        : "",

      endDate: offer.endDate
        ? offer.endDate.slice(0, 10)
        : "",

      priority: offer.priority ?? 0,
    });

    setShowForm(true);
  };

  // ==========================================
  // DELETE OFFER
  // ==========================================

  const handleDelete = (id) => {
    toast(
      (t) => (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <strong>
            Are you sure you want to delete this offer?
          </strong>

          <div
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "flex-end",
            }}
          >
            <button
              onClick={() => toast.dismiss(t.id)}
              style={{
                padding: "7px 14px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                background: "#fff",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>

            <button
              onClick={async () => {
                toast.dismiss(t.id);

                try {
                  await offerService.deleteOffer(id);

                  toast.success("Offer deleted successfully");
                  await fetchOffers();
                } catch (error) {
                  toast.error(
                    error.response?.data?.message ||
                    "Failed to delete offer"
                  );
                }
              }}
              style={{
                padding: "7px 14px",
                border: "none",
                borderRadius: "6px",
                background: "#ef4444",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ),
      {
        duration: Infinity,
        position: "top-right",
      }
    );
  };

  // ==========================================
  // TOGGLE ACTIVE STATUS
  // ==========================================

  const handleToggle = async (id) => {
    try {
      await offerService.toggleStatus(id);

      toast.success("Offer status updated");
      await fetchOffers();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed to update status"
      );
    }
  };

  // ==========================================
  // TOGGLE POPUP
  // ==========================================

  const handleTogglePopup = async (id) => {
    try {
      await offerService.togglePopup(id);

      toast.success("Popup visibility updated");
      await fetchOffers();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed to update popup"
      );
    }
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="admin-offers">
      <Toaster
        position="top-right"
        toastOptions={{ duration: 3000 }}
      />

      {/* HEADER */}

      <div className="admin-offers-header">
        <div>
          <h2>Course Offers</h2>
          <p>
            Manage promotional offers shown on the homepage.
          </p>
        </div>

        <button
          className="offer-add-btn"
          onClick={() => {
            setForm({ ...emptyForm });
            setEditingId(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add Offer
        </button>
      </div>

      {/* CREATE / EDIT FORM */}

      {showForm && (
        <div className="offer-form-card">
          <div className="offer-form-header">
            <h3>
              {editingId ? "Edit Offer" : "Create New Offer"}
            </h3>

            <button
              type="button"
              className="offer-close-btn"
              onClick={resetForm}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="offer-form-grid">

              {/* OFFER TITLE */}

              <div className="offer-field full">
                <label>Offer Title</label>

                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Christmas Special Offer"
                  required
                />
              </div>

              {/* COURSE DROPDOWN */}

              <div className="offer-field full">
                <label>Select Course</label>

                <select
                  value={
                    form.appliesTo === "all"
                      ? "all"
                      : form.courseName
                  }
                  onChange={handleCourseDropdownChange}
                  required
                >
                  <option value="">
                    Choose a course
                  </option>

                  <option value="all">
                    All Courses
                  </option>

                  {courses.map((course) => (
                    <option
                      key={course.name}
                      value={course.name}
                    >
                      {course.name}
                    </option>
                  ))}
                </select>

                {form.appliesTo === "all" && (
                  <small>
                    This offer will apply to all courses.
                  </small>
                )}

                {form.appliesTo === "selected" &&
                  form.courseName && (
                    <small>
                      Selected course: {form.courseName}
                    </small>
                  )}
              </div>

              {/* ORIGINAL PRICE */}

              <div className="offer-field">
                <label>Original Price (Optional)</label>

                <input
                  type="number"
                  name="originalPrice"
                  value={form.originalPrice}
                  onChange={handleChange}
                  placeholder="20000"
                  min="0"
                />
              </div>

              {/* OFFER PRICE */}

              <div className="offer-field">
                <label>Offer Price (Optional)</label>

                <input
                  type="number"
                  name="offerPrice"
                  value={form.offerPrice}
                  onChange={handleChange}
                  placeholder="9999"
                  min="0"
                />
              </div>

              {/* DISCOUNT */}

              <div className="offer-field">
                <label>Discount Percentage (%)</label>

                <input
                  type="number"
                  name="discountPercentage"
                  value={form.discountPercentage}
                  onChange={handleChange}
                  placeholder="20"
                  min="0"
                  max="100"
                />
              </div>

              {/* PRIORITY */}

              <div className="offer-field">
                <label>Priority</label>

                <input
                  type="number"
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  min="0"
                />
              </div>

              {/* DESCRIPTION */}

              <div className="offer-field full">
                <label>Description</label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe your special offer..."
                  rows="4"
                />
              </div>

              {/* IMAGE */}

              <div className="offer-field full">
                <label>Image URL</label>

                <input
                  type="text"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="Course image URL"
                />

                {form.image && (
                  <div
                    style={{
                      marginTop: "10px",
                      maxWidth: "220px",
                      borderRadius: "10px",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={form.image}
                      alt="Offer"
                      style={{
                        width: "100%",
                        display: "block",
                        objectFit: "cover",
                      }}
                      onError={(e) => {
                        const fallback =
                          findCourse(form.courseName)?.image;

                        if (fallback) {
                          e.currentTarget.src = fallback;
                        }
                      }}
                    />
                  </div>
                )}
              </div>

              {/* BUTTON TEXT */}

              <div className="offer-field">
                <label>Button Text</label>

                <input
                  type="text"
                  name="buttonText"
                  value={form.buttonText}
                  onChange={handleChange}
                  placeholder="View Course"
                />
              </div>

              {/* BUTTON LINK */}

              <div className="offer-field">
                <label>Button Link</label>

                <input
                  type="text"
                  name="buttonLink"
                  value={form.buttonLink}
                  onChange={handleChange}
                  placeholder="/courses"
                />
              </div>

              {/* START DATE */}

              <div className="offer-field">
                <label>Start Date</label>

                <input
                  type="date"
                  name="startDate"
                  value={form.startDate}
                  onChange={handleChange}
                />
              </div>

              {/* END DATE */}

              <div className="offer-field">
                <label>End Date</label>

                <input
                  type="date"
                  name="endDate"
                  value={form.endDate}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* CHECKBOXES */}

            <div className="offer-checkboxes">
              <label>
                <input
                  type="checkbox"
                  name="isActive"
                  checked={form.isActive}
                  onChange={handleChange}
                />
                Active Offer
              </label>

              <label>
                <input
                  type="checkbox"
                  name="showPopup"
                  checked={form.showPopup}
                  onChange={handleChange}
                />
                Show on Homepage Popup
              </label>
            </div>

            {/* FORM ACTIONS */}

            <div className="offer-form-actions">
              <button
                type="button"
                className="offer-cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="offer-save-btn"
              >
                <Save size={18} />

                {editingId
                  ? "Update Offer"
                  : "Create Offer"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* OFFER LIST */}

      <div className="offer-list">
        {loading ? (
          <div className="offer-empty">
            Loading offers...
          </div>
        ) : offers.length === 0 ? (
          <div className="offer-empty">
            <h3>No offers created yet</h3>

            <p>
              Click "Add Offer" to create your first course offer.
            </p>
          </div>
        ) : (
          offers.map((offer) => {
            const imageUrl = getCourseImage(offer);

            const selectedCourse =
              offer.appliesTo === "all"
                ? "All Courses"
                : getOfferCourseValue(offer) || "Course";

            return (
              <div
                className="offer-admin-card"
                key={offer._id}
              >
                {/* IMAGE */}

                <div className="offer-admin-image">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={offer.title || "Course offer"}
                      onError={(e) => {
                        const fallback =
                          findCourse(getOfferCourseValue(offer))?.image;

                        if (fallback) {
                          e.currentTarget.src = fallback;
                        } else {
                          e.currentTarget.style.display = "none";
                        }
                      }}
                    />
                  ) : (
                    <div className="offer-no-image">
                      OFFER
                    </div>
                  )}

                  {offer.discountPercentage > 0 && (
                    <span className="offer-discount">
                      {offer.discountPercentage}% OFF
                    </span>
                  )}
                </div>

                {/* CONTENT */}

                <div className="offer-admin-content">
                  <div className="offer-admin-top">
                    <div>
                      <h3>{offer.title}</h3>
                      <p>{selectedCourse}</p>
                    </div>

                    <span
                      className={
                        offer.isActive
                          ? "status active"
                          : "status inactive"
                      }
                    >
                      {offer.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <p className="offer-admin-description">
                    {offer.description}
                  </p>

                  {/* PRICES */}

                  {(hasValidPrice(offer.originalPrice) ||
                    hasValidPrice(offer.offerPrice)) && (
                    <div className="offer-prices">
                      {hasValidPrice(offer.originalPrice) && (
                        <span className="original">
                          ₹
                          {Number(
                            offer.originalPrice
                          ).toLocaleString("en-IN")}
                        </span>
                      )}

                      {hasValidPrice(offer.offerPrice) && (
                        <span className="offer-price">
                          ₹
                          {Number(
                            offer.offerPrice
                          ).toLocaleString("en-IN")}
                        </span>
                      )}

                      {offer.discountPercentage > 0 && (
                        <span>
                          {offer.discountPercentage}% discount
                        </span>
                      )}
                    </div>
                  )}

                  {/* OFFER DATES */}

                  {(offer.startDate || offer.endDate) && (
                    <p
                      style={{
                        fontSize: "13px",
                        color: "#666",
                      }}
                    >
                      {offer.startDate
                        ? `From: ${new Date(
                            offer.startDate
                          ).toLocaleDateString("en-IN")}`
                        : "No start date"}

                      {" — "}

                      {offer.endDate
                        ? `Until: ${new Date(
                            offer.endDate
                          ).toLocaleDateString("en-IN")}`
                        : "No end date"}
                    </p>
                  )}

                  {/* ACTIONS */}

                  <div className="offer-admin-actions">
                    <button
                      type="button"
                      onClick={() => handleToggle(offer._id)}
                    >
                      <Power size={16} />

                      {offer.isActive
                        ? "Disable"
                        : "Enable"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleTogglePopup(offer._id)
                      }
                    >
                      {offer.showPopup
                        ? "Hide Popup"
                        : "Show Popup"}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleEdit(offer)}
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete"
                      onClick={() =>
                        handleDelete(offer._id)
                      }
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default AdminOffers;
