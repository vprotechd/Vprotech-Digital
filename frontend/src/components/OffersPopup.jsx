
import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  X,
  ArrowRight,
  Tag,
  UserPlus,
} from "lucide-react";

import { offerService } from "../services/api";

import "./OffersPopup.css";

// ======================================================
// COURSE IMAGES
// ======================================================

import cCppImage from "../assets/images/courses/c-cpp.jpg";
import webDesigningImage from "../assets/images/courses/web-designing.jpg";
import digitalMarketingImage from "../assets/images/courses/digital-marketing.jpg";
import javaPythonImage from "../assets/images/courses/java-python.jpg";
import javascriptImage from "../assets/images/courses/javascript.jpg";
import machineLearningImage from "../assets/images/courses/machine-learning.jpg";
import iotImage from "../assets/images/courses/iot.jpg";
import networkingImage from "../assets/images/courses/networking.jpg";
import dataScienceImage from "../assets/images/courses/data-science.jpg";
import artificialIntelligenceImage from "../assets/images/courses/artificial-intelligence.jpg";
import autocadMechanicalImage from "../assets/images/courses/autocad-mechanical.jpg";
import autocadCivilImage from "../assets/images/courses/autocad-civil.jpg";
import solidworksImage from "../assets/images/courses/solidworks.jpg";
import catiaImage from "../assets/images/courses/catia.jpg";
import creoImage from "../assets/images/courses/creo.jpg";
import staadProImage from "../assets/images/courses/staad-pro.jpg";
import revitImage from "../assets/images/courses/revit.jpg";
import matlabImage from "../assets/images/courses/matlab.jpg";
import embeddedSystemImage from "../assets/images/courses/embedded-system.jpg";
import roboticsImage from "../assets/images/courses/robotics.jpg";

import fullStackImage from "../assets/images/courses/fulls.jpg";
import ethicalHackingImage from "../assets/images/courses/ethical.jpg";
import cyberSecurityImage from "../assets/images/courses/cyber.jpg";
import dataAnalyticsImage from "../assets/images/courses/data-analytics.jpg";
import webGraphicsImage from "../assets/images/courses/web-graphics.jpg";
import appDevelopmentImage from "../assets/images/courses/app-development.jpg";
import flutterImage from "../assets/images/courses/flutter.jpg";
import primaveraImage from "../assets/images/courses/primavera.jpg";
import etabsImage from "../assets/images/courses/etabs.jpg";
import vlsiVhdlImage from "../assets/images/courses/vlsi-vhdl.jpg";
import plcScadaImage from "../assets/images/courses/plc-scada.jpg";

// ======================================================
// COURSE IMAGE MAP
// ======================================================

const courseImages = {
  "c-cpp": cCppImage,
  "web-designing": webDesigningImage,
  "digital-marketing": digitalMarketingImage,
  "java-python": javaPythonImage,
  javascript: javascriptImage,
  "machine-learning": machineLearningImage,
  iot: iotImage,
  networking: networkingImage,
  "data-science": dataScienceImage,
  "artificial-intelligence": artificialIntelligenceImage,
  "autocad-mechanical": autocadMechanicalImage,
  "autocad-civil": autocadCivilImage,
  solidworks: solidworksImage,
  catia: catiaImage,
  creo: creoImage,
  "staad-pro": staadProImage,
  revit: revitImage,
  matlab: matlabImage,
  "embedded-system": embeddedSystemImage,
  robotics: roboticsImage,

  "full-stack": fullStackImage,
  "ethical-hacking": ethicalHackingImage,
  "cyber-security": cyberSecurityImage,
  "data-analytics": dataAnalyticsImage,
  "web-graphics": webGraphicsImage,
  "app-development": appDevelopmentImage,
  flutter: flutterImage,
  primavera: primaveraImage,
  etabs: etabsImage,
  "vlsi-vhdl": vlsiVhdlImage,
  "plc-scada": plcScadaImage,
};

// ======================================================
// GET COURSE IMAGE
// ======================================================

const getCourseImage = (offer) => {
  if (!offer) {
    return "";
  }

  const image = offer.image || "";
  const slug = offer.courseSlug || "";

  if (image.startsWith("/src/")) {
    return courseImages[slug] || "";
  }

  if (!image && slug) {
    return courseImages[slug] || "";
  }

  return image;
};

// ======================================================
// CHECK WHETHER PRICE SHOULD BE DISPLAYED
// ======================================================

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

// ======================================================
// OFFERS POPUP
// ======================================================

