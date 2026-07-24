import EstimateForm from "./EstimateForm";

export default function Home() {
  return (
    <>
      <header>
        <div className="nav">
          <div className="brand">
            <div className="brand-mark">R</div>
            Rooted Grounds
          </div>
          <div className="nav-links">
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#work">Our Work</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
            <a href="tel:3195550142" className="call-btn">(319) 555-0142</a>
          </div>
          <button className="menu-toggle" aria-label="Menu">&#9776;</button>
        </div>
      </header>

      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <div className="eyebrow">Cedar Falls &amp; surrounding areas</div>
            <h1>Yards that look <em>cared for</em>, not just cut.</h1>
            <p className="lede">
              Rooted Grounds handles the full range — weekly mowing, seasonal
              cleanups, and full landscape redesigns — for homeowners who want
              their yard to actually look like someone&rsquo;s paying attention to it.
            </p>
            <div className="hero-ctas">
              <a href="#contact" className="btn-primary">Get a Free Estimate</a>
              <a href="tel:3195550142" className="btn-ghost">Call (319) 555-0142</a>
            </div>
          </div>
          <div className="ticket">
            <div className="ticket-head">
              <div className="ticket-title">Estimate No. 0142</div>
              <div className="mono">ROOTED GROUNDS</div>
            </div>
            <div className="ticket-row"><span>Spring cleanup &amp; mulch</span><span>$220</span></div>
            <div className="ticket-row"><span>Weekly mow + edge</span><span>$45 / wk</span></div>
            <div className="ticket-row"><span>Landscape design</span><span>Quote on-site</span></div>
            <div className="ticket-stamp">Free walkthrough</div>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div className="wrap">
          <span>Licensed &amp; Insured</span>
          <span>12 Years in Cedar Falls</span>
          <span>Free On-Site Estimates</span>
          <span>Satisfaction Guaranteed</span>
        </div>
      </div>

      <section id="services">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">What we do</div>
            <h2>Three ways to get your yard back</h2>
            <p>Most clients start with one service and add the others once they see the difference. No long-term contracts required.</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <span className="service-num">01 / MAINTENANCE</span>
              <h3>Weekly Lawn Care</h3>
              <p>Mowing, edging, and trimming on a set weekly schedule — rain-adjusted, and we text you if a visit shifts.</p>
            </div>
            <div className="service-card">
              <span className="service-num">02 / SEASONAL</span>
              <h3>Cleanups &amp; Mulching</h3>
              <p>Spring and fall cleanups, fresh mulch beds, leaf removal, and gutter clearing before winter hits.</p>
            </div>
            <div className="service-card">
              <span className="service-num">03 / DESIGN</span>
              <h3>Landscape Redesign</h3>
              <p>Full bed redesigns, walkway installs, and small hardscaping — we sketch it on-site before any work starts.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="gallery-section">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Recent work</div>
            <h2>A few yards we&rsquo;ve turned around</h2>
            <p>Real before/after photos go here once you&rsquo;re live — this is placeholder layout showing exactly how they&rsquo;ll be framed.</p>
          </div>
          <div className="gallery-grid">
            <div className="ba-card">
              <div className="ba-imgs">
                <div className="ba-before"><span className="ba-tag">Before</span><span className="ba-icon">&#9678;</span></div>
                <div className="ba-after"><span className="ba-tag">After</span><span className="ba-icon">&#127807;</span></div>
              </div>
              <div className="ba-caption">
                <h4>Front bed redesign — College Hill</h4>
                <p>Overgrown border replaced with layered plantings and fresh edging.</p>
              </div>
            </div>
            <div className="ba-card">
              <div className="ba-imgs">
                <div className="ba-before"><span className="ba-tag">Before</span><span className="ba-icon">&#9678;</span></div>
                <div className="ba-after"><span className="ba-tag">After</span><span className="ba-icon">&#127807;</span></div>
              </div>
              <div className="ba-caption">
                <h4>Backyard cleanup — Greenhill Rd</h4>
                <p>Full fall cleanup, mulch refresh, and lawn edging along the fence line.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">How it works</div>
            <h2>From first call to finished yard</h2>
          </div>
          <div className="process-list">
            <div className="process-item">
              <div className="process-step">01</div>
              <div><h3>Free walkthrough</h3><p>We come out, walk the property with you, and talk through what you actually want — no obligation.</p></div>
            </div>
            <div className="process-item">
              <div className="process-step">02</div>
              <div><h3>Written estimate</h3><p>You get a clear, itemized quote same day — no vague &ldquo;call for pricing.&rdquo;</p></div>
            </div>
            <div className="process-item">
              <div className="process-step">03</div>
              <div><h3>Scheduled work</h3><p>We set a start date that works for you and confirm by text the day before.</p></div>
            </div>
            <div className="process-item">
              <div className="process-step">04</div>
              <div><h3>Ongoing care</h3><p>If it&rsquo;s a recurring service, you&rsquo;re set on a schedule — with a direct line if anything ever needs adjusting.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonial-section">
        <div className="wrap">
          <div className="quote-mark">&#8220;</div>
          <blockquote>They showed up when they said they would and the yard looked better after one visit than it had in two years. Simple as that.</blockquote>
          <div className="testimonial-attr">— PLACEHOLDER TESTIMONIAL, COLLEGE HILL HOMEOWNER</div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Get in touch</div>
            <h2>Get your free estimate</h2>
            <p>Fill out the form or call directly — most estimates are scheduled within 2-3 days.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Rooted Grounds Landscaping</h3>
              <div className="info-row">
                <div className="icon-box">&#9742;</div>
                <div><div className="label">Phone</div><div className="value">(319) 555-0142</div></div>
              </div>
              <div className="info-row">
                <div className="icon-box">&#9993;</div>
                <div><div className="label">Email</div><div className="value">hello@rootedgroundsia.com</div></div>
              </div>
              <div className="info-row">
                <div className="icon-box">&#9679;</div>
                <div><div className="label">Service Area</div><div className="value">Cedar Falls, Waterloo &amp; surrounding areas</div></div>
              </div>
              <div className="info-row">
                <div className="icon-box">&#128337;</div>
                <div><div className="label">Hours</div><div className="value">Mon–Sat, 7am–6pm</div></div>
              </div>
              <div className="map-box"><span>Map embed placeholder — service area</span></div>
            </div>
            <EstimateForm />
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-brand"><div className="brand-mark">R</div>Rooted Grounds Landscaping</div>
            <div className="footer-areas">
              <div className="label">Service Area</div>
              Cedar Falls · Waterloo · Hudson · Evansdale
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2026 Rooted Grounds Landscaping. Demo site — not a real business.</span>
            <span>Licensed &amp; Insured · Free Estimates</span>
          </div>
        </div>
      </footer>

      <div className="sticky-call">
        <a href="tel:3195550142">&#9742; Call Now — (319) 555-0142</a>
      </div>
    </>
  );
}
