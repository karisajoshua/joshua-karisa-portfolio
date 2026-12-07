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
      <div className="course-player">
        <div className="course-player-header">
          <div>
            <p>{course.brand}</p>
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
            <p className="label">COURSE CONTENT</p>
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
        </div>
      </div>
      <p className="course-preview-note">{course.note}</p>
    </div>
  );
}
