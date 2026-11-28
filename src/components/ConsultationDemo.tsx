import { useState } from "react";
import { Activity, Check, Circle, FileText, LockKeyhole, Mic, Square } from "lucide-react";

const transcript = [
  { time: "00:04", speaker: "Doctor", text: "What would you like to discuss today?" },
  { time: "00:08", speaker: "Patient", text: "I’m here to review how things have been since my last visit." },
  { time: "00:15", speaker: "Doctor", text: "Let’s go over that together and confirm your follow-up plan." },
];

const sampleDraft = "Follow-up visit. Patient wishes to review progress since the previous appointment. Follow-up plan to be confirmed by the doctor.";
const phases = ["Consent", "Record", "Transcript", "Draft", "Approve", "Delivery"];

export default function ConsultationDemo() {
  const [consent, setConsent] = useState(false);
  const [draft, setDraft] = useState(sampleDraft);
  const [step, setStep] = useState(0);

  return (
    <section className="demo" aria-label="Interactive sample consultation">
      <div className="demo-top"><span><Activity size={17} aria-hidden="true" /> Consultation workspace</span><span className="demo-tag">Fictional sample</span></div>
      <div className="demo-body">
        <div className="demo-title"><div><p className="demo-label">Sample patient</p><h2>Alex Morgan</h2></div><span className="demo-status"><Circle size={8} fill="currentColor" aria-hidden="true" /> {["Awaiting consent", "Simulated recording", "Transcript ready", "Doctor review", "Approved", "Delivered"][step]}</span></div>
        <ol className="demo-progress" aria-label="Consultation progress">
          {phases.map((phase, index) => (
            <li key={phase} aria-current={step === index ? "step" : undefined} data-complete={step > index}>{phase}</li>
          ))}
        </ol>
        <div className="demo-content stage-enter" key={step}>
          {step < 2 && <>
            <div className={step === 1 ? "waveform is-recording" : "waveform"} aria-hidden="true">
              {Array.from({ length: 32 }, (_, i) => <i key={i} style={{ height: `${9 + Math.round(Math.abs(Math.sin(i * 1.51) * Math.cos(i * .19)) * 35)}px` }} />)}
            </div>
            {step === 0 ? <label className="consent"><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} /> Confirm consent for this sample visit</label> : <p className="sample-note">The sample is simulating a recording. Your microphone stays off.</p>}
          </>}
          {step === 2 && <ol className="transcript">
            {transcript.map(({ time, speaker, text }) => <li key={time}><time>{time}</time><div><strong>{speaker}</strong><p>{text}</p></div></li>)}
          </ol>}
          {step === 3 && <>
            <label className="draft-label" htmlFor="clinical-draft"><FileText size={16} aria-hidden="true" /> Sample AI clinical draft</label>
            <textarea id="clinical-draft" rows={4} value={draft} onChange={e => setDraft(e.target.value)} />
            <p className="sample-note">Review the draft and approve the fictional prescription placeholder. This sample contains no medication or dosage.</p>
          </>}
          {step === 4 && <div className="demo-result"><Check aria-hidden="true" /><div><strong>Sample prescription approved</strong><p>Release it to Alex’s sample patient account.</p></div></div>}
          {step === 5 && <div className="demo-result"><LockKeyhole aria-hidden="true" /><div><strong>Visible in Alex’s sample account</strong><p>The account displays the approved prescription placeholder.</p></div></div>}
        </div>
        <div className="demo-actions">
          {step < 5 && <button type="button" className="button button-primary" disabled={(step === 0 && !consent) || (step === 3 && !draft.trim())} onClick={() => setStep(step + 1)}>
            {step === 0 && <Mic size={16} aria-hidden="true" />}{step === 1 && <Square size={14} aria-hidden="true" />}
            {["Start sample recording", "End sample recording", "Open clinical draft", "Approve sample prescription", "Deliver to sample account"][step]}
          </button>}
          {step > 0 && <button type="button" className="text-link" onClick={() => {
            setConsent(false);
            setDraft(sampleDraft);
            setStep(0);
          }}>{step === 5 ? "Start over" : "Reset"}</button>}
        </div>
        <p className="sr-only" role="status">{["Awaiting consent", "Sample recording started", "Speaker-labeled transcript ready", "Clinical draft ready for review", "Sample prescription approved", "Sample prescription delivered"][step]}</p>
      </div>
    </section>
  );
}
