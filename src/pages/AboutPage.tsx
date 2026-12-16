import { Fragment } from "react"
import { Footer, Header } from "../components/layout"
import "./AboutPage.css"

const assets = "/assets"

const stats = [
  ["200+", "Brands Campaigns"],
  ["7", "Days to delivery"],
  ["90%", "Client retention"],
  ["4.8", "/5 Client rating"],
]

const steps = [
  ["Strategy", "Understanding the brand and building a purposeful content direction."],
  [
    "Creative direction",
    "Shaping concepts, visual language, storytelling and the overall creative approach.",
  ],
  [
    "Production",
    "Bringing ideas to life through thoughtful shoots and coordinated creative production.",
  ],
  [
    "Execution",
    "Turning finished content into ready-to-use brand assets and supporting publishing where required.",
  ],
]

const disciplines = [
  ["Fashion", "/fashion/"],
  ["Jewellery", "/jewellery/"],
  ["Beauty", "/beauty/"],
  ["Home and Living", "/lifestyle/"],
  ["Accessories", "/accessories/"],
  ["Food and Beverages", "/food-and-beverages/"],
  ["Pet Care", "/pet-care/"],
]

function Arrow() {
  return <span aria-hidden="true">↗</span>
}

export default function AboutPage() {
  return (
    <div className="about-page">
      <Header />

      <main id="top">
        <section className="hero" aria-label="ECHOA founders">
          <img className="hero-layer hero-image" src={`${assets}/about/about-hero.webp`} alt="" />
          <div className="hero-shade" />
        </section>

        <section className="intro section-pad" id="about">
          <div className="intro-heading">
            <h1>
              We create content that
              gives brands a presence.
            </h1>
          </div>
          <p className="intro-copy">
            ECHOA is a brand content company working with brands in fashion, jewellery, beauty, and
            the home and living space. We bring together strategy, creative direction and
            production to create considered content that helps brands communicate who they are,
            what they stand for and why they matter.
          </p>
        </section>

        <section className="stats section-pad" aria-label="ECHOA at a glance">
          <p className="stats-lead">
            Strategy, creative direction and production, brought together to create content for
            brands.
          </p>
          <div className="stats-grid">
            {stats.map(([number, label], index) => (
              <Fragment key={label}>
                <div className="stat">
                  <strong>{number}</strong>
                  <span>{label}</span>
                </div>
                {index < stats.length - 1 && (
                  <span className="stats-divider" aria-hidden="true" />
                )}
              </Fragment>
            ))}
          </div>
        </section>

        <section className="belief section-pad">
          <p className="eyebrow light">What we believe</p>
          <h2>
            Brands deserve to
            <br />
            be <em>remembered,</em>
            <br />
            not just seen.
          </h2>
          <div className="belief-grid">
            <p>In a world constantly producing more content, being visible is no longer enough.</p>
            <p>
              What makes a brand stay with someone is the thought behind what it puts out: the story
              it tells, the feeling it creates and the impression it leaves behind.
            </p>
            <p className="belief-quote">
              We believe every idea has the potential to create a ripple.
            </p>
          </div>
        </section>

        {/* <section className="process section-pad" id="services">
          <div className="section-intro">
            <p className="eyebrow">How we work</p>
            <h2>From a thought to something tangible.</h2>
            <p>
              Good content doesn't begin with a camera. It begins with understanding the brand, its
              audience and what it needs to communicate.
            </p>
          </div>
          <div className="process-grid">
            {steps.map(([title, copy], index) => (
              <article className="process-card" key={title}>
                <span className="step-number">0{index + 1}</span>
                <span className="step-title">{title}</span>
                <span className="step-copy">{copy}</span>
              </article>
            ))}
          </div>
        </section> */}

        <section className="services section-pad">
          <div className="services-copy">
            <p className="eyebrow light">What we do</p>
            <h2>
              Thoughtfully built.
              <br />
              <em>Creatively delivered.</em>
            </h2>
            <p>
              We work across the content process, offering brands the creative thinking and
              production support needed to show up with clarity and consistency.
            </p>
          </div>
          <div className="discipline-list">
            {disciplines.map(([discipline, href]) => (
              <a href={href} key={discipline}>
                <span>{discipline}</span>
                <Arrow />
              </a>
            ))}
          </div>
        </section>

        <section className="people section-pad" id="people">
          <div className="people-heading">
            <div>
              <p className="eyebrow">Meet the Founders</p>
              <h2>
                Harshita Pandey & Jayshree Pruthi
                <br/>
                <em>Co-founders, ECHOA</em>
              </h2>
            </div>
            <p>
              Bringing together experience in front of the camera and vision behind it, Harshita and Jayshree founded ECHOA with a shared passion for creating meaningful brand content. With Harshita’s experience in acting, modelling and on-set production, and Jayshree’s eye for creative direction, strategy and building ideas from the ground up, they bring two complementary perspectives to every project. What began with a chance meeting on a production set grew into a friendship, a shared vision and eventually, ECHOA.
            </p>
          </div>
          <div className="portrait-grid">
            <article className="portrait">
              <img src={`${assets}/about/jayashree.webp`} alt="Jayshree" />
              <div className="portrait-caption">
                <strong>Jayshree</strong>
                <span>Founder &amp; Creative Lead</span>
              </div>
            </article>
            <article className="portrait">
              <img src={`${assets}/about/harshita.webp`} alt="Harshita Pandey" />
              <div className="portrait-caption">
                <strong>Harshita Pandey</strong>
                <span>Co founder</span>
              </div>
            </article>
          </div>
        </section>

        <section className="cta" id="contact">
          <p className="eyebrow light">Let's create something</p>
          <h2>
            Let's build something
            <br />
            <em>worth remembering.</em>
          </h2>
          <p>Have a brand, a brief or an idea in mind? We'd love to hear about it.</p>
          <a href="mailto:hello@echoa.in?subject=Starting%20a%20project">
            Start a project <Arrow />
          </a>
        </section>
      </main>

      <Footer />
    </div>
  )
}
