import { useEffect } from "react";
import { Arrow, Header, Reveal } from "./components";
import { LearningLab } from "./LearningLab";
import { projects, type Project } from "./projects";
import { toolkit } from "./toolkit";

const method = [
  ["Analyse", "Understand the people, the task and the performance gap."],
  ["Design", "Define what learners need to do and how they will practise."],
  ["Develop", "Build clear, accessible content and purposeful interactions."],
  ["Implement", "Put learning into context and support its delivery."],
  ["Evaluate", "Gather feedback and refine the learning experience."],
];

function ProjectPreview({ project }: { project: Project }) {
  return (
    <figure className={`project-preview preview-${project.id}`}>
      <a
        className="preview-link"
        href={`/work/${project.id}`}
        aria-label={`View ${project.name} case study`}
      >
        <div className="browser-frame">
          <div className="browser-bar" aria-hidden="true">
            <span className="browser-dots">
              <i />
              <i />
              <i />
            </span>
            <span>
              {project.id === "barakaz"
                ? "barakaz.com"
                : "shazmeenbank.com / courses"}
            </span>
            <span>↗</span>
          </div>
          <img
            src={project.image}
            alt={project.imageAlt}
            width="1348"
            height="926"
            loading="lazy"
            decoding="async"
          />
        </div>
        <span className="preview-open" aria-hidden="true">
          <Arrow direction="up" />
        </span>
      </a>
      <figcaption>{project.imageCaption}</figcaption>
    </figure>
  );
}

