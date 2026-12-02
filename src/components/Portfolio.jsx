import Header from './Header'
import TextScramble from './TextScramble'

const base = import.meta.env.BASE_URL
const linkedin = 'https://www.linkedin.com/in/i-am-jignesh/'

const projects = [
  {
    name: 'SmartPharma360 Offline Billing',
    category: 'Retail operations',
    description: 'Reconciled synced invoices so an offline sale appears once in the completed list after it reaches the ERP.',
    href: `${base}work/smartpharma360-offline-billing/`,
  },
  {
    name: 'OrderPlus B2B Ordering',
    category: 'Pharmacy ordering',
    description: 'Added immediate cart feedback and reset customer context between new orders in the pharmacy agent workflow.',
    href: `${base}work/orderplus-b2b-ordering/`,
    store: 'https://play.google.com/store/apps/details?id=com.sp360.orderplus&hl=en_IN',
  },
  {
    name: 'PillPlus',
    category: 'Consumer pharmacy',
    description: 'Led mobile development for a pharmacy shopping app, including cart and checkout work and Android and iOS releases.',
    store: 'https://play.google.com/store/apps/details?hl=en-US&id=com.pillplus',
  },
  {
    name: 'React and MySQL Filters',
    category: 'Client web application',
    description: 'Built React filters backed by MySQL and worked on page-load optimization for an existing web app.',
    upwork: 'https://www.upwork.com/freelancers/~0127539a17489c3757',
  },
]

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main" data-section-link>Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="wrap">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-greeting">_hello_you()</p>
            <p className="hero-name">I’m <TextScramble />.</p>
            <p className="eyebrow">Hyderabad, India</p>
            <h1 id="hero-title">React Native &amp; Node.js Engineer for Commerce Apps</h1>
            <p className="lead">I fix and extend existing mobile apps, from checkout and offline billing to API integrations and Android and iOS releases.</p>
            <div className="actions">
              <a className="button primary" href="#work" data-section-link>View selected work</a>
              <a className="button" href={`${base}resume/`}>Résumé</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <img src={`${base}images/pie.svg`} alt="" width="456" height="402" />
          </div>
        </section>

        <section aria-labelledby="work" className="section">
          <h2 id="work" tabIndex={-1}>Selected work</h2>
          <div className="project-grid">
            {projects.map(({ name, category, description, href, store, upwork }) => (
              <article className="project" key={name}>
                <p className="eyebrow">{category}</p>
                <h3>{name}</h3>
                <p>{description}</p>
                <div className="project-links">
                  {href && <a href={href} aria-label={`Read case study for ${name}`}>Read case study <span aria-hidden="true">→</span></a>}
                  {store && <a href={store} aria-label={`View ${name} on Google Play`}>Google Play <span aria-hidden="true">↗</span></a>}
                  {upwork && <a href={upwork}>Upwork work history <span aria-hidden="true">↗</span></a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="experience" className="section">
          <h2 id="experience" tabIndex={-1}>Experience</h2>
          <div className="experience">
            <div>
              <h3>Senior Full-Stack Engineer</h3>
              <p>I lead mobile and web engineering at SmartPharma360, working across ordering, billing, integrations, and releases. Earlier work includes CRM modules, reporting dashboards, and ERP workflows.</p>
              <a href={`${base}resume/`}>Read my résumé <span aria-hidden="true">→</span></a>
            </div>
            <dl>
              <div><dt>Mobile</dt><dd>React Native, TypeScript, Android, iOS</dd></div>
              <div><dt>APIs and data</dt><dd>Node.js, REST APIs, PostgreSQL, Firebase</dd></div>
              <div><dt>Releases</dt><dd>Google Play and App Store delivery</dd></div>
            </dl>
          </div>
        </section>

        <section className="section">
          <h2>Client feedback</h2>
          <div className="feedback">
            <figure>
              <blockquote>“He helped us optimize our database and helped us with several front-end bugs.”</blockquote>
              <figcaption>Moises Nai · Database and frontend work</figcaption>
            </figure>
            <figure>
              <blockquote>“Jignesh delivered good work on this CodeIgniter project and I am happy with his work.”</blockquote>
              <figcaption>Pankaj Biswas · CodeIgniter project</figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="contact" className="section contact">
          <h2 id="contact" tabIndex={-1}>Contact</h2>
          <a className="button primary" href={linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
        </section>
      </main>
      <footer className="wrap site-footer">
        <span>Jignesh R.</span>
        <a href="https://github.com/jignesh-builds">GitHub</a>
        <a href="mailto:jigneshr16.iipl@gmail.com">Email</a>
      </footer>
    </>
  )
}
