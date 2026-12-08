// components/Reviews.jsx
import React, { useState } from "react";
import "./Reviews.css";

// Generate avatar URL from name (always works)
const getAvatarUrl = (name) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name
  )}&background=4F46E5&color=fff&size=100&bold=true&font-size=0.5`;

const FALLBACK_COLORS = [
  "#4F46E5",
  "#6366F1",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
  "#F59E0B",
  "#EF4444",
];

const MOCK_REVIEWS = [
  {
    id: 1,
    name: "Varinder Chauhan",
    rating: 5,
    date: "2026-01-09",
    review:
      "I had a wonderful experience at this institute. The trainers are experienced, the classes are well-structured, and the staff is very cooperative. The institute focuses on both theoretical and practical learning, which really helped me understand the concepts clearly. Definitely one of the best places to learn",
    image: "/varinder.png",
  },
  {
    id: 2,
    name: "Ishan Badshah",
    rating: 4,
    date: "2026-02-09",
    review:
      "I have completed Auto Cad 3d and 2d designing training from Vprotech digital company. My sir (RAJAT)was very kind and supportive and He guides us through every task with patience and clearly . All the staff members treat every student with great care. I feel very good and happy being a part of this place.MY expirence is very good please visit and take down your honest reviews😊",
    image: "/ishan.png",
  },
  {
    id: 3,
    name: "Gurleen Kaur",
    rating: 5,
    date: "2026-06-25",
    review:
      "Recently, I have completed my Industrial Training in the field of AI ML and my experience here was so good. My guide taught everything in a very easy manner. All of my doubts were cleared and resolved timely. Positive Behaviour from the whole staff members. My overall experience was really nice.",
    image:
      "https://ui-avatars.com/api/?name=Gurleen+Kaur&background=8B5CF6&color=fff&size=100&bold=true",
  },
  {
    id: 5,
    name: "Gurkirat Singh",
    rating: 5,
    date: "2026-04-05",
    review:
      "had a very positive and valuable experience with [vprotech digital], especially from a learning and academic point of view. This company provides a well-structured, student-friendly, and knowledge-focused environment that helps learners build both theoretical understanding and practical skills.The training and guidance offered were highly educational and clearly explained, making even complex topics easy to understand. The mentors and instructors were very supportive, patient, and always ready to clear doubts. They focused not only on completing the syllabus but also on making sure that concepts were understood deeply, which is very helpful for students and beginners.One of the best things about this company is its practical learning approach. Along with theory, we were encouraged to apply concepts through real-world examples, assignments, and hands-on activities. This helped me improve my problem-solving skills, confidence, and overall understanding of the subject.The study material provided was well-organized, updated, and relevant to current industry standards. The learning environment was professional, positive, and motivating, which made studying more interesting and effective. Time management, discipline, and professional behavior were also emphasized, which is very important for students’ overall development.Overall, [vprotech digital] is an excellent platform for students who want to gain quality education, practical exposure, and career-oriented skills. I would highly recommend this company to students looking for a strong learning foundation, academic growth, and skill development. It is truly a great place to learn, grow, and prepare for future opportunities.",
    image: "/gurkirat.png",
  },
];

/* Avatar with automatic fallback to the first letter of the name */
function Avatar({ name, image }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="t-avatar t-avatar-fallback"
        style={{ background: FALLBACK_COLORS[name.length % FALLBACK_COLORS.length] }}
      >
        {name.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      className="t-avatar"
      src={image || getAvatarUrl(name)}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

const QuoteIcon = () => (
  <svg
    className="t-quote"
    viewBox="0 0 24 24"
    width="38"
    height="38"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
  </svg>
);

const LONG_REVIEW_LENGTH = 190;

export default function Reviews() {
  // expanded state is shared by id so both copies of a card stay the same height
  const [expanded, setExpanded] = useState({});

  const toggle = (id) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  // list is rendered twice so the upward scroll loops seamlessly
  const loopList = [...MOCK_REVIEWS, ...MOCK_REVIEWS];
  const scrollDuration = `${MOCK_REVIEWS.length * 9}s`; // lower = faster

  return (
    <section className="testimonial-section" id="reviews">
      {/* LEFT — heading */}
      <div className="testimonial-left">
        <span className="testimonial-label">Testimonials</span>

        <h2 className="testimonial-title">
          What Our
          <br />
          Students Say
          <br />
          <span>About Us</span>
        </h2>

        <p className="testimonial-text">
          <strong>Real feedback from real learners.</strong> Hear how our
          trainers, practical classes and supportive staff have helped students
          build skills and confidence at VProTech Digital.
        </p>
      </div>

      {/* RIGHT — cards sliding bottom to top, paused on hover */}
      <div className="testimonial-right">
        <div className="testimonial-viewport">
          <div
            className="testimonial-track"
            style={{ "--scroll-duration": scrollDuration }}
          >
            {loopList.map((review, index) => {
              const isCopy = index >= MOCK_REVIEWS.length;
              const isLong = review.review.length > LONG_REVIEW_LENGTH;
              const isOpen = !!expanded[review.id];

              return (
                <article
                  className="testimonial-card"
                  key={`${review.id}-${index}`}
                  aria-hidden={isCopy}
                >
                  <div className="t-card-top">
                    <QuoteIcon />
                    <Avatar name={review.name} image={review.image} />
                  </div>

                  <p className={`t-review ${isOpen ? "open" : ""}`}>
                    {review.review}
                  </p>

                  {isLong && (
                    <button
                      type="button"
                      className="t-readmore"
                      tabIndex={isCopy ? -1 : 0}
                      onClick={() => toggle(review.id)}
                    >
                      {isOpen ? "Show less" : "Read more"}
                    </button>
                  )}

                  <h4 className="t-name">{review.name}</h4>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}