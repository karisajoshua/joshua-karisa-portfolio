import { useEffect, useRef, useState } from "react";
import { Arrow } from "./components";

const questions = [
  {
    question:
      "A team struggles with a new software workflow. What do you do first?",
    answers: [
      "Record a tutorial immediately",
      "Investigate causes and learner needs",
      "Choose an authoring tool",
    ],
    correct: 1,
    explanation:
      "Needs analysis helps distinguish a learning gap from barriers such as unclear processes or missing access.",
  },
  {
    question:
      "Learners need to issue a policy certificate. Which objective is measurable?",
    answers: [
      "Understand insurance",
      "Appreciate the system",
      "Complete the certificate workflow using the required fields",
    ],
    correct: 2,
    explanation:
      "An observable task gives learners a clear target and makes their performance assessable.",
  },
  {
    question: "Which assessment best checks procedural competence?",
    answers: [
      "A realistic software practice task",
      "A satisfaction survey",
      "A video completion counter",
    ],
    correct: 0,
    explanation:
      "Authentic practice checks whether someone can perform the task they will encounter at work.",
  },
];

export function LearningLab() {
  const [started, setStarted] = useState(false);
  const [stage, setStage] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (started) heading.current?.focus({ preventScroll: true });
  }, [started, stage]);
  const complete = stage === questions.length;
  const item = questions[stage];
  function restart() {
    setStage(0);
    setChoice(null);
    setScore(0);
    heading.current?.focus({ preventScroll: true });
  }

  return (
    <div className="lab-card">
      <div className="lab-card-top">
        <span className="label">LEARNING DESIGN / IN PRACTICE</span>
        <span className="lab-indicator" aria-hidden="true" />
      </div>
      {!started ? (
        <div className="lab-welcome">
          <div className="lab-symbol" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p className="label">3 QUESTIONS · ABOUT 2 MINUTES</p>
          <h3>
            What would you
            <br />
            design first?
          </h3>
          <p>
            Step into a learning designer’s shoes.
            <br />
            Make a choice. Explore the reasoning.
          </p>
          <button
            className="button button-light"
            onClick={() => setStarted(true)}
          >
            Try the activity <Arrow />
          </button>
        </div>
      ) : (
        <div className="lab-activity">
          <div className="lab-progress">
            <label htmlFor="lab-progress">
              {complete
                ? "Activity complete"
                : `Question ${stage + 1} of ${questions.length}`}
            </label>
            <progress
              id="lab-progress"
              max={questions.length}
              value={complete ? questions.length : stage}
            />
          </div>
          <h3 ref={heading} tabIndex={-1}>
            {complete
              ? "Good learning starts with good questions."
              : item.question}
          </h3>
          {complete ? (
            <>
              <p className="lab-result">
                {score} <span>/ {questions.length} correct</span>
              </p>
              <p>
                Analyse the need. Define the performance. Design a meaningful
                way to practise.
              </p>
              <button className="button button-light" onClick={restart}>
                Try again <Arrow />
              </button>
            </>
          ) : (
            <>
              <div
                className="answer-list"
                role="group"
                aria-label="Answer choices"
                aria-describedby="answer-feedback"
              >
                {item.answers.map((answer, index) => (
                  <button
                    key={`${stage}-${index}`}
                    className={`answer ${choice === index ? "is-selected" : ""}`}
                    disabled={choice !== null}
                    aria-pressed={choice === index}
                    onClick={() => {
                      setChoice(index);
                      if (index === item.correct)
                        setScore((value) => value + 1);
                    }}
                  >
                    <span className="answer-letter">
                      {String.fromCharCode(65 + index)}
                    </span>
                    {answer}
                    <span className="answer-mark" aria-hidden="true">
                      {choice === index
                        ? index === item.correct
                          ? "✓"
                          : "×"
                        : ""}
                    </span>
                  </button>
                ))}
              </div>
              <div
                id="answer-feedback"
                className="answer-feedback"
                role="status"
                aria-live="polite"
              >
                {choice === null ? (
                  "Choose the approach you would take."
                ) : (
                  <>
                    <strong>
                      {choice === item.correct
                        ? "That’s right. "
                        : "Not quite. "}
                    </strong>
                    {choice !== item.correct && (
                      <>The best choice is “{item.answers[item.correct]}”. </>
                    )}
                    {item.explanation}
                  </>
                )}
              </div>
              {choice !== null && (
                <button
                  className="button button-light"
                  onClick={() => {
                    setStage((value) => value + 1);
                    setChoice(null);
                  }}
                >
                  {stage === questions.length - 1
                    ? "See your result"
                    : "Next question"}
                  <Arrow />
                </button>
              )}
            </>
          )}
        </div>
      )}
      <p className="lab-footnote">
        Original portfolio demonstration · Immediate feedback
      </p>
    </div>
  );
}