function Home() {
  return (
    <>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-topline">
          <p className="eyebrow">
            <span className="small-dash" />
            INSTRUCTIONAL DESIGNER & LEARNING TECHNOLOGY SPECIALIST
          </p>
          <span className="hero-location">
            BASED IN NAIROBI · WORKING GLOBALLY
          </span>
        </div>
        <Reveal>
          <h1 id="hero-title">
            Designing learning.
            <br />
            <span>Enabling performance.</span>
          </h1>
        </Reveal>
        <div className="hero-bottom">
          <div>
            <p className="hero-description">
              I turn complex systems into clear, practical learning experiences
              that help people work with confidence.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore selected work <Arrow direction="down" />
              </a>
              <a className="text-link" href="#about">
                Meet Joshua <Arrow direction="up" />
              </a>
            </div>
          </div>
          <div className="hero-note">
            <span className="note-line" />
            <p>
              Learning design.
              <br />
              Engineering mindset.
              <br />
              <strong>Human impact.</strong>
            </p>
          </div>
        </div>
        <div className="hero-baseline">
          <span>CLARITY IN DESIGN. PURPOSE IN EVERY INTERACTION.</span>
          <a href="#work" aria-label="Scroll to selected work">
            <span>SCROLL TO EXPLORE</span>
            <Arrow direction="down" />
          </a>
        </div>
      </section>

      <section
        id="work"
        className="section work-section"
        aria-labelledby="work-title"
      >
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">01 / SELECTED WORK</p>
              <h2 id="work-title">
                Real systems.
                <br />
                <span>Meaningful learning.</span>
              </h2>
            </div>
            <p>
              From team onboarding to digital courses.
              <br />A closer look at the thinking and the work.
            </p>
          </Reveal>
          {projects.slice(0, 2).map((project, index) => (
            <Reveal
              key={project.id}
              className={`project-feature feature-${project.id}`}
            >
              <ProjectPreview project={project} />
              <div className="project-copy">
                <p className="project-number">
                  0{index + 1}
                  <span>{project.name}</span>
                </p>
                <p className="label project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-role">
                  <span className="label">MY CONTRIBUTION</span>
                  <p>{project.role}</p>
                </div>
                <a className="text-link" href={`/work/${project.id}`}>
                  Explore case study <Arrow direction="up" />
                </a>
              </div>
            </Reveal>
          ))}
          <details className="project-notes">
            <summary>
              More project notes <span>Zest Insurance Agency · SSTC</span>
              <span className="details-plus" aria-hidden="true">
                +
              </span>
            </summary>
            <div className="notes-grid">
              {projects.slice(2).map((project) => (
                <a key={project.id} href={`/work/${project.id}`}>
                  <span className="label">CASE STUDY IN DEVELOPMENT</span>
                  <h3>
                    {project.name}
                    <Arrow direction="up" />
                  </h3>
                  <p>{project.description}</p>
                </a>
              ))}
            </div>
          </details>
        </div>
      </section>

      <section
        id="about"
        className="section about-section"
        aria-labelledby="about-title"
      >
        <div className="container">
          <Reveal className="about-grid">
            <div>
              <p className="eyebrow">02 / THE PERSON BEHIND THE WORK</p>
              <h2 id="about-title">
                A learning designer.
                <br />
                An engineer’s
                <br />
                <span>way of thinking.</span>
              </h2>
            </div>
            <div className="about-copy">
              <p className="large-copy">
                I’m Joshua Karisa. I bring learning design and software
                engineering together to make complex knowledge usable.
              </p>
              <p>
                My work spans digital products, technical documentation, team
                training and learning platforms. I think about the whole
                experience: what people need to learn, how they will practise
                and what helps them apply it.
              </p>
              <a
                className="text-link"
                href="https://github.com/karisajoshua"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore my technical work <Arrow direction="up" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </Reveal>
          <div className="expertise-grid">
            {[
              [
                "01",
                "Learning strategy",
                "Needs analysis, learning objectives and practical assessment.",
              ],
              [
                "02",
                "Learning experiences",
                "Curriculum, multimedia and intuitive learner journeys.",
              ],
              [
                "03",
                "Learning technology",
                "Digital platforms, automation and performance support.",
              ],
            ].map(([number, title, text]) => (
              <Reveal key={number}>
                <span className="label expertise-number">{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="philosophy" aria-label="Learning philosophy">
        <div className="container philosophy-inner">
          <p className="eyebrow">THE PRINCIPLE BEHIND MY WORK</p>
          <Reveal>
            <blockquote>
              Learning should change
              <br />
              what people <em>can do.</em>
            </blockquote>
            <p>Start with people. Design for practice. Enable independence.</p>
          </Reveal>
          <span className="philosophy-mark" aria-hidden="true">
            ↗
          </span>
        </div>
      </section>

      <section
        id="method"
        className="section method-section"
        aria-labelledby="method-title"
      >
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">03 / MY APPROACH</p>
              <h2 id="method-title">Purpose before pixels.</h2>
            </div>
            <p>
              A structured foundation.
              <br />
              Room to test, learn and improve.
            </p>
          </Reveal>
          <ol className="method-steps">
            {method.map(([title, description], index) => (
              <li key={title}>
                <span className="method-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <p className="method-caption">
            <span />
            ADDIE informed. Iterative by design.
          </p>
        </div>
      </section>

      <section
        id="lab"
        className="section lab-section"
        aria-labelledby="lab-title"
      >
        <div className="container lab-grid">
          <Reveal className="lab-intro">
            <p className="eyebrow">04 / THE LEARNING LAB</p>
            <h2 id="lab-title">
              A little less reading.
              <br />
              <span>A little more doing.</span>
            </h2>
            <p>
              Experience a short learning design activity with choices, feedback
              and a clear takeaway.
            </p>
            <p className="lab-context">
              An original demonstration of how I connect learning objectives
              with meaningful practice.
            </p>
            <div className="lab-tags">
              <span>Decision-making</span>
              <span>Formative feedback</span>
            </div>
          </Reveal>
          <LearningLab />
        </div>
      </section>

      <section
        id="tools"
        className="section toolkit-section"
        aria-labelledby="tools-title"
      >
        <div className="container">
          <Reveal className="toolkit-heading">
            <p className="eyebrow">05 / THE TOOLKIT</p>
            <h2 id="tools-title">
              The right tools.
              <br />
              <span>For the right learning.</span>
            </h2>
          </Reveal>
          <dl className="toolkit-grid">
            {toolkit.map(({ name, detail, tools }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  {tools ? (
                    <ul className="toolkit-brands">
                      {tools.map((tool) => (
                        <li className="tool-brand" key={tool.name}>
                          {tool.logo && (
                            <img
                              className={
                                tool.wide
                                  ? "tool-logo tool-logo-wide"
                                  : "tool-logo"
                              }
                              src={`/logos/${tool.logo}`}
                              alt={tool.wide ? "Articulate" : ""}
                              width={tool.wide ? 88 : 26}
                              height="26"
                              loading="lazy"
                              decoding="async"
                            />
                          )}
                          <span>{tool.name}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    detail
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        id="contact"
        className="contact-section"
        aria-labelledby="contact-title"
      >
        <div className="container contact-inner">
          <p className="eyebrow">06 / LET’S CONNECT</p>
          <h2 id="contact-title">
            Good learning starts
            <br />
            with a conversation<span>.</span>
          </h2>
          <div className="contact-bottom">
            <p>
              Exploring a learning design role or a new project?
              <br />
              Let’s talk about what we can build together.
            </p>
            <div className="contact-links">
              <a
                className="button button-light contact-button"
                href="mailto:karisajoshua33@gmail.com"
              >
                Email Joshua <Arrow direction="up" />
              </a>
              <a
                className="contact-email"
                href="mailto:karisajoshua33@gmail.com"
              >
                karisajoshua33@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function CaseStudy({ project }: { project: Project }) {
  return (
    <>
      <section className="container case-hero">
        <a className="back-link" href="/#work">
          <Arrow />
          All selected work
        </a>
        <p className="eyebrow">CASE STUDY / {project.name.toUpperCase()}</p>
        <h1>{project.title}</h1>
        <p className="hero-description">{project.challenge}</p>
        {project.url && (
          <a
            className="button button-primary"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit project <Arrow direction="up" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        {project.image && <ProjectPreview project={project} />}
      </section>
      <section className="container case-content" aria-label="Project details">
        <dl>
          {[
            ["Challenge", project.challenge],
            ["Audience", project.audience],
            ["Learning strategy", project.approach],
            ["Delivery", project.delivery],
            ["Evidence & outcomes", project.evidence],
          ].map(([title, detail]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
        {project.source && (
          <a
            className="text-link"
            href={project.source}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.sourceLabel}
            <Arrow direction="up" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        {project.id === "barakaz" && (
          <figure className="support-evidence">
            <img
              src="/images/barakaz-help.webp"
              alt="The live Barakaz Help Center with task-based answers for ordering, tracking and selling."
              width="1348"
              height="926"
              loading="lazy"
            />
            <figcaption>
              Public Help Center · Performance support on the live platform
            </figcaption>
          </figure>
        )}
        <a className="text-link case-lab-link" href="/#lab">
          Explore the Learning Lab <Arrow direction="up" />
        </a>
      </section>
    </>
  );
}

export function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const project = projects.find((item) => path === `/work/${item.id}`);
  useEffect(() => {
    document.title = project
      ? `${project.name} | Joshua Karisa`
      : path === "/"
        ? "Joshua Karisa | Instructional Design & Learning Technology"
        : "Page not found | Joshua Karisa";
  }, [path, project]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {project ? (
          <CaseStudy project={project} />
        ) : path === "/" ? (
          <Home />
        ) : (
          <section className="container not-found">
            <p className="eyebrow">404 / PAGE NOT FOUND</p>
            <h1>
              Let’s get you
              <br />
              back on track.
            </h1>
            <a className="button button-primary" href="/">
              Back to the portfolio <Arrow />
            </a>
          </section>
        )}
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <a href="/" className="footer-name">
            Joshua Karisa<span>Instructional design & learning technology</span>
          </a>
          <span>© {new Date().getFullYear()} Joshua Karisa</span>
          <a className="footer-top" href="#main">
            Back to top <Arrow direction="up" />
          </a>
        </div>
      </footer>
    </>
  );
}
