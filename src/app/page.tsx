export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#" aria-label="ATC Quadratic Technologies home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="brand-name">ATC <b>Quadratic</b></span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#mission">Mission</a>
          <a href="#atc">ATC</a>
          <a href="#funding">Funding</a>
          <a href="#founder">Founder</a>
        </nav>
        <a className="nav-contact" href="#contact">
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><span /> Research-driven technology</p>
              <h1>Advancing ideas through <em>Atomic Technology.</em></h1>
              <p className="hero-lede">
                ATC Quadratic Technologies explores, develops, and communicates technology
                concepts designed to support discovery, collaboration, and practical innovation.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#mission">Explore our mission <span>→</span></a>
                <a className="text-link" href="#atc">Understand ATC <span>↓</span></a>
              </div>
            </div>

            <div className="system-card" aria-label="Atomic Technology Code overview">
              <div className="system-card-head">
                <div>
                  <span className="status-dot" />
                  Research framework
                </div>
                <span>ATC / 01</span>
              </div>
              <div className="network" aria-hidden="true">
                <div className="orbit orbit-one"><span /></div>
                <div className="orbit orbit-two"><span /></div>
                <div className="orbit orbit-three"><span /></div>
                <div className="core"><i /></div>
                <div className="node node-one">AI</div>
                <div className="node node-two">DATA</div>
                <div className="node node-three">CORE</div>
              </div>
              <div className="system-card-foot">
                <span>Structured inquiry</span>
                <b>ATC</b>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Core capabilities">
          <div className="container trust-inner">
            <p>Guided by research principles</p>
            <div className="capability-list">
              <span>INQUIRY</span>
              <span>INTEGRITY</span>
              <span>COLLABORATION</span>
              <span>DISCOVERY</span>
            </div>
          </div>
        </section>

        <section className="services" id="mission">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow dark"><span /> Mission</p>
              <h2>Build knowledge through <em>purposeful inquiry.</em></h2>
            </div>
            <div className="service-grid">
              <article className="service-card featured">
                <span className="service-number">01</span>
                <div className="service-icon">⌁</div>
                <h3>Advance Research</h3>
                <p>Support open-ended investigation across emerging technical concepts and responsible applications.</p>
                <a href="#atc">Explore ATC <span>→</span></a>
              </article>
              <article className="service-card">
                <span className="service-number">02</span>
                <div className="service-icon">◇</div>
                <h3>Enable Collaboration</h3>
                <p>Create clear pathways for researchers, builders, institutions, and community partners to work together.</p>
                <a href="#founder">Meet the founder <span>→</span></a>
              </article>
              <article className="service-card">
                <span className="service-number">03</span>
                <div className="service-icon">◫</div>
                <h3>Document Discovery</h3>
                <p>Translate complex ideas into structured, accessible knowledge for further study and evaluation.</p>
                <a href="#funding">View funding <span>→</span></a>
              </article>
            </div>
          </div>
        </section>

        <section className="approach" id="atc">
          <div className="container approach-grid">
            <div className="approach-copy">
              <p className="eyebrow dark"><span /> Proprietary research architecture</p>
              <h2>Atomic Technology Code <em>(ATC)</em></h2>
              <p>
                Atomic Technology Code (ATC) is a proprietary research architecture exploring
                new approaches to trusted computing, continuous verification, and cybersecurity
                resilience. ATC is currently in ongoing research and development, with concepts
                being investigated, evaluated, and refined through structured study.
              </p>
              <p>
                The architecture is intended to inform responsible technology design and
                testable hypotheses rather than provide guaranteed security or performance.
                Findings and implementations remain subject to validation, independent review,
                and further research.
              </p>
              <p>
                ATC is currently pursuing prototype development, technical validation,
                grant funding, and strategic partnerships as part of its research and
                development pathway.
              </p>
              <a className="text-link dark-link" href="#contact">Discuss the framework <span>→</span></a>
            </div>
            <div className="approach-list">
              <article>
                <span>01</span>
                <div><h3>Identify</h3><p>Separate a complex concept into observable components and assumptions.</p></div>
              </article>
              <article>
                <span>02</span>
                <div><h3>Relate</h3><p>Examine interactions between ideas, systems, evidence, and constraints.</p></div>
              </article>
              <article>
                <span>03</span>
                <div><h3>Evaluate</h3><p>Use transparent methods and documented findings to assess outcomes.</p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="services funding" id="funding">
          <div className="container funding-grid">
            <div className="funding-copy">
              <p className="eyebrow dark"><span /> Funding Opportunities</p>
              <h2>Support research that asks <em>better questions.</em></h2>
            </div>
            <div className="funding-details">
              <p>
                Funding conversations are open to organizations and individuals interested in
                research, prototype development, technical validation, grant funding,
                and strategic partnerships.
              </p>
              <ul>
                <li>Research grants and institutional partnerships</li>
                <li>Technical feasibility studies</li>
                <li>Co-development and pilot evaluation</li>
                <li>Academic and public-interest collaboration</li>
              </ul>
              <a className="text-link dark-link" href="#contact">Discuss opportunities <span>→</span></a>
            </div>
          </div>
        </section>

        <section className="approach founder" id="founder">
          <div className="container founder-grid">
            <div className="founder-monogram" aria-label="Shawn C. Shannon"><span>SC</span></div>
            <div className="founder-copy">
              <p className="eyebrow dark"><span /> Founder</p>
              <h2>Shawn C. Shannon</h2>
              <p>
                Founder of ATC Quadratic Technologies, Shawn C. Shannon leads the organization&apos;s
                research-oriented mission and provides a point of connection for prospective
                collaborators, research partners, and funding opportunities.
              </p>
            </div>
          </div>
        </section>

        <section className="cta" id="contact">
          <div className="container cta-inner">
            <div>
              <p className="eyebrow"><span /> Contact information</p>
              <h2>Start a research <em>conversation.</em></h2>
            </div>
            <a className="button button-light" href="mailto:hello@atcquadratic.com">
              hello@atcquadratic.com <span>↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer id="about">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#" aria-label="Back to top">
            <span className="brand-mark" aria-hidden="true"><span /><span /></span>
            <span className="brand-name">ATC <b>Quadratic</b></span>
          </a>
          <p>© 2026 ATC Quadratic Technologies</p>
          <div className="footer-links"><a href="#">LinkedIn</a><a href="#">Privacy</a></div>
        </div>
      </footer>
    </>
  );
}
