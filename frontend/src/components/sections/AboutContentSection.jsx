import React, { useEffect, useState } from 'react';
import officeImg from '../../assets/vv.jpg';
import { mediaService } from '../../services/api';

export default function AboutContentSection() {
  const [image, setImage] = useState(officeImg);

  useEffect(() => {
    let isMounted = true;

    const loadAboutContentImage = async () => {
      try {
        const response = await mediaService.getMedia();
        const aboutMedia = response.media?.find(
          (item) => item.key === 'about_content'
        );
        if (isMounted && aboutMedia?.imageUrl) {
          setImage(aboutMedia.imageUrl);
        }
      } catch (error) {
        console.error('Failed to load About Content image:', error);
      }
    };

    loadAboutContentImage();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="about-section">
      <div className="about-container">
        {/* Left Side */}
        <div className="left-content">
          <h5 className="about-small">WHO WE ARE</h5>

          <h2 className="about-heading">
            Building the Future with
            <span className="about-accent"> Innovation & Technology</span>
          </h2>

          <p className="about-text about-lead">
           VProTech Digital
            began with one mission: turning students into technically strong professionals.
          </p>

          <p className="about-text">
            We deliver <strong>6-month and 6-week industrial training</strong> in Mohali,
            Chandigarh for B.Tech, Diploma, BCA and MCA students, covering web development,
            web design, Android apps, SEO, SMM and digital marketing.
          </p>

          <p className="about-text">
            As an <strong>ISO 9001:2015 certified</strong> institute, we pair standardized
            training with personality development to build confident, career-ready minds.
          </p>

          <p className="about-text">
            Beyond training, we help businesses grow with creative, technical and strategic
            digital solutions that solve real problems.
          </p>
        </div>

        {/* Right Side */}
        <div className="right-image">
          <img src={image} alt="VProTech Digital Office" className="about-image" />
        </div>
      </div>
    </section>
  );
}