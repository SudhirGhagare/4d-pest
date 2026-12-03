import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faBug,
  faChartLine,
  faChevronLeft,
  faChevronRight,
  faClipboardCheck,
  faFileLines,
  faMagnifyingGlass,
  faMosquito,
  faPause,
  faPlay,
} from "@fortawesome/free-solid-svg-icons";
import businessProtectionShield from "../assets/business-protection-shield.svg";
import heroPestProfessional from "../assets/hero/pest-professional.jpg";
import heroFoodFacility from "../assets/hero/food-facility.jpg";
import heroResidentialProperty from "../assets/hero/residential-property.jpg";
import institutionsImage from "../assets/industries/institutions.jpg";
import hospitalsImage from "../assets/industries/hospitals.jpg";
import foodProcessingImage from "../assets/industries/food-processing.jpg";
import heavyIndustriesImage from "../assets/industries/heavy-industries.jpg";
import retailStoresImage from "../assets/industries/retail-stores.jpg";
import warehousesImage from "../assets/industries/warehouses.jpg";
import services from "../data/services.js";

const heroSlides = [
  {
    image: heroPestProfessional,
    kicker: "4D Pest Control Services",
    title: <>Protecting your space.<br />Preserving your business.</>,
    description:
      "Systematic, inspection-driven and customised pest management solutions for residential, commercial and industrial establishments.",
  },
  {
    image: heroFoodFacility,
    kicker: "Integrated Pest Management",
    title: "A smarter approach to pest control.",
    description:
      "We inspect, plan, treat and monitor to address pest activity with solutions tailored to your facility.",
  },
  {
    image: heroResidentialProperty,
    kicker: "Residential · Commercial · Industrial",
    title: "Reliable protection for every space.",
    description:
      "From homes to complex business facilities, get professional pest management focused on safety, prevention and lasting results.",
  },
];

const commitments = [
  "Professional service delivery",
  "Scientific pest monitoring",
  "Targeted treatment strategies",
  "Preventive pest management",
];

const ipm = [
  {
    title: "Site Inspection & Assessment",
    description: "Inspect the site to understand pest activity and infestation sources.",
    icon: faMagnifyingGlass,
  },
  {
    title: "Pest Management Plan",
    description: "Define a suitable plan based on the facility and its requirements.",
    icon: faClipboardCheck,
  },
  {
    title: "Targeted Treatment",
    description: "Apply appropriate control measures to address the identified pests.",
    icon: faBullseye,
  },
  {
    title: "Monitoring & Evaluation",
    description: "Review pest activity and evaluate the results of the treatment.",
    icon: faChartLine,
  },
  {
    title: "Documentation & Reporting",
    description: "Document service activities and share clear reporting.",
    icon: faFileLines,
  },
];

const fourD = [
  { word: "Deny", text: "Prevent pest entry and infestation." },
  { word: "Detect", text: "Identify pest activity and sources." },
  { word: "Define", text: "Develop appropriate control strategies." },
  { word: "Destroy", text: "Eliminate pests through targeted treatments." },
];

const sectors = [
  { name: "Institutions", image: institutionsImage, alt: "Students learning in a classroom" },
  { name: "Hospitals", image: hospitalsImage, alt: "Hospital building entrance" },
  { name: "Food Processing Industries", image: foodProcessingImage, alt: "Workers sorting produce on a processing line" },
  { name: "Heavy Industries", image: heavyIndustriesImage, alt: "Engineer working on a factory production line" },
  { name: "Retail Stores", image: retailStoresImage, alt: "Products displayed in a modern retail store" },
  { name: "Warehouses", image: warehousesImage, alt: "Shelving and goods inside a warehouse" },
];

const reasons = [
  {
    icon: faMagnifyingGlass,
    title: "Inspection-Driven",
    text: "Identify pest activity, infestation sources and site-specific risks.",
  },
  {
    icon: faBullseye,
    title: "Targeted Treatment",
    text: "Apply appropriate control measures for the pest and facility.",
  },
  {
    icon: faChartLine,
    title: "Ongoing Prevention",
    text: "Monitor, evaluate and document pest management activity.",
  },
];

