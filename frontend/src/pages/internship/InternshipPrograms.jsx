import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getInternshipPrograms } from "../../services/internshipService";
import internImg from "../../assets/inter.jpg";
import "./InternshipPrograms.css";

const APPLY_URL = "https://internship-portal-vprotech.onrender.com";

export default function InternshipPrograms() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getInternshipPrograms();
      const list = data?.programs || [];

      // show only domains the admin has kept active
      setPrograms(list.filter((p) => p.isActive !== false && p.active !== false));
    } catch (err) {
      console.error("Internship API error:", err);

      const message =
        err?.response?.data?.message ||
        `Unable to load open positions${
          err?.response?.status ? ` (HTTP ${err.response.status})` : ""
        }. Please try again.`;

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // Field names may differ in your data; adjust here if needed
  const getDomain = (p) => p.name || p.title || p.domain || "Internship";
  const getDescription = (p) => p.description || "";
  const getEligibility = (p) => p.eligibility || "";

  return (
    <section className="ip-page">
      <div className="ip-container">
        <img
          className="ip-hero"
          src={internImg}
          alt="Interns working together"
        />

        <h1 className="ip-title">Open Positions For Interns</h1>
        <p className="ip-sub">
  Explore our internship domains, review the details, and click{" "}
  <strong>Apply Now</strong> to begin. Register and log in to the portal using
  valid credentials, select your preferred domain, and complete the online
  application test to confirm your eligibility.
</p>

        {loading && (
          <div className="ip-state">
            <p>Loading open positions...</p>
          </div>
        )}

        {!loading && error && (
          <div className="ip-state">
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button className="ip-apply" onClick={fetchPrograms}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && programs.length === 0 && (
          <div className="ip-state">
            <h3>No open positions right now</h3>
            <p>New positions will be added soon. Please check back later.</p>
          </div>
        )}

        {!loading && !error && programs.length > 0 && (
          <div className="ip-grid">
            {programs.map((p) => {
              const domain = getDomain(p);
              const description = getDescription(p);
              const eligibility = getEligibility(p);

              return (
                <article className="ip-card" key={p._id || domain}>
                  <div className="ip-card-top">
                    <div>
                      <h3>{domain}</h3>
                      <span className="ip-type">Internship</span>
                    </div>

                    <a
                      className="ip-arrow"
                      href={APPLY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Apply for ${domain}`}
                    >
                      ↗
                    </a>
                  </div>

                  <div className="ip-body">
                    {description && (
                      <p className="ip-desc">{description}</p>
                    )}

                    {eligibility && (
                      <div className="ip-eligibility">
                        <span className="ip-eligibility-label">
                          Eligibility
                        </span>
                        <p>{eligibility}</p>
                      </div>
                    )}
                  </div>

                  <div className="ip-card-bottom">
                    <a
                      className="ip-apply"
                      href={APPLY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Apply Now
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}