import { useEffect, useRef, useState } from "react";
import approvedForm from "../../../docs/talk-to-us/talk-to-us-form/talk-to-us-form-preview-v0.2.html?raw";

// Keep the approved, local-only form and its draft in one document. Only its
// stand-alone demo backdrop and launch buttons are unnecessary inside the film.
const embeddedForm = approvedForm.replace("</head>", `<style>
html, body { background: transparent; }
.scene, .stage { display: none; }
</style></head>`);

export default function LoungeFormPreview({ request, onClose }) {
  const shell = useRef(null);
  const frame = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const panel = frame.current.contentDocument.getElementById("panel");
    panel.addEventListener("close", onClose);
    return () => panel.removeEventListener("close", onClose);
  }, [ready, onClose]);

  useEffect(() => {
    const container = shell.current;
    if (!request) {
      if (container.open) container.close();
      return;
    }
    if (!container.open) container.showModal();
    if (!ready) return;

    const doc = frame.current.contentDocument;
    const panel = doc.getElementById("panel");
    if (!panel.open) doc.getElementById("open-primary").click();
    if (request === "voice") {
      doc.getElementById("done").hidden = true;
      doc.getElementById("entry").hidden = false;
      const record = doc.getElementById("record");
      if (record.getAttribute("aria-expanded") !== "true") record.click();
      record.scrollIntoView({ block: "center" });
      record.focus({ preventScroll: true });
    } else {
      const first = doc.getElementById("done").hidden ? "reason" : "return";
      doc.getElementById(first).focus();
    }
  }, [ready, request]);

  return (
    <dialog ref={shell} className="lounge-form-shell" aria-label="Talk to us"
      onCancel={event => { event.preventDefault(); onClose(); }}>
      <iframe ref={frame} title="Talk to Us enquiry form" srcDoc={embeddedForm}
        onLoad={() => setReady(true)} />
    </dialog>
  );
}
