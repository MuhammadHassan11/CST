import React from 'react';
import { Link, NavLink, Routes, Route, useLocation } from 'react-router-dom';

const works = [
  {
    title: 'Loading & Unloading',
    slug: 'loading-unloading',
    desc: 'Organized material handling for industrial, commercial and project sites.',
    img: 'https://images.unsplash.com/photo-1532635026-d12867005472?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Cranes',
    slug: 'cranes',
    desc: 'Crane and lifting support for demanding site and industrial requirements.',
    img: 'https://images.pexels.com/photos/29502215/pexels-photo-29502215.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    title: 'Lifters',
    slug: 'lifter',
    desc: 'Lifting equipment to help move materials safely and efficiently on site.',
    img: 'https://images.unsplash.com/photo-1756402664856-91a90f90b70b?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Trucks',
    slug: 'trucks',
    desc: 'Transport for moving goods, equipment and materials to your site.',
    img: 'https://images.unsplash.com/photo-1778103617525-76877c583fa5?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Lowbed Trucks',
    slug: 'lowbed',
    desc: 'Heavy-haul transport for oversized machinery and construction equipment.',
    img: 'https://images.unsplash.com/photo-1697847726197-bc8bd6cc6e4d?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Oil Tankers & Bowsers',
    slug: 'oil-tanker-bowzer',
    desc: 'Tanker and bowser transport support, subject to project requirements.',
    img: 'https://images.unsplash.com/photo-1528458538087-f58e9ad895da?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Shovel & Excavators',
    slug: 'shovel-excavator',
    desc: 'Earthmoving equipment support for construction and site preparation.',
    img: 'https://images.unsplash.com/photo-1628645419184-26a1f2757340?auto=format&fit=crop&w=1200&q=85',
  },
];

const services = [
  {
    title: 'Manpower',
    desc: 'Workforce support for project operations, based on your scope and schedule.',
    img: 'https://images.unsplash.com/photo-1778074762022-c33cc42f79ae?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Civil Work & Construction',
    desc: 'Civil and construction support for site-based projects.',
    img: 'https://images.unsplash.com/photo-1651195297119-afc97f14a40d?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Cleaning Services',
    desc: 'Cleaning support to help keep work sites and facilities orderly.',
    img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Rigging',
    desc: 'Rigging and lifting coordination for heavy loads and site operations.',
    img: 'https://images.unsplash.com/photo-1582489851496-8c23fa583b70?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Generator Sales, Purchase & Maintenance',
    desc: 'Generator sales, purchase and maintenance support for project and site power needs.',
    img: 'https://images.pexels.com/photos/32713414/pexels-photo-32713414.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

function Logo({ light = false }) {
  return (
    <Link to="/" className={`brand${light ? ' brand-light' : ''}`}>
      <span className="brand-mark">
        <svg viewBox="0 0 52 52" aria-hidden="true">
          <g fill="none" stroke="#9ccde8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M26 2v12M14 5h24M26 3l-3 3h6M14 5l-5 9m5-9 5 9m19-9-5 9m5-9 5 9M8 14h12c-.7 2.7-2.7 4-6 4s-5.3-1.3-6-4zm22 0h12c-.7 2.7-2.7 4-6 4s-5.3-1.3-6-4z" />
          </g>
          <text x="3" y="35" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="800" letterSpacing="-1.5">
            <tspan fill="#a8ddb5">C</tspan><tspan fill="#9ccde8">S</tspan><tspan fill="#434a52">T</tspan>
          </text>
          <path d="M5 45h42" stroke="#a8ddb5" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand-name"><b>CITY</b><b>SERVICE</b><b>TRANSPORT</b></span>
    </Link>
  );
}

function ScrollToTop() {
  const { key } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [key]);

  return null;
}

function Header() {
  const [open, setOpen] = React.useState(false);
  const links = [['Home', '/'], ['About', '/about'], ['Work', '/work'], ['Services', '/services'], ['Contact', '/contact']];

  return (
    <header className="header">
      <div className="container nav-wrap">
        <Logo />
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle navigation">Menu</button>
        <nav className={open ? 'nav open' : 'nav'}>
          {links.map(([name, path]) => (
            <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{name}</NavLink>
          ))}
          <Link className="nav-cta" to="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo light />
          <p className="footer-copy">Moving projects forward with dependable transport, equipment and site services.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/about">About us</Link>
          <Link to="/work">Our capabilities</Link>
          <Link to="/services">Services</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <a href="mailto:cityservicetransport.opr@gmail.com">cityservicetransport.opr@gmail.com</a>
          <a href="tel:03218910809">03218910809</a>
          <span>Karachi · Islamabad</span>
        </div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} City Service Transport. All rights reserved.</div>
    </footer>
  );
}

