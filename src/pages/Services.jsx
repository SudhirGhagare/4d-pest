import services from "../data/services.js";

export default function ServiceDetailPage({ slug }) {
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return (
      <section className="service-detail-not-found">
        <p className="section-kicker">Our Services</p>
        <h1>Service not found</h1>
        <p>Explore our pest management services to find the support you need.</p>
        <a className="btn btn-yellow" href="/#services">View all services</a>
      </section>
    );
  }

  return (
    <>
      <section className="service-detail-banner">
        <div className="service-detail-banner-inner">
          <a className="service-detail-back" href="/#services">← All services</a>
          <div className="service-detail-heading">
            <span className="service-detail-icon" aria-hidden="true">
              {service.image ? <img src={service.image} alt="" /> : service.icon}
            </span>
            <div>
              <p className="section-kicker">4D Pest Control Services</p>
              <h1>{service.name}</h1>
              <p>{service.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="service-detail-content">
        <div className="service-detail-content-inner">
          <div>
            <p className="section-kicker">Our approach</p>
            <h2>Service tailored to your site</h2>
            <p>
              We assess the pest activity and the needs of your property, then recommend
              suitable treatment and prevention options for your situation.
            </p>
          </div>
          <div className="service-detail-options">
            <h2>{service.name} solutions</h2>
            <ul>
              {service.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
        <div className="service-detail-contact">
          <div>
            <h2>Need help with {service.name.toLowerCase()}?</h2>
            <p>Talk to our team about a suitable solution for your property.</p>
          </div>
          <a className="btn btn-yellow" href="/#contact">Contact our team</a>
        </div>
      </section>
    </>
  );
}