const OffersPopup = () => {
  const [offers, setOffers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  const repeatTimerRef = useRef(null);
  const firstPopupTimerRef = useRef(null);

  // ====================================================
  // LOAD OFFERS
  // ====================================================

  useEffect(() => {
    let cancelled = false;

    const loadOffers = async () => {
      try {
        const response = await offerService.getPopupOffers();

        if (cancelled) {
          return;
        }

        const responseData = response.data;

        const activeOffers = Array.isArray(responseData)
          ? responseData
          : Array.isArray(responseData?.data)
            ? responseData.data
            : [];

        if (activeOffers.length === 0) {
          return;
        }

        setOffers(activeOffers);
        setCurrentIndex(0);

        // FIRST POPUP — 6 SECONDS

        firstPopupTimerRef.current = setTimeout(() => {
          if (cancelled) {
            return;
          }

          setCurrentIndex(0);
          setVisible(true);
        }, 6000);
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to load offers:", error);
        }
      }
    };

    loadOffers();

    return () => {
      cancelled = true;

      if (firstPopupTimerRef.current) {
        clearTimeout(firstPopupTimerRef.current);
        firstPopupTimerRef.current = null;
      }

      if (repeatTimerRef.current) {
        clearTimeout(repeatTimerRef.current);
        repeatTimerRef.current = null;
      }
    };
  }, []);

  // ====================================================
  // AUTO SLIDE THROUGH ALL OFFERS
  // ====================================================

  useEffect(() => {
    if (!visible || offers.length <= 1) {
      return;
    }

    const autoSlideTimer = setInterval(() => {
      setCurrentIndex(
        (previous) => (previous + 1) % offers.length
      );
    }, 3000);

    return () => {
      clearInterval(autoSlideTimer);
    };
  }, [visible, offers.length]);

  // ====================================================
  // CLOSE POPUP
  // ====================================================

  const closePopup = () => {
    setVisible(false);

    if (repeatTimerRef.current) {
      clearTimeout(repeatTimerRef.current);
      repeatTimerRef.current = null;
    }

    // SHOW AGAIN AFTER 20 SECONDS

    repeatTimerRef.current = setTimeout(() => {
      setCurrentIndex(0);
      setVisible(true);
    }, 20000);
  };

  // ====================================================
  // NEXT / PREVIOUS
  // ====================================================

  const nextOffer = () => {
    setCurrentIndex(
      (previous) => (previous + 1) % offers.length
    );
  };

  const previousOffer = () => {
    setCurrentIndex(
      (previous) => (previous - 1 + offers.length) % offers.length
    );
  };

  // ====================================================
  // DON'T RENDER
  // ====================================================

  if (!visible || offers.length === 0) {
    return null;
  }

  const offer = offers[currentIndex];
  const imageUrl = getCourseImage(offer);

  // PRICE VALIDATION

  const hasOriginalPrice = hasValidPrice(offer.originalPrice);
  const hasOfferPrice = hasValidPrice(offer.offerPrice);

  // ====================================================
  // RENDER
  // ====================================================

  return (
    <div className="offers-popup">

      {/* CLOSE BUTTON */}

      <button
        className="offers-popup-close"
        onClick={closePopup}
        aria-label="Close offer"
        type="button"
      >
        <X size={22} />
      </button>

      {/* OFFER IMAGE */}

      <div className="offers-popup-image">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={offer.courseName || "Course offer"}
            onError={(event) => {
              const fallback = courseImages[offer.courseSlug];

              if (
                fallback &&
                event.currentTarget.src !== fallback
              ) {
                event.currentTarget.src = fallback;
              }
            }}
          />
        ) : (
          <div className="offers-popup-placeholder">
            <Tag size={45} />
          </div>
        )}

        {Number(offer.discountPercentage) > 0 && (
          <div className="offers-popup-discount">
            {offer.discountPercentage}% OFF
          </div>
        )}
      </div>

      {/* OFFER CONTENT */}

      <div className="offers-popup-content">

        <span className="offers-popup-label">
          SPECIAL COURSE OFFER
        </span>

        <h2>{offer.title}</h2>

        <h3>{offer.courseName}</h3>

        {offer.description && (
          <p>{offer.description}</p>
        )}

        {/* OFFER PRICES */}

        {(hasOriginalPrice || hasOfferPrice) && (
          <div className="offers-popup-price">

            {hasOriginalPrice && (
              <span className="old-price">
                ₹
                {Number(offer.originalPrice).toLocaleString(
                  "en-IN"
                )}
              </span>
            )}

            {hasOfferPrice && (
              <span className="new-price">
                ₹
                {Number(offer.offerPrice).toLocaleString(
                  "en-IN"
                )}
              </span>
            )}

          </div>
        )}

        {/* BUTTONS */}

        <div className="offers-popup-buttons">

          <a
            href={offer.buttonLink || "/courses"}
            className="offers-popup-button"
          >
            {offer.buttonText || "View Course"}
            <ArrowRight size={18} />
          </a>

          <a
            href="/register"
            className="offers-popup-register-button"
          >
            <UserPlus size={18} />
            Register Now
          </a>

        </div>
      </div>

      {/* NAVIGATION */}

      {offers.length > 1 && (
        <div className="offers-popup-navigation">

          <button
            onClick={previousOffer}
            aria-label="Previous offer"
            type="button"
          >
            ‹
          </button>

          <div className="offer-dots">
            {offers.map((_, index) => (
              <button
                key={index}
                type="button"
                className={
                  index === currentIndex ? "active" : ""
                }
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to offer ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextOffer}
            aria-label="Next offer"
            type="button"
          >
            ›
          </button>

        </div>
      )}

    </div>
  );
};

export default OffersPopup;
