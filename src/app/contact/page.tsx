import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="breadcrumb">Home › <span>Contact</span></div>
          <p className="section-label">Get In Touch</p>
          <h1>We&apos;re here to help</h1>
          <p>Call, visit, or send us a message. Our team responds within one business hour.</p>
        </div>
      </div>

      <section className="section white-bg">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Visit or call us</h3>

              <div className="contact-row">
                <div className="contact-row-icon">
                  <svg viewBox="0 0 24 24" style={{ width: 17, height: 17, stroke: "var(--red)", fill: "none", strokeWidth: 1.8 }}>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="contact-row-text">
                  <strong>Location</strong>
                  <span>1234 Health Avenue, Houston, TX 77001<br />Free parking available</span>
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-row-icon">
                  <svg viewBox="0 0 24 24" style={{ width: 17, height: 17, stroke: "var(--red)", fill: "none", strokeWidth: 1.8 }}>
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.5 11.74 19.79 19.79 0 01.44 3.1 2 2 0 012.42 1h3a2 2 0 012 1.72c.13 1 .35 1.97.67 2.91a2 2 0 01-.45 2.11L6.09 8.91A16 16 0 0013 15.79l1.17-1.17a2 2 0 012.11-.45c.94.32 1.91.54 2.91.67A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div className="contact-row-text">
                  <strong>Phone</strong>
                  <span>(800) 555-0199<br />Pharmacist on-call 24/7</span>
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-row-icon">
                  <svg viewBox="0 0 24 24" style={{ width: 17, height: 17, stroke: "var(--red)", fill: "none", strokeWidth: 1.8 }}>
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="contact-row-text">
                  <strong>Email</strong>
                  <span>care@royalpharmacy.com<br />Replies within 1 business hour</span>
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-row-icon">
                  <svg viewBox="0 0 24 24" style={{ width: 17, height: 17, stroke: "var(--red)", fill: "none", strokeWidth: 1.8 }}>
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <div className="contact-row-text">
                  <strong>Hours</strong>
                  <span>Mon–Fri: 8am – 8pm<br />Saturday: 9am – 6pm<br />Sunday: 10am – 4pm</span>
                </div>
              </div>

              <div className="map-placeholder">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3463.2!2d-95.3698!3d29.7604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDQ1JzM3LjQiTiA5NcKwMjInMTEuMyJX!5e0!3m2!1sen!2sus!4v1234567890"
                  allowFullScreen
                  loading="lazy"
                  title="Royal Pharmacy location"
                />
              </div>
            </div>

            <div>
              <div className="refill-card">
                <h3>Send us a message</h3>
                <p className="sub">We&apos;ll respond within one business hour during open hours.</p>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">First name</label>
                    <input className="form-input" type="text" placeholder="Margaret" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last name</label>
                    <input className="form-input" type="text" placeholder="Reynolds" />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email address</label>
                  <input className="form-input" type="email" placeholder="you@email.com" />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone (optional)</label>
                  <input className="form-input" type="tel" placeholder="(713) 555-0100" />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <select className="form-input">
                    <option>General inquiry</option>
                    <option>Prescription question</option>
                    <option>Insurance issue</option>
                    <option>Medication counseling</option>
                    <option>Delivery question</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-input" placeholder="How can we help you today?" />
                </div>

                <button className="btn btn-red" style={{ width: "100%", padding: "13px", fontSize: 15 }}>
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
