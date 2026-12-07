
import React, { useState } from "react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { sendContactMessage } from "../../services/contactService";
import ContactInfo from "./ContactInfo";

const EMPTY_FORM = {
  fullname: "",
  company: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "fullname") {
      // Only alphabets and spaces
      if (!/^[a-zA-Z\s]*$/.test(value)) return;
    }

    if (name === "phone") {
      // Allow only digits and a leading +
      const cleaned = value.replace(/[^\d+]/g, "");

      if (!/^\+?\d*$/.test(cleaned)) return;

      // Allow a 1-3 digit country code and a 10-digit phone number.
      if (cleaned.replace(/\D/g, "").length > 13) return;

      setFormData({ ...formData, phone: cleaned });
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  // Form validation
  const validateForm = () => {
    const { fullname, email, phone, subject, message } = formData;

    if (!fullname.trim()) {
      toast.error("Please enter your full name.");
      return false;
    }

    if (fullname.trim().length < 2) {
      toast.error("Name must be at least 2 characters long.");
      return false;
    }

    if (!/^[a-zA-Z]+(?:\s[a-zA-Z]+)*$/.test(fullname.trim())) {
      toast.error("Name can contain only alphabets and spaces.");
      return false;
    }

   if (!phone.trim()) {
  toast.error("Please enter your phone number.");
  return false;
}

if (!/^\+[1-9]\d{10,12}$/.test(phone)) {
  toast.error("Please include your country code, e.g. +919876543210.");
  return false;
}

    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return false;
    }

    if (!subject.trim()) {
      toast.error("Please enter a subject.");
      return false;
    }

    if (!message.trim()) {
      toast.error("Please enter your message.");
      return false;
    }

    if (message.trim().length < 10) {
      toast.error("Message must be at least 10 characters long.");
      return false;
    }

    return true;
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const loadingToast = toast.loading("Sending your message...");
    setLoading(true);

    try {
      await sendContactMessage(formData);

      toast.dismiss(loadingToast);

      toast.success(
        "Message sent successfully! Our team will contact you within 24 hours."
      );

      setFormData(EMPTY_FORM);
    } catch (error) {
      toast.dismiss(loadingToast);

      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="ct-section">
      <Toaster
        position="top-right"
        containerStyle={{ top: 110, zIndex: 99999 }}
        toastOptions={{
          duration: 4000,
          style: {
            maxWidth: "450px",
            padding: "14px 20px",
            borderRadius: "12px",
            fontSize: "15px",
            fontWeight: 600,
            color: "#fff",
          },
          success: { style: { background: "#10b981", color: "#fff" } },
          error: { style: { background: "#ef4444", color: "#fff" } },
          loading: { style: { background: "#1769e0", color: "#fff" } },
        }}
      />

      <motion.div
        className="ct-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <ContactInfo embedded />

        <div className="ct-form-wrap">
          <h2>Send us a message</h2>

          <form
            className="ct-form"
            autoComplete="off"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="ct-row">
              <div className="ct-field">
                <label htmlFor="ct-fullname">Name</label>
                <input
                  id="ct-fullname"
                  type="text"
                  name="fullname"
                  placeholder="Name"
                  value={formData.fullname}
                  onChange={handleChange}
                  maxLength={60}
                />
              </div>

              <div className="ct-field">
                <label htmlFor="ct-company">Company</label>
                <input
                  id="ct-company"
                  type="text"
                  name="company"
                  placeholder="Company"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="ct-row">
              <div className="ct-field">
                <label htmlFor="ct-phone">Phone</label>
                <input
                  id="ct-phone"
                  type="tel"
                  name="phone"
                  placeholder="+919876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={14}
                />
              </div>

              <div className="ct-field">
                <label htmlFor="ct-email">Email</label>
                <input
                  id="ct-email"
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="ct-field">
              <label htmlFor="ct-subject">Subject</label>
              <input
                id="ct-subject"
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="ct-field">
              <label htmlFor="ct-message">Message</label>
              <textarea
                id="ct-message"
                rows="5"
                name="message"
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="ct-send"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </form>
        </div>
      </motion.div>

      <style>{`
        .ct-section {
          position: relative;
          margin-top: -120px;
          padding: 0 24px 80px;
          background: #fff;
        }

        .ct-card {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          max-width: 1180px;
          margin: 0 auto;
          overflow: hidden;
          background: #fff;
          border-radius: 18px;
          box-shadow: 0 24px 60px rgba(15, 23, 42, 0.14);
        }

        .ct-form-wrap {
          padding: 56px 52px;
          background: #fff;
        }

        .ct-form-wrap h2 {
          font-family: inherit;
          margin: 0 0 28px;
          font-size: 28px;
          font-weight: 700;
          color: #1769e0;
        }

        .ct-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .ct-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .ct-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }

        .ct-field label {
          font-size: 14px;
          font-weight: 600;
          color: #475569;
        }

        .ct-field input,
        .ct-field textarea {
          width: 100%;
          padding: 16px 18px;
          border: 1px solid transparent;
          border-radius: 6px;
          background: #f1f5fb;
          font-family: inherit;
          font-size: 15.5px;
          color: #172033;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .ct-field textarea {
          resize: vertical;
          min-height: 150px;
        }

        .ct-field input::placeholder,
        .ct-field textarea::placeholder {
          color: #a3aec2;
        }

        .ct-field input:focus,
        .ct-field textarea:focus {
          border-color: #1769e0;
          background: #fff;
        }

        .ct-send {
          width: 100%;
          margin-top: 8px;
          padding: 18px;
          border: 0;
          border-radius: 8px;
          background: #1769e0;
          color: #fff;
          font-family: inherit;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .ct-send:hover:not(:disabled) {
          background: #0f4fb0;
        }

        .ct-send:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .ct-send:focus-visible {
          outline: 3px solid rgba(23, 105, 224, 0.4);
          outline-offset: 3px;
        }

        @media (max-width: 860px) {
          .ct-card {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .ct-section {
            margin-top: -100px;
            padding: 0 16px 60px;
          }
        }

        @media (max-width: 560px) {
          .ct-form-wrap {
            padding: 36px 24px;
          }

          .ct-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
