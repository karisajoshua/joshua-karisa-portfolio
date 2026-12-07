import { useState } from "react";
import { curriculum } from "./curriculum";
import { Arrow } from "./components";

export function CurriculumPreview() {
  const [selected, setSelected] = useState(0);
  const lesson = curriculum[selected];
  return (
    <div className="curriculum-preview">
      <p className="label">DIGITAL SKILLS / DEVELOPMENT PREVIEW</p>
      <p className="curriculum-note">
        An illustrative learning sequence for the programme in development.
        These draft activities are not a record of delivered training.
      </p>
      <div className="curriculum-layout">
        <div
          className="curriculum-selector"
          role="group"
          aria-label="Explore draft modules"
        >
          {curriculum.map((module, index) => (
            <button
              key={module.title}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <span>0{index + 1}</span>
              {module.title}
              <Arrow />
            </button>
          ))}
        </div>
        <div className="curriculum-detail" aria-live="polite">
          <h3>{lesson.title}</h3>
          <dl>
            {[
              ["Learner outcome", lesson.outcome],
              ["Practical activity", lesson.practice],
              ["Evidence of learning", lesson.evidence],
              ["Assessment check", lesson.check],
            ].map(([label, text]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <a
        className="text-link"
        href="/downloads/Digital_Skills_Curriculum_Sample.pdf"
        download
      >
        Download the curriculum sample <Arrow direction="down" />
      </a>
    </div>
  );
}