function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}

function WorkCard({ item }) {
  return (
    <Link to={`/work/${item.slug}`} className="work-card">
      <div className="work-img">
        <img src={item.img} alt={item.title} loading="lazy" />
        <span className="card-arrow" aria-hidden="true">↗</span>
      </div>
      <div className="work-card-text">
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
      </div>
    </Link>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content">
          <span className="eyebrow light-eyebrow">YOUR PARTNER IN EVERY MOVE</span>
          <h1>Moving your work.<br /><em>Moving you forward.</em></h1>
          <p>City Service Transport provides transport, equipment and on-site support for projects that keep businesses moving.</p>
          <div className="hero-actions">
            <Link className="btn btn-gold" to="/work">Explore our capabilities <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" to="/contact">Talk to our team <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-note"><span className="note-line" />TRANSPORT · EQUIPMENT · SITE SERVICES</div>
        </div>
        <div className="hero-index">01 <span>/</span> 04</div>
      </section>
      <section className="intro-strip">
        <div className="container strip-inner">
          <b>Reliable people. Capable equipment. Practical solutions.</b>
          <span>Support shaped around your project.</span>
        </div>
      </section>
      <section className="section container">
        <SectionTitle
          eyebrow="WHAT WE DO"
          title="The right support for every site."
          desc="From material handling to heavy transport, explore the capabilities we can bring to your project."
        />
        <div className="work-grid">{works.slice(0, 4).map(item => <WorkCard item={item} key={item.slug} />)}</div>
        <div className="center"><Link className="btn btn-dark" to="/work">View all capabilities <span aria-hidden="true">↗</span></Link></div>
      </section>
      <section className="feature-band">
        <div className="container feature-inner">
          <div>
            <span className="eyebrow light-eyebrow">ONE TEAM. MULTIPLE CAPABILITIES.</span>
            <h2>Support that keeps<br /><em>your project moving.</em></h2>
          </div>
          <p>We bring transport, equipment and service capabilities together to help simplify project requirements. Tell us what you need, and we will discuss the next steps.</p>
          <Link className="btn btn-gold" to="/contact">Discuss a project <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}

function PageHero({ tag, title, desc }) {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">{tag}</span>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
    </section>
  );
}

