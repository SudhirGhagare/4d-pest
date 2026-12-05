import "./App.css";
import { useEffect, useState } from "react";
import AboutPage from "./pages/AboutPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import ServiceDetailPage from "./pages/Services.jsx";
import services from "./data/services.js";
import pestControlLogo from "./assets/4d-pest-logo.png";
import { trackEvent, trackPageView } from "./analytics.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";

const PHONE = "+91 9518966178";
const PHONE_LINK = "tel:+919518966178";
const EMAIL = "4dpestcontrolservices@gmail.com";
const ADDRESS = "Shop No. 03, H.N. 93, Mansar Road, Parsoda, Ramtek, Nagpur - 441106";
const ADDRESS_MAP_URL = "https://www.google.com/maps?q=21.3943876,79.3036713&z=16&output=embed";
const ADDRESS_LINK = "https://maps.app.goo.gl/3hKU2EG56tLfvVTU9";
const GOOGLE_BUSINESS_PROFILE_URL = "https://share.google/YiZ6oKtsAh3qGocB3";

function Logo() {
  return (
    <a className="logo" href="/" aria-label="4D Pest Control home">
      <img className="logo-image" src={pestControlLogo} alt="4D Pest Control" />
    </a>
  );
}

export default function App() {
  const [page, setPage] = useState(() => window.location.hash.slice(1));
  const serviceSlug = window.location.pathname.startsWith("/services/")
    ? window.location.pathname.slice("/services/".length).replace(/\/+$/, "")
    : null;

  useEffect(() => {
    const handleHashChange = () => {
      const currentPage = window.location.hash.slice(1);
      setPage(currentPage);

      window.requestAnimationFrame(() => {
        if (currentPage === "about" || currentPage === "contact") {
          window.scrollTo({ top: 0 });
          return;
        }

        if (currentPage) {
          document.getElementById(currentPage)?.scrollIntoView();
        } else {
          window.scrollTo({ top: 0 });
        }
      });
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    const pagePath = page === "about" || page === "contact"
      ? `${window.location.pathname}#${page}`
      : window.location.pathname;
    trackPageView(pagePath);
  }, [page]);

  function handleContactClick(event) {
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest("a[href]");
    const href = link?.getAttribute("href");
    const contactMethod = href?.startsWith("tel:")
      ? "phone"
      : href?.startsWith("mailto:")
        ? "email"
        : href?.startsWith("https://wa.me/")
          ? "whatsapp"
          : null;

    if (contactMethod) {
      void trackEvent("contact_click", { contact_method: contactMethod });
    }
  }

  return (
    <div id="top" onClick={handleContactClick}>
      <header className="nav">
        <Logo />
        <nav aria-label="Main">
          <a href="/">Home</a>
          <a href="#about">About Us</a>
          <div className="nav-services">
            <a href="/#services">
              Services <FontAwesomeIcon className="nav-services-chevron" icon={faChevronDown} aria-hidden="true" />
            </a>
            <ul className="nav-services-menu" aria-label="Pest control services">
              {services.map((service) => (
                <li key={service.slug}><a href={`/services/${service.slug}`}>{service.name}</a></li>
              ))}
            </ul>
          </div>
          <a href="/#contact">Contact</a>
        </nav>
        <a className="btn btn-call" href={PHONE_LINK}>Call Now!</a>
      </header>

      <main>
        {page === "about"
          ? <AboutPage />
          : page === "contact"
            ? <ContactUs />
            : serviceSlug
              ? <ServiceDetailPage slug={serviceSlug} />
              : <HomePage />}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Logo />
          </div>
          <nav className="quick-links" aria-label="Quick links">
            <h2>Quick Links</h2>
            <a href="#about">About</a>
            <a href="/#services">Services</a>
            <a href="/#contact">Contact</a>
            <a href={GOOGLE_BUSINESS_PROFILE_URL} target="_blank" rel="noreferrer">Google Business Profile</a>
          </nav>
          <div className="footer-contact">
            <h2>Contact Us</h2>
            <a className="contact-item" href={PHONE_LINK}>
              <FontAwesomeIcon className="contact-icon" icon={faPhone} aria-hidden="true" />
              <span>{PHONE}</span>
            </a>
            <a className="contact-item" href={`mailto:${EMAIL}`}>
              <FontAwesomeIcon className="contact-icon" icon={faEnvelope} aria-hidden="true" />
              <span>{EMAIL}</span>
            </a>
            <address className="contact-item">
              <FontAwesomeIcon className="contact-icon" icon={faLocationDot} aria-hidden="true" />
              <a href={ADDRESS_LINK} target="_blank" rel="noreferrer">{ADDRESS}</a>
            </address>
          </div>
          <div className="footer-map">
            <h2>Find Us</h2>
            <iframe
              title={`Map showing ${ADDRESS}`}
              src={ADDRESS_MAP_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
        <p className="footer-copyright">© 2026 4D Pest Control Services. All rights reserved.</p>
      </footer>
    </div>
  );
}
