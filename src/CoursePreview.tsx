import { useRef, useState } from "react";
import { Arrow } from "./components";
import { courseSnippets } from "./courseSnippets";
import { SoftwarePractice } from "./SoftwarePractice";

function BookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14" />
    </svg>
  );
}

/** A static, decorative miniature. Its enclosing project link is the only control. */
export function CourseThumbnail({ projectId }: { projectId: string }) {
  const course = courseSnippets[projectId];
  if (projectId === "barakaz" || projectId === "shazmeen" || projectId === "sstc") {
    const academy = projectId === "barakaz";
    const lab = projectId === "sstc";
    return (
      <div className={`course-thumbnail branded-thumb course-theme-${projectId}`} aria-hidden="true">
        <div className="brand-thumb-bar"><BookIcon />{academy ? "Barakaz Vendor Academy" : lab ? "SSTC / Digital Skills Lab" : "Shazmeen Bank / My Courses"}</div>
        <div className="brand-thumb-grid">
          <div><b>{academy ? "Vendor guides" : lab ? "Project steps" : "Course content"}</b>{course.lessons.map((lesson) => <span key={lesson.title}>{lesson.title}</span>)}</div>
          <div>{!academy && <div className="brand-thumb-media">▶</div>}<strong>{academy ? "Step-by-step product listing" : course.title}</strong><span>{academy ? "Before starting  ·  Listing workflow  ·  Quality assurance" : "Lesson player  ·  Workbook  ·  Progress"}</span></div>
        </div>
      </div>
    );
  }
  return (
    <div
      className={`course-thumbnail course-theme-${projectId}`}
      aria-hidden="true"
    >
      <div className="thumb-top">
        <span>{course.brand}</span>
        <BookIcon />
      </div>
      <div className="thumb-body">
        <div className="thumb-sidebar">
          <span className="thumb-caption">COURSE CONTENT</span>
          {course.lessons.map((lesson, index) => (
            <div
              key={lesson.title}
              className={index === 0 ? "is-selected" : ""}
            >
              <span>0{index + 1}</span>
              {lesson.title}
            </div>
          ))}
          <span className="thumb-progress">
            <i />
            YOUR LEARNING JOURNEY
          </span>
        </div>
        <div className="thumb-lesson">
          <span className="thumb-caption">{course.lessons[0].label}</span>
          <strong>{course.lessons[0].heading}</strong>
          <div className="thumb-callout">
            <BookIcon />
            <span>
              {course.lessons[0].callout?.label || "Your first step"}
              <b>
                {course.lessons[0].callout?.text || course.lessons[0].intro}
              </b>
            </span>
          </div>
          <span className="thumb-continue">
            Continue lesson <Arrow />
          </span>
        </div>
      </div>
    </div>
  );
}

