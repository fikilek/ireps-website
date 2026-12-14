import { useEffect, useRef, useState } from "react";
import approvedForm from "../../../docs/talk-to-us/talk-to-us-form/talk-to-us-form-preview-v0.2.html?raw";
import { bindDevEnquiry } from "./bindDevEnquiry";
import { recordTalkToUsFormOpen } from "../../websiteAnalytics";
import { activeTalkToUsTarget, talkToUsEndpoint } from "../../talkToUsTarget";

// Keep the approved, local-only form and its draft in one document. Only its
// stand-alone demo backdrop and launch buttons are unnecessary inside the film.
const embeddedForm = approvedForm
  .replace(" The live site will use the same recorder as Send Voice Clip in the lounge.", "")
  .replace("</head>", `<style>
html, body { background: transparent; }
.scene, .stage { display: none; }
</style></head>`);

const devForm = embeddedForm
  .replace("connect-src 'none';", "connect-src 'none'; media-src blob:;")
  .replace("Preview confirmation", "Enquiry received")
  .replace("<p>This simulates successful enquiry storage. No message or voice clip has been sent or saved.</p>", "")
  .replace("Please check the highlighted fields. This preview has not sent anything.", "Please check the highlighted fields.")
  .replace('<p class="preview-label">FORM DESIGN v0.2 · No information is sent or saved.</p>',
    activeTalkToUsTarget === "LIVE" ? "" : `<p class="preview-label">${activeTalkToUsTarget} · Use sample information</p>`)
  .replace("</style>", "#preview-controls { display: none; } audio { width: 100%; } </style>");

export default function LoungeFormPreview({ open, onClose }) {
  const shell = useRef(null);
  const frame = useRef(null);
  const trackedOpen = useRef(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const panel = frame.current.contentDocument.getElementById("panel");
    panel.addEventListener("close", onClose);
    return () => panel.removeEventListener("close", onClose);
  }, [ready, onClose]);

  useEffect(() => {
    if (!ready || !talkToUsEndpoint) return;
    return bindDevEnquiry(frame.current.contentDocument, talkToUsEndpoint);
  }, [ready]);

  useEffect(() => {
    const container = shell.current;
    if (!open) {
      trackedOpen.current = false;
      if (container.open) container.close();
      return;
    }
    if (!container.open) container.showModal();
    if (!ready) return;

    const doc = frame.current.contentDocument;
    const panel = doc.getElementById("panel");
    if (!panel.open) doc.getElementById("open-primary").click();
    const isForm = doc.getElementById("done").hidden;
    if (panel.open && isForm && !trackedOpen.current) {
      trackedOpen.current = true;
      recordTalkToUsFormOpen();
    }
    const first = isForm ? "reason" : "return";
    doc.getElementById(first).focus();
  }, [ready, open]);

  return (
    <dialog ref={shell} className="lounge-form-shell" aria-label="Talk to us"
      onCancel={event => { event.preventDefault(); onClose(); }}>
      <iframe ref={frame} title="Talk to Us enquiry form" srcDoc={talkToUsEndpoint ? devForm : embeddedForm}
        onLoad={() => setReady(true)} />
    </dialog>
  );
}
