import { useEffect, useRef, useState } from "react";
import { Arrow } from "./components";

type Mode = "watch" | "try" | "test";
type Request = { category: string; priority: string; owner: string };
const empty: Request = { category: "", priority: "", owner: "" };
const fields = [
  {
    key: "category",
    label: "Request category",
    expected: "Account access",
    options: ["Account access", "Billing", "Product information"],
    instruction: "The request is about signing in. Choose Account access.",
  },
  {
    key: "priority",
    label: "Priority",
    expected: "Normal",
    options: ["Normal", "High", "Urgent"],
    instruction: "This is a routine access request. Choose Normal.",
  },
  {
    key: "owner",
    label: "Assign to",
    expected: "Customer support",
    options: ["Customer support", "Finance", "Sales"],
    instruction: "First-line account help belongs with Customer support.",
  },
] as const;

export function SoftwarePractice() {
  const [mode, setMode] = useState<Mode>("watch");
  const [step, setStep] = useState(0);
  const [request, setRequest] = useState<Request>(empty);
  const [message, setMessage] = useState("");
  const [passed, setPassed] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const hasInteracted = useRef(false);
  useEffect(() => {
    if (hasInteracted.current) heading.current?.focus({ preventScroll: true });
  }, [mode, step, passed]);

  function changeMode(next: Mode) {
    hasInteracted.current = true;
    setMode(next);
    setStep(0);
    setRequest({ ...empty });
    setMessage("");
    setPassed(false);
  }
  function check() {
    hasInteracted.current = true;
    if (mode === "try") {
      const field = fields[step];
      if (request[field.key] !== field.expected) {
        setMessage(field.instruction);
        return;
      }
      setMessage("");
      if (step === fields.length - 1) setPassed(true);
      else setStep((value) => value + 1);
    } else {
      const missing = fields.filter(
        (field) => request[field.key] !== field.expected,
      );
      if (missing.length)
        setMessage(
          `Review ${missing.map((field) => field.label.toLowerCase()).join(", ")}. Match each choice to the request before checking again.`,
        );
      else {
        setPassed(true);
        setMessage("");
      }
    }
  }
  return (
    <div className="software-practice">
      <div className="practice-topline">
        <span className="label">ORIGINAL SOFTWARE SIMULATION</span>
        <span>Fictional practice workspace</span>
      </div>
      <div className="practice-modes" role="group" aria-label="Practice mode">
        {(
          [
            ["watch", "01 Watch"],
            ["try", "02 Try"],
            ["test", "03 Test"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            aria-pressed={mode === key}
            onClick={() => changeMode(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="practice-layout">
        <div className="practice-brief">
          <p className="eyebrow">THE TASK</p>
          <h3 ref={heading} tabIndex={-1}>
            {passed
              ? "Ready for the next request."
              : "Route an access request."}
          </h3>
          <p>
            Sam needs help signing in to an existing account. No security
            incident is reported, and the rest of the team can continue working.
          </p>
          {mode === "test" ? (
            <p className="practice-coach">
              Choose the category, priority and owner independently, then check
              your request.
            </p>
          ) : (
            !passed && (
              <div className="practice-coach">
                <span className="label">STEP {step + 1} OF 3</span>
                <p>{fields[step].instruction}</p>
              </div>
            )
          )}
          {passed && (
            <p className="practice-success">
              {mode === "try"
                ? "Guided practice complete. Try the same task independently."
                : "3 of 3 fields correct. You categorised, prioritised and assigned the request correctly."}
            </p>
          )}
        </div>
        <form
          className="practice-workspace"
          onSubmit={(event) => {
            event.preventDefault();
            check();
          }}
        >
          <div className="workspace-title">
            <span className="workspace-dot" />
            <span>SERVICE DESK / NEW REQUEST</span>
          </div>
          <p className="workspace-reference">Practice request #001</p>
          {fields.map((field, index) => (
            <div
              key={field.key}
              className={
                mode !== "test" && step === index && !passed
                  ? "practice-field is-current"
                  : "practice-field"
              }
            >
              <label htmlFor={`practice-${field.key}`}>{field.label}</label>
              <select
                id={`practice-${field.key}`}
                value={
                  mode === "watch"
                    ? index <= step
                      ? field.expected
                      : ""
                    : request[field.key]
                }
                disabled={
                  mode === "watch" ||
                  passed ||
                  (mode === "try" && index !== step)
                }
                onChange={(event) => {
                  setRequest((previous) => ({
                    ...previous,
                    [field.key]: event.target.value,
                  }));
                  setMessage("");
                }}
              >
                <option value="">Select an option</option>
                {field.options.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </div>
          ))}
          <div
            className={`practice-feedback ${passed ? "is-success" : ""}`}
            role="status"
            aria-live="polite"
          >
            {passed
              ? "Request check complete: all three routing decisions are correct."
              : message}
          </div>
          {mode === "watch" ? (
            <button
              type="button"
              className="button button-primary"
              onClick={() => {
                hasInteracted.current = true;
                step === 2 ? changeMode("try") : setStep((value) => value + 1);
              }}
            >
              {step === 2 ? "Try with guidance" : "Show next step"}
              <Arrow />
            </button>
          ) : passed ? (
            <button
              type="button"
              className="button button-primary"
              onClick={() => changeMode(mode === "try" ? "test" : "watch")}
            >
              {mode === "try" ? "Test independently" : "Start again"}
              <Arrow />
            </button>
          ) : (
            <button className="button button-primary" type="submit">
              {mode === "try"
                ? step === 2
                  ? "Finish guided practice"
                  : "Check and continue"
                : "Check request"}
              <Arrow />
            </button>
          )}
        </form>
      </div>
      <p className="practice-footnote">
        A portfolio demonstration of procedural learning. This is an original
        interface and sample task, separate from any client’s operational
        system.
      </p>
    </div>
  );
}