function About() {
  const values = [
    ['01', 'Safety-minded', 'A careful, responsible approach to equipment and site operations.'],
    ['02', 'Client-focused', 'Support shaped around your schedule and project requirements.'],
    ['03', 'Flexible support', 'A range of capabilities through one point of contact.'],
  ];

  return (
    <>
      <PageHero
        tag="WHO WE ARE"
        title={<>A dependable partner<br />for work that moves.</>}
        desc="City Service Transport brings together transport, equipment and on-site services to support businesses and projects."
      />
      <section className="container split-section">
        <div className="split-image">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85"
            alt="Heavy equipment at a construction site"
            loading="lazy"
          />
        </div>
        <div className="split-copy">
          <span className="eyebrow">ABOUT CITY SERVICE</span>
          <h2>Practical solutions.<br /><em>Professional service.</em></h2>
          <p>We help make project operations easier by connecting clients with the transport, machinery and site services they need. We start by understanding your requirements, then coordinate suitable support for the job.</p>
          <p>Whether you need a single equipment move or broader site support, get in touch to discuss an approach that fits your project.</p>
          <Link className="btn btn-dark" to="/contact">Work with us <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <section className="values">
        <div className="container values-grid">
          <div><span className="eyebrow">OUR APPROACH</span><h2>Clear communication. Dependable support.</h2></div>
          {values.map(([number, title, description]) => (
            <div className="value" key={number}>
              <b>{number}</b><h3>{title}</h3><p>{description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Work() {
  return (
    <>
      <PageHero
        tag="OUR CAPABILITIES"
        title={<>Equipment and services<br />to get the job done.</>}
        desc="Explore our transport and equipment capabilities. Select a category to learn more."
      />
      <section className="container section work-page">
        <div className="work-grid">{works.map(item => <WorkCard item={item} key={item.slug} />)}</div>
      </section>
    </>
  );
}

function WorkDetail() {
  const { pathname } = useLocation();
  const slug = pathname.split('/').pop();
  const item = works.find(work => work.slug === slug);

  if (!item) {
    return <PageHero tag="WORK" title="Category not found" desc="Return to our capabilities page to explore available categories." />;
  }

  return (
    <>
      <section className="detail-hero">
        <img src={item.img} alt={item.title} />
        <div className="detail-overlay">
          <div className="container">
            <span className="eyebrow light-eyebrow">OUR CAPABILITIES / {item.title.toUpperCase()}</span>
            <h1>{item.title}</h1>
          </div>
        </div>
      </section>
      <section className="container detail-content">
        <div><span className="eyebrow">CAPABILITY OVERVIEW</span><h2>Support tailored<br />to your requirements.</h2></div>
        <div>
          <p>{item.desc}</p>
          <p>Share your project scope, location and timeline with our team so we can discuss suitable support for your requirements.</p>
          <Link className="btn btn-dark" to="/contact">Enquire about this service <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <section className="container related">
        <h2>Explore other capabilities</h2>
        <div className="related-links">
          {works.filter(work => work.slug !== item.slug).slice(0, 3).map(work => (
            <Link to={`/work/${work.slug}`} key={work.slug}>{work.title} <span aria-hidden="true">↗</span></Link>
          ))}
        </div>
      </section>
    </>
  );
}

function Services() {
  return (
    <>
      <PageHero
        tag="HOW WE SUPPORT YOU"
        title={<>More than transport.<br />Support for your whole site.</>}
        desc="Explore our service capabilities for your people, facilities and project sites."
      />
      <section className="container section service-list">
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="service-image">
                <img src={service.img} alt={service.title} loading="lazy" />
                <span className="service-num">0{index + 1}</span>
              </div>
              <div className="service-card-copy"><h2>{service.title}</h2><p>{service.desc}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="feature-band">
        <div className="container feature-inner">
          <div><span className="eyebrow light-eyebrow">NEED A COMBINED SOLUTION?</span><h2>Let us plan your<br /><em>next project.</em></h2></div>
          <p>Tell us what you need, and we will discuss how our transport, equipment and site services may support your project.</p>
          <Link className="btn btn-gold" to="/contact">Contact us <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}

function Contact() {
  return (
    <section className="container contact-layout contact-simple">
        <div className="contact-info">
          <h1>We are ready<br />to hear from you.</h1>
          <p>Send us your queries by email or phone, and our team will be in touch.</p>
          <div className="contact-item"><small>EMAIL</small><a href="mailto:cityservicetransport.opr@gmail.com">cityservicetransport.opr@gmail.com</a></div>
          <div className="contact-item"><small>PHONE</small><a href="tel:03218910809">03218910809</a></div>
          <div className="contact-item"><small>LOCATION</small><span>Karachi · Islamabad</span></div>
        </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<WorkDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<PageHero tag="404" title="Page not found" desc="The page you are looking for does not exist." />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
