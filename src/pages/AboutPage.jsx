import { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faClipboardCheck,
  faIndianRupeeSign,
  faScrewdriverWrench,
  faShieldHalved,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import prafullaShindePhoto from "../assets/prafulla-shinde.png";
import pestProfessionalPhoto from "../assets/hero/pest-professional.jpg";

const why = [
  { icon: faUsers, title: "Expert Team", text: "Trained pest management professionals." },
  { icon: faShieldHalved, title: "Safety First", text: "Responsible and effective treatments." },
  { icon: faScrewdriverWrench, title: "Customized Plans", text: "Solutions for every type of facility." },
  { icon: faClipboardCheck, title: "Quality Assurance", text: "Systematic inspection and reporting." },
  { icon: faClock, title: "Timely Support", text: "Prompt and dependable service." },
  { icon: faIndianRupeeSign, title: "Value for Money", text: "Cost-effective pest management." },
];

function AboutPage() {
  const aboutVisualRef = useRef(null);

  useEffect(() => {
    const visual = aboutVisualRef.current;
    if (!visual) return undefined;
    if (!("IntersectionObserver" in window)) {
      visual.classList.add("is-visible");
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        visual.classList.add("is-visible");
        observer.unobserve(visual);
      }
    }, { threshold: 0.2 });

    observer.observe(visual);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-page" id="about">
      <header className="about-banner">
        <div className="about-banner-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li aria-current="page">About Us</li>
            </ol>
          </nav>
          <h1>About Us</h1>
        </div>
      </header>

      <section className="about-introduction">
        <div className="about-introduction-inner">
          <div className="about-copy">
            <p className="section-kicker">Who We Are</p>
            <h2>About Us</h2>
            <p>
              At 4D Pest Control Services, we believe that a clean, hygienic, and pest-free environment is essential for a healthy and safe life. We are committed to providing reliable, effective, and professional pest management solutions for residential, commercial and industrial establishments.
            </p>
            <p>
              With a strong understanding of pest behavior, infestation patterns, and modern pest management practices, we focus on identifying the root cause of pest problems and implementing targeted solutions that deliver long-lasting results.
            </p>
            <p>
              Our approach goes beyond simply controlling pests. We aim to protect your property, safeguard your health, maintain hygiene standards, and create a pest-free environment through systematic inspection, effective treatment, and preventive management.
            </p>
            <p>
              Serving Nagpur and the wider Vidarbha region, we strive to build long-term relationships with our customers through quality service, professional conduct, transparency, and customer experience.
            </p>
          </div>
          <div className="about-visual" ref={aboutVisualRef}>
            <img
              className="about-section-photo"
              src={pestProfessionalPhoto}
              alt="Professional pest control specialist at work"
            />
            <div className="about-photo-caption">
              <strong>4D</strong>
              <span>Scientific pest management</span>
            </div>
          </div>
        </div>
      </section>

      <section className="founder-section">
        <div className="founder-inner">
          <div className="founder-visual">
            <img
              className="founder-photo"
              src={prafullaShindePhoto}
              alt="Prafulla Shinde, Founder of 4D Pest Control Services"
            />
            <div className="founder-nameplate">
              <strong>Prafulla Shinde</strong>
              <span>Founder</span>
            </div>
          </div>
          <div className="founder-profile">
            <p className="section-kicker">Leadership</p>
            <h2>About the Founder</h2>
            <p>
              Our Founder Mr. Prafulla Shinde is a B.Sc. Agriculture graduate and was associated with India&apos;s leading pest control businesses since 2020. He founded 4D Pest Control Services on the belief that people, businesses and establishments deserve the best and most effective pest control services.
            </p>
            <p>
              His approach goes beyond pest elimination, focusing on creating awareness about scientific pest management practices, safeguarding public health, maintaining hygiene, protecting the environment and helping businesses preserve their reputation through effective pest management standards.
            </p>
            <p>
              While working in the pest control industry, he has handled several customer audits, including ISO, FSSAI, BRCGS and AIB audits. He is deeply concerned about documentation before and after pest control, monitoring pest activity and delivering data-based results.
            </p>
            <div className="founder-highlight">
              <span>Experience</span>
              <strong>Pest Management &amp; Compliance</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="founder-message-section">
        <div className="founder-message-inner">
          <p className="section-kicker">A Message from the Founder</p>
          <h2>Professional, Reliable &amp; Result-Oriented</h2>
          <blockquote>
            &quot;With my experience in the pest management industry, I established 4D Pest Control Services with a vision to deliver professional, reliable, and result-oriented pest management solutions. My objective is to bring technical expertise, systematic working practices, and customer-focused service together to create safer and healthier environments for our customers.&quot;
          </blockquote>
          <div className="message-signature">- Prafulla Shinde</div>
        </div>
      </section>

      <section className="vision-mission-section">
        <div className="vision-mission-heading">
          <p className="section-kicker">Our Vision &amp; Mission</p>
          <h2>Committed to Cleaner, Healthier &amp; Pest-Free Environments</h2>
        </div>
        <div className="vision-mission-grid">
          <article className="vision-card">
            <span className="vision-card-number">01</span>
            <p className="vision-card-label">Vision</p>
            <h3>Our Vision</h3>
            <p>
              To become a trusted and preferred pest management service provider across Nagpur and the Vidarbha region by delivering professional, responsible and sustainable pest control solutions while setting high standards in quality, safety and customer satisfaction. We are committed to creating cleaner, healthier and pest-free environments through our 4D formula approach – Deny | Detect | Define | Destroy.
            </p>
          </article>
          <article className="mission-card">
            <span className="vision-card-number">02</span>
            <p className="vision-card-label">Mission</p>
            <h3>Our Mission</h3>
            <p>
              Our mission at 4D Pest Control Services is to protect people, properties and businesses from pest-related risks through effective pest management practices, technical knowledge, site-specific pest control plans, quality product application and customer-focused service.
            </p>
          </article>
        </div>
      </section>

      <section className="about-why">
        <div className="about-why-inner">
          <div>
            <p className="section-kicker">Why Choose Us</p>
            <h2>Why Choose 4D Pest Control Services?</h2>
          </div>
          <ul className="why-grid">
            {why.map((item) => (
              <li key={item.title}>
                <span className="why-icon" aria-hidden="true">
                  <FontAwesomeIcon icon={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}



export default AboutPage;