const concerns = [
  {
    title: "Recurring pest activity?",
    text: "We focus on identifying infestation sources and the conditions attracting pests.",
  },
  {
    title: "Need a plan for your facility?",
    text: "Our solutions are tailored to residential, commercial and industrial establishments.",
  },
  {
    title: "Want to maintain hygiene standards?",
    text: "Systematic inspection, treatment and preventive management help protect your space.",
  },
  {
    title: "Looking for dependable support?",
    text: "Our commitment includes professional service delivery and scientific pest monitoring.",
  },
];

function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slide = heroSlides[activeSlide];

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(timerId);
  }, [isPaused]);

  const goToSlide = (index) => {
    setActiveSlide((index + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="hero" aria-label="Featured pest management services" aria-roledescription="carousel">
      <div className="hero-backdrop" key={slide.image} aria-hidden="true">
        <img src={slide.image} alt="" />
      </div>
      <div className="hero-inner">
        <div className="hero-copy" aria-live="off">
          <p className="hero-kicker">{slide.kicker}</p>
          <h1>{slide.title}</h1>
          <p className="hero-lead">{slide.description}</p>
          <div className="hero-actions">
            <a className="btn btn-yellow" href="#services">Explore Our Services</a>
            <a className="btn btn-outline" href="tel:+919518966178">Speak to Our Team</a>
          </div>
          <div className="hero-slider-controls" aria-label="Hero slider controls">
            <button
              className="hero-slider-arrow"
              type="button"
              aria-label="Previous slide"
              onClick={() => goToSlide(activeSlide - 1)}
            >
              <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" />
            </button>
            {heroSlides.map((item, index) => (
              <button
                className={`hero-slider-dot${index === activeSlide ? " is-active" : ""}`}
                type="button"
                key={item.kicker}
                aria-label={`Show slide ${index + 1}`}
                aria-current={index === activeSlide ? "true" : undefined}
                onClick={() => goToSlide(index)}
              />
            ))}
            <button
              className="hero-slider-arrow"
              type="button"
              aria-label="Next slide"
              onClick={() => goToSlide(activeSlide + 1)}
            >
              <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" />
            </button>
            <button
              className="hero-slider-toggle"
              type="button"
              aria-label={isPaused ? "Play slides" : "Pause slides"}
              aria-pressed={isPaused}
              title={isPaused ? "Play slides" : "Pause slides"}
              onClick={() => setIsPaused((paused) => !paused)}
            >
              <FontAwesomeIcon icon={isPaused ? faPlay : faPause} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}


export default function HomePage() {
  const serviceListRef = useRef(null);
  const [serviceScroll, setServiceScroll] = useState({ previous: false, next: true, current: 1 });

  useEffect(() => {
    const list = serviceListRef.current;
    if (!list) return undefined;

    const updateScrollState = () => {
      const firstCard = list.firstElementChild;
      const gap = Number.parseFloat(window.getComputedStyle(list).columnGap) || 0;
      const step = firstCard ? firstCard.getBoundingClientRect().width + gap : list.clientWidth;

      setServiceScroll({
        previous: list.scrollLeft > 1,
        next: list.scrollLeft + list.clientWidth < list.scrollWidth - 1,
        current: Math.min(services.length, Math.max(1, Math.round(list.scrollLeft / step) + 1)),
      });
    };

    updateScrollState();
    list.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      list.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const scrollServices = (direction) => {
    const list = serviceListRef.current;
    const firstCard = list?.firstElementChild;
    if (!list || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(list).columnGap) || 0;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    list.scrollBy({ left: direction * (firstCard.getBoundingClientRect().width + gap), behavior });
  };

  return (
    <>
      <HeroSlider />

      <section className="commitment-strip" aria-label="Our commitments">
        <div className="commitment-strip-inner">
          {commitments.map((item) => (
            <span key={item}><i aria-hidden="true">✦</i>{item}</span>
          ))}
        </div>
      </section>

      <section id="services" className="section services home-services">
        <div className="home-section-heading service-heading">
          <p className="section-kicker">Our Services</p>
          <h2>Our Complete Range of Pest Control Services</h2>
          <p>Professional pest management for residential, commercial and industrial needs.</p>
        </div>
        <div className="service-carousel">
          <button
            className="service-carousel-arrow service-carousel-previous"
            type="button"
            aria-label="Previous services"
            aria-controls="service-list"
            disabled={!serviceScroll.previous}
            onClick={() => scrollServices(-1)}
          >
            <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" />
          </button>
          <div
            className="service-grid"
            id="service-list"
            ref={serviceListRef}
            role="region"
            aria-label="Pest control services"
            tabIndex={0}
          >
            {services.map((service) => (
              <a className="service" href={`/services/${service.slug}`} key={service.slug}>
                <span className="service-icon" aria-hidden="true">
                  {service.image ? <img className="termite-icon" src={service.image} alt="" /> : service.icon}
                </span>
                <h3>{service.name}</h3>
              </a>
            ))}
          </div>
          <button
            className="service-carousel-arrow service-carousel-next"
            type="button"
            aria-label="Next services"
            aria-controls="service-list"
            disabled={!serviceScroll.next}
            onClick={() => scrollServices(1)}
          >
            <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" />
          </button>
        </div>
        <p className="service-carousel-counter" aria-live="polite" aria-atomic="true">
          <strong>{serviceScroll.current}</strong>
          <span aria-hidden="true">/</span>
          {services.length}
        </p>
      </section>

      <section className="why-home-section">
        <div className="why-home-inner">
          <div className="why-home-heading">
            <p className="section-kicker">Why Choose 4D Pest Control?</p>
            <h2>Effective pest management starts with understanding the problem.</h2>
            <p>
              We focus on root causes and tailored solutions to help safeguard your health,
              property and business through reliable professional service.
            </p>
            <a className="btn btn-yellow" href="/#about">Know More About Us</a>
          </div>
          <div className="reason-grid">
            {reasons.map((reason) => (
              <article className="reason-card" key={reason.title}>
                <span className="reason-icon" aria-hidden="true">
                  <FontAwesomeIcon icon={reason.icon} />
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="concerns-section">
        <div className="concerns-inner">
          <div className="home-section-heading">
            <p className="section-kicker">Pest management that fits your needs</p>
            <h2>Every space has its own pest challenges.</h2>
            <p>We assess the site and create an appropriate approach for your establishment.</p>
          </div>
          <div className="concerns-grid">
            {concerns.map((concern, index) => (
              <article key={concern.title}>
                <span className="concern-mark" aria-hidden="true">0{index + 1}</span>
                <h3>{concern.title}</h3>
                <p>{concern.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="method" className="home-method-section">
        <div className="home-method-inner">
          <div className="home-section-heading">
            <p className="section-kicker">How We Work</p>
            <h2>A clear process. A considered solution.</h2>
            <p>
              Every service follows a systematic path, from understanding the site to monitoring
              the outcome.
            </p>
          </div>
          <ol className="home-ipm">
            {ipm.map((step) => (
              <li key={step.title}>
                <span className="home-step-icon">
                  <FontAwesomeIcon icon={step.icon} aria-hidden="true" />
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="home-fourd-panel">
            <div className="home-fourd-heading">
              <span className="section-kicker">Our guiding principle</span>
              <h3>The 4D Approach</h3>
            </div>
            <div className="home-fourd">
              {fourD.map((item) => (
                <article className={`home-fourd-${item.word.toLowerCase()}`} key={item.word}>
                  <h3>{item.word}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section sectors">
        <div className="home-section-heading">
          <br></br>
          <h2>Industries &amp; Sectors We Serve</h2>
        </div>
        <ul className="sector-list">
          {sectors.map((sector) => (
            <li key={sector.name}>
              <img src={sector.image} alt={sector.alt} loading="lazy" decoding="async" />
              <span>{sector.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-cta">
        <div className="home-cta-inner">
          <div className="home-cta-visual" aria-hidden="true">
            <span className="home-cta-pest home-cta-pest-one">
              <FontAwesomeIcon icon={faBug} />
            </span>
            <span className="home-cta-pest home-cta-pest-two">
              <FontAwesomeIcon icon={faMosquito} />
            </span>
            <img className="home-cta-shield" src={businessProtectionShield} alt="" />
          </div>
          <div className="home-cta-copy">
            <p className="section-kicker">Business protection</p>
            <h2>We safeguard your business from pest infestation.</h2>
            <p className="home-cta-description">
              Inspection-led pest management helps protect your people, premises and operations.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