export function CoursePreview({ projectId }: { projectId: string }) {
  const course = courseSnippets[projectId];
  const [selected, setSelected] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [showAnswer, setShowAnswer] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const lesson = course.lessons[selected];
  const academy = projectId === "barakaz";
  const shazmeen = projectId === "shazmeen";
  const lab = projectId === "sstc";
  const branded = academy || shazmeen || lab;
  const total = course.lessons.length;
  const progress = Math.round((completed.length / total) * 100);

  function selectLesson(index: number) {
    setSelected(index);
    setShowAnswer(false);
    // Allow the updated lesson to render before moving keyboard focus into it.
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ behavior: "auto", block: "nearest" });
    });
  }
  function toggleComplete() {
    setCompleted((previous) =>
      previous.includes(selected)
        ? previous.filter((index) => index !== selected)
        : [...previous, selected],
    );
  }
  return (
    <div className={`course-preview course-theme-${projectId}`}>
      <div className="course-preview-caption">
        <span className="label">{course.label}</span>
        <span>EXPLORE THE LESSONS ↓</span>
      </div>
      <div className={`course-player${branded ? " branded-course" : ""}`}>
        {branded && <div className="course-platform-bar"><BookIcon /><strong>{academy ? "Barakaz Vendor Academy" : lab ? "SSTC Digital Skills Lab" : "Shazmeen Bank"}</strong><span>{academy ? "Vendor resources" : lab ? "Smartphone studio" : "My Courses / Learning dashboard"}</span></div>}
        <div className="course-player-header">
          <div>
            <p>{academy ? "Vendor Academy / Product management" : shazmeen ? "My Courses / Sample module" : course.brand}</p>
            <h3>{course.title}</h3>
          </div>
          <div className="course-progress">
            <span role="status" aria-live="polite">
              {completed.length} of {total} preview lessons complete
            </span>
            <progress
              aria-label="Preview lesson progress"
              value={progress}
              max="100"
            />
          </div>
        </div>
        <div className="course-player-body">
          <nav className="course-sidebar" aria-label="Preview course lessons">
            <p className="label">{academy ? "VENDOR GUIDES" : "COURSE CONTENT"}</p>
            <p className="course-module">{course.module}</p>
            <ol>
              {course.lessons.map((item, index) => (
                <li key={item.title}>
                  <button
                    aria-current={selected === index ? "step" : undefined}
                    onClick={() => selectLesson(index)}
                  >
                    <span
                      className={`course-lesson-number ${completed.includes(index) ? "is-complete" : ""}`}
                    >
                      {completed.includes(index) ? "✓" : `0${index + 1}`}
                    </span>
                    <span>
                      {item.title}
                      {completed.includes(index) && (
                        <span className="sr-only"> (complete)</span>
                      )}
                    </span>
                    <Arrow />
                  </button>
                </li>
              ))}
            </ol>
            <p className="course-session-note">
              Try the preview at your pace.
              <br />
              Progress lasts for this visit.
            </p>
          </nav>
          <div className="course-lesson">
            <div className="course-lesson-heading">
              <span className="label">
                {lesson.label} / {String(selected + 1).padStart(2, "0")}
              </span>
              <BookIcon />
            </div>
            <h4 ref={heading} tabIndex={-1}>
              {lesson.heading}
            </h4>
            <p className="course-intro">{lesson.intro}</p>
            {(branded || projectId === "sstc") && (
              <div className={`lesson-map lesson-map-${projectId}`} aria-label="Lesson format">
                {academy ? "READ THE GUIDE · FOLLOW THE WALKTHROUGH · CHECK YOUR WORK" : shazmeen ? "WATCH THE LESSON · READ THE NOTES · USE THE WORKBOOK" : "WATCH THE DEMO · CREATE ON YOUR PHONE · REVIEW YOUR WORK"}
              </div>
            )}
            {(shazmeen || projectId === "sstc" || (academy && selected === 1)) && (
              <figure className={`lesson-poster lesson-poster-${projectId}`}>
                <div className="lesson-poster-art">
                  <span className="lesson-poster-icon" aria-hidden="true">▷</span>
                  <div><span className="label">VIDEO THUMBNAIL · NOT PLAYABLE</span><strong>{academy ? "Product listing walkthrough" : lesson.title}</strong></div>
                </div>
                <figcaption>{shazmeen ? "Private course video. The poster shows where media appears in the learner player." : academy ? "Walkthrough placement shown for the public guide adaptation." : "Illustrative video placement for this module in development."}</figcaption>
              </figure>
            )}
            {lesson.steps && (
              <ol className="course-steps">
                {lesson.steps.map((step, index) => (
                  <li key={step}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            )}
            {lesson.task && (
              <div className="course-task">
                <span className="label">YOUR TURN</span>
                <p>{lesson.task}</p>
                <button
                  className="course-answer-toggle"
                  aria-expanded={showAnswer}
                  aria-controls={`answer-${projectId}`}
                  onClick={() => setShowAnswer((previous) => !previous)}
                >
                  {showAnswer
                    ? "Hide example response"
                    : "Compare with an example"}
                  <span aria-hidden="true">{showAnswer ? "−" : "+"}</span>
                </button>
                <div
                  id={`answer-${projectId}`}
                  hidden={!showAnswer}
                  className="course-answer"
                >
                  {lesson.answer}
                </div>
              </div>
            )}
            {lesson.callout && (
              <aside className="course-callout">
                <BookIcon />
                <div>
                  <span className="label">{lesson.callout.label}</span>
                  <p>{lesson.callout.text}</p>
                </div>
              </aside>
            )}
            {lesson.simulation && <SoftwarePractice />}
            {shazmeen && <div className="shazmeen-resources"><strong>Lesson downloads</strong><p className="workbook-preview"><BookIcon /> <span>Lesson workbook</span><small>Private · not available in this preview</small></p></div>}
            {academy && <p className="academy-evidence"><a href="https://barakaz-docs.vercel.app/vendors/product-listing-tutorial" target="_blank" rel="noreferrer">Read the original Vendor Academy guide <span aria-hidden="true">↗</span></a></p>}
            <div className="course-lesson-footer">
              <button
                className="course-complete"
                aria-pressed={completed.includes(selected)}
                onClick={toggleComplete}
              >
                <span aria-hidden="true">
                  {completed.includes(selected) ? "✓" : "○"}
                </span>
                {completed.includes(selected)
                  ? "Lesson complete"
                  : "Mark lesson complete"}
              </button>
              {selected < total - 1 ? (
                <button
                  className="course-next"
                  onClick={() => selectLesson(selected + 1)}
                >
                  Next lesson <Arrow />
                </button>
              ) : (
                <button className="course-next" onClick={() => selectLesson(0)}>
                  Back to first lesson <Arrow />
                </button>
              )}
            </div>
          </div>
          {academy && <aside className="academy-outline" aria-label="Guide overview"><strong>IN THIS GUIDE</strong>{course.lessons.map((item, index) => <button key={item.title} type="button" aria-pressed={index === selected} onClick={() => selectLesson(index)}>{item.title}</button>)}</aside>}
        </div>
      </div>
      <p className="course-preview-note">{course.note}</p>
    </div>
  );
}
