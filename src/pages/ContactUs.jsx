import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faComments,
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { trackEvent } from "../analytics.js";

const PHONE = "+91 9518966178";
const PHONE_LINK = "tel:+919518966178";
const EMAIL = "4dpestcontrolservices@gmail.com";
const ADDRESS = "Shop No. 03, H.N. 93, Mansar Road, Parsoda, Ramtek, Nagpur - 441106";

const contactOptions = [
  {
    icon: faPhone,
    title: "Call",
    detail: PHONE,
    href: PHONE_LINK,
  },
  {
    icon: faComments,
    title: "WhatsApp",
    detail: PHONE,
    href: "https://wa.me/919518966178?text=Hello",
  },
  {
    icon: faEnvelope,
    title: "Mail",
    detail: EMAIL,
    href: `mailto:${EMAIL}`,
  },
];

export default function ContactUs() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      const { submitInquiry } = await import("../firebase");
      const getValue = (name) => String(formData.get(name) ?? "").trim();

      await submitInquiry({
        name: getValue("name"),
        company: getValue("company"),
        phone: getValue("phone"),
        email: getValue("email"),
        location: getValue("location"),
        serviceType: getValue("serviceType"),
        message: getValue("message"),
      });

      void trackEvent("generate_lead", { form_name: "contact_us" });
      form.reset();
      setSubmissionStatus({
        type: "success",
        message: "Thanks! Your inquiry has been submitted to our team.",
      });
    } catch (error) {
      setSubmissionStatus({
        type: "error",
        message: error instanceof Error
          ? error.message
          : "We couldn't send your inquiry. Please try again or call us.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="contact-page" id="contact">
      <header className="contact-banner">
        <div className="contact-banner-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li aria-current="page">Contact Us</li>
            </ol>
          </nav>
          <h1>Contact Us</h1>
        </div>
      </header>

      <section className="contact-options-section" aria-label="Contact options">
        <div className="contact-options-grid">
          {contactOptions.map((option) => (
            <a
              className="contact-option"
              href={option.href}
              key={option.title}
              rel={option.href.startsWith("https://") ? "noreferrer" : undefined}
              target={option.href.startsWith("https://") ? "_blank" : undefined}
            >
              <span className="contact-option-icon">
                <FontAwesomeIcon icon={option.icon} aria-hidden="true" />
              </span>
              <span className="contact-option-title">{option.title}</span>
              <span className="contact-option-detail">{option.detail}</span>
            </a>
          ))}
          <div className="contact-option contact-option-address">
            <span className="contact-option-icon">
              <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
            </span>
            <span className="contact-option-title">Visit</span>
            <span className="contact-option-detail">{ADDRESS}</span>
          </div>
        </div>
      </section>

      <section className="get-in-touch-section">
        <div className="get-in-touch-inner">
          <div className="contact-form-heading">
            <p className="section-kicker">We’re here to help</p>
            <h2>Get in Touch</h2>
            <p>
              Share your requirements and our team will get back to you about the right pest
              management solution.
            </p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Full Name
              <input name="name" autoComplete="name" maxLength="100" required />
            </label>
            <label>
              Company Name
              <input name="company" autoComplete="organization" maxLength="100" />
            </label>
            <label>
              Mobile Number
              <input name="phone" type="tel" autoComplete="tel" maxLength="30" required />
            </label>
            <label>
              Email Id
              <input name="email" type="email" autoComplete="email" maxLength="254" required />
            </label>
            <label>
              Your Location
              <input name="location" autoComplete="address-level2" maxLength="150" />
            </label>
            <label>
              Service Location Type
              <select name="serviceType" defaultValue="">
                <option value="" disabled>Select location type</option>
                <option>Residential</option>
                <option>Commercial</option>
                <option>Industrial</option>
              </select>
            </label>
            <label className="contact-form-message">
              Message
              <textarea name="message" rows="5" maxLength="3000" required />
            </label>
            <button className="btn btn-call contact-form-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Inquiry"}
            </button>
            <p
              className={`contact-form-note${submissionStatus ? ` is-${submissionStatus.type}` : ""}`}
              role="status"
              aria-live="polite"
            >
              {submissionStatus?.message || `Your inquiry will be emailed to ${EMAIL}.`}
            </p>
          </form>
        </div>
      </section>

      <section className="contact-location-section">
        <div className="contact-location-inner">
          <div>
            <p className="section-kicker">Find us</p>
            <h2>Our Location</h2>
          </div>
          <article className="contact-location-card">
            <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
            <div>
              <h3>Ramtek, Nagpur</h3>
              <address>{ADDRESS}</address>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}