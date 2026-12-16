import { createVoiceRecorder } from "./createVoiceRecorder";
import { getDevAppCheckHeader } from "./devAppCheck";
import { bindReferralSourceField } from "./referralSourceField";

const FIELD_MAP = {
  reason: "reasonCode", otherDescription: "otherReason", givenName: "name",
  surname: "surname", organisation: "organisation", email: "email",
  voiceCallNumber: "voiceCallNumber", whatsAppNumber: "whatsAppNumber", message: "message",
  referralSource: "referralSource", referralSourceDetails: "referralSourceDetails",
};

export function bindDevEnquiry(doc, endpoint) {
  const realm = doc.defaultView;
  const submitUrl = new URL(endpoint, realm.parent.location.href);
  const panel = doc.getElementById("panel");
  const form = doc.getElementById("form");
  const record = doc.getElementById("record");
  const note = doc.getElementById("recorder-note");
  const send = doc.getElementById("send");
  const status = doc.getElementById("status");
  const player = doc.createElement("audio");
  const remove = doc.createElement("button");
  const attachment = doc.createElement("div");
  const listeners = new AbortController();
  let state = {};
  let clipUrl;
  let sending = false;
  let retry;

  player.controls = true;
  player.preload = "metadata";
  player.setAttribute("aria-label", "Play voice clip");
  remove.type = "button";
  remove.className = "record";
  remove.textContent = "Remove";
  attachment.hidden = true;
  attachment.append(player, remove);
  note.after(attachment);
  record.removeAttribute("aria-expanded");

  function showError(message) {
    status.textContent = message;
    status.hidden = false;
  }

  function render(next = state) {
    if (next.clip !== state.clip) {
      if (clipUrl) realm.URL.revokeObjectURL(clipUrl);
      clipUrl = next.clip && realm.URL.createObjectURL(next.clip);
      if (clipUrl) player.src = clipUrl;
      else player.removeAttribute("src");
    }
    state = next;
    attachment.hidden = !state.clip;
    note.hidden = !state.recording;
    note.textContent = state.recording ? "Recording · Stops at 60 seconds" : "";
    record.textContent = state.recording || state.starting ? "Stop" : "Record";
    record.disabled = sending || state.finishing || Boolean(state.clip);
    remove.disabled = sending;
    send.disabled = sending || state.starting || state.recording || state.finishing;
  }

  const recorder = createVoiceRecorder(realm, render, showError);
  function listen(element, event, handler) {
    element.addEventListener(event, handler, { capture: true, signal: listeners.signal });
  }
  const validateReferralSource = bindReferralSourceField(doc, form, listen);
  listen(record, "click", event => {
    event.stopImmediatePropagation();
    status.hidden = true;
    if (state.recording || state.starting) recorder.stop();
    else void recorder.start();
  });
  listen(panel, "close", () => recorder.stop());
  listen(remove, "click", () => recorder.remove());

  listen(form, "submit", async event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (send.disabled || !realm.validate() || !validateReferralSource()) return;
    const fields = {};
    for (const [name, value] of new realm.FormData(form)) {
      const key = FIELD_MAP[name];
      if (key && typeof value === "string" && value.trim()) fields[key] = value;
    }
    const text = JSON.stringify(fields);
    if (retry?.text !== text || retry.clip !== state.clip) {
      retry = { key: realm.crypto.randomUUID(), text, clip: state.clip };
    }
    const payload = new realm.FormData();
    payload.append("fields", retry.text);
    payload.append("submissionKey", retry.key);
    if (retry.clip) payload.append("voiceClip", retry.clip, "recording");
    sending = true;
    send.textContent = "Sending…";
    render();
    try {
      const response = await realm.parent.fetch(submitUrl.href, {
        method: "POST", body: payload, signal: listeners.signal,
        headers: await getDevAppCheckHeader(submitUrl),
      });
      const receipt = await response.json();
      if (!response.ok || typeof receipt.enquiryId !== "string" || !receipt.enquiryId) {
        throw new Error("Submission was not confirmed");
      }
      retry = undefined;
      form.reset();
      realm.syncOther();
      recorder.remove();
      doc.getElementById("entry").hidden = true;
      doc.getElementById("done").hidden = false;
      if (panel.open) doc.getElementById("confirmation-heading").focus();
    } catch {
      if (!listeners.signal.aborted) {
        showError("We couldn’t confirm receipt. Your draft is still here. Please try again.");
        if (panel.open) status.focus();
      }
    } finally {
      sending = false;
      send.textContent = "Send Message →";
      if (!listeners.signal.aborted) render();
    }
  });

  return () => {
    listeners.abort();
    recorder.dispose();
    if (clipUrl) realm.URL.revokeObjectURL(clipUrl);
    attachment.remove();
  };
}
