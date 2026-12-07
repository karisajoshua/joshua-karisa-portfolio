import { Arrow, Reveal } from "./components";
import { CoursePreview } from "./CoursePreview";
import { CurriculumPreview } from "./CurriculumPreview";
import { projects, type Project } from "./projects";

function EvidenceFigure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="case-evidence-figure">
      <img
        src={src}
        alt={alt}
        width="1348"
        height="926"
        loading="lazy"
        decoding="async"
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const next =
    projects[
      (projects.findIndex((item) => item.id === project.id) + 1) %
        projects.length
    ];
  return (
    <>
      <section className="container case-hero">
        <a className="back-link" href="/#work">
          <Arrow />
          All selected work
        </a>
        <div className="case-kicker">
          <p className="eyebrow">
            {project.name.toUpperCase()} / {project.category}
          </p>
          <span
            className={`project-status status-${project.status === "Client project" ? "client" : "preview"}`}
          >
            {project.status}
          </span>
        </div>
        <Reveal>
          <h1>{project.title}</h1>
          <p className="case-lead">{project.description}</p>
        </Reveal>
        <nav className="case-section-nav" aria-label="Case study sections">
          <a href="#inside-course">Inside the course</a>
          <a href="#overview">Overview</a>
          <a href="#design">Design decisions</a>
          <a href="#evidence">
            {project.status === "Client project"
              ? "Project evidence"
              : "Explore the sample"}
          </a>
        </nav>
        <dl className="case-facts">
          <div>
            <dt>MY ROLE</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>THE AUDIENCE</dt>
            <dd>{project.audience}</dd>
          </div>
          <div>
            <dt>THE FOCUS</dt>
            <dd>{project.approach}</dd>
          </div>
        </dl>
      </section>
      <section
        id="inside-course"
        className="container case-course-section"
        aria-labelledby="inside-course-title"
      >
        <div className="course-section-heading">
          <div>
            <p className="eyebrow">A LOOK INSIDE</p>
            <h2 id="inside-course-title">See the learning in action.</h2>
          </div>
          <p>
            Open a lesson. Explore the activity.
            <br />
            See the experience from the learner’s side.
          </p>
        </div>
        <CoursePreview key={project.id} projectId={project.id} />
      </section>
      <section id="overview" className="container case-section case-overview">
        <p className="eyebrow">01 / THE CHALLENGE</p>
        <div className="case-editorial">
          <h2>{project.challenge}</h2>
          <div>
            <p>{project.context}</p>
            <ul className="case-output-list" aria-label="Project outputs">
              {project.outputs.map((output) => (
                <li key={output}>{output}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section id="design" className="case-design-band">
        <div className="container case-section">
          <p className="eyebrow">02 / THE DESIGN DECISIONS</p>
          <div className="case-decisions">
            {project.decisions.map((decision, index) => (
              <Reveal key={decision.title}>
                <span className="label">0{index + 1}</span>
                <h3>{decision.title}</h3>
                <p>{decision.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="evidence" className="container case-section">
        <p className="eyebrow">
          03 /{" "}
          {project.status === "Client project"
            ? "THE WORK, IN CONTEXT"
            : "EXPERIENCE THE APPROACH"}
        </p>
        {project.id === "barakaz" && (
          <>
            <h2>
              A knowledge hub.
              <br />
              <span>Different ways in.</span>
            </h2>
            <EvidenceFigure
              src="/images/barakaz-documentation.webp"
              alt="The live Barakaz documentation hub with separate starting points for customers, vendors, developers and administrators."
              caption="Public documentation hub · Captured from the live project"
            />
            <div className="case-editorial case-evidence-description">
              <h3>One task. A practical guide.</h3>
              <p>
                The Vendor Academy product-listing tutorial sets out
                prerequisites, the listing sequence and quality checks. It shows
                how technical knowledge can become a reference someone can use
                while working.
              </p>
            </div>
            <EvidenceFigure
              src="/images/barakaz-listing-guide.webp"
              alt="The live Vendor Academy tutorial showing the prerequisites and workflow for creating a product listing."
              caption="Vendor Academy · Product-listing tutorial"
            />
          </>
        )}
        {project.id === "shazmeen" && (
          <>
            <h2>
              Structure that supports
              <br />
              <span>the next learning step.</span>
            </h2>
            <ol
              className="course-hierarchy"
              aria-label="Course content hierarchy"
            >
              {["Course", "Module", "Lesson", "Resource"].map(
                (label, index) => (
                  <li key={label}>
                    <span className="label">0{index + 1}</span>
                    <strong>{label}</strong>
                    <Arrow />
                  </li>
                ),
              )}
            </ol>
            <EvidenceFigure
              src="/images/shazmeen-courses.webp"
              alt={project.imageAlt!}
              caption="Public course catalogue · Captured from the live project"
            />
            <div className="case-editorial case-evidence-description">
              <h3>Navigation, media and resources.</h3>
              <p>
                The public learner-player source shows a curriculum beside the
                selected lesson, video support, lesson-specific downloads and
                completion controls. The source links below make the
                implementation inspectable without exposing private learner
                accounts.
              </p>
            </div>
          </>
        )}
        {project.id === "zest" && (
          <div className="case-editorial">
            <h2>Support that fades as confidence grows.</h2>
            <div>
              <p>
                The course preview begins with a short briefing, then opens the
                working simulation. Learners can watch the task, practise with
                prompts and check all three decisions independently.
              </p>
              <a className="text-link" href="#inside-course">
                Try the course preview <Arrow direction="up" />
              </a>
            </div>
          </div>
        )}
        {project.id === "sstc" && <CurriculumPreview />}
        {project.links.length > 0 && (
          <div className="case-source-links">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="label">{link.note}</span>
                <strong>
                  {link.label}
                  <Arrow direction="up" />
                </strong>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        )}
      </section>
      <section className="container case-section case-outcome">
        <p className="eyebrow">04 / DELIVERY & EVIDENCE</p>
        <div className="case-editorial">
          <h2>
            {project.status === "Client project"
              ? "What the work makes possible."
              : "What this sample demonstrates."}
          </h2>
          <div>
            <p>{project.result}</p>
            <details className="evidence-note">
              <summary>About this evidence</summary>
              <p>{project.evidence}</p>
            </details>
          </div>
        </div>
      </section>
      <section className="case-next">
        <div className="container">
          <a href={`/work/${next.id}`}>
            <span className="eyebrow">NEXT / {next.status.toUpperCase()}</span>
            <span className="case-next-title">
              {next.name}
              <Arrow direction="up" />
            </span>
          </a>
          <a className="text-link" href="/#contact">
            Discuss a role or project <Arrow direction="up" />
          </a>
        </div>
      </section>
    </>
  );
}
