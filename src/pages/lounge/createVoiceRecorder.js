export function createVoiceRecorder(realm, onChange, onError) {
  let recorder;
  let stream;
  let timer;
  let clip;
  let request = 0;
  let opening = false;
  let finishing = false;
  let disposed = false;

  function notify() {
    onChange({ starting: opening, recording: recorder?.state === "recording", finishing, clip });
  }

  function release() {
    if (timer !== undefined) realm.clearTimeout(timer);
    timer = undefined;
    stream?.getTracks().forEach(track => track.stop());
    stream = undefined;
  }

  async function start() {
    if (disposed || opening || recorder || clip) return;
    opening = true;
    const attempt = ++request;
    notify();
    try {
      const acquired = await realm.navigator.mediaDevices.getUserMedia({ audio: true });
      if (attempt !== request) {
        acquired.getTracks().forEach(track => track.stop());
        return;
      }
      stream = acquired;
      const mimeType = ["audio/webm;codecs=opus", "audio/mp4"]
        .find(type => realm.MediaRecorder.isTypeSupported(type));
      if (!mimeType) throw new Error("Unsupported audio format");
      const active = new realm.MediaRecorder(stream, { mimeType });
      const chunks = [];
      recorder = active;
      active.addEventListener("dataavailable", event => {
        if (event.data.size) chunks.push(event.data);
      });
      active.addEventListener("error", () => {
        if (recorder !== active) return;
        recorder = undefined;
        finishing = false;
        release();
        onError("Recording failed. You can try again.");
        notify();
      }, { once: true });
      active.addEventListener("stop", () => {
        if (recorder !== active || disposed) return;
        recorder = undefined;
        finishing = false;
        release();
        const result = new realm.Blob(chunks, { type: active.mimeType });
        if (result.size) clip = result;
        else onError("No audio was recorded. You can try again.");
        notify();
      }, { once: true });
      active.start();
      timer = realm.setTimeout(stop, 60_000);
    } catch {
      if (attempt !== request) return;
      recorder = undefined;
      release();
      onError("The microphone is unavailable. You can send the form without a voice clip.");
    } finally {
      if (attempt === request) {
        opening = false;
        notify();
      }
    }
  }

  function stop() {
    if (opening) {
      ++request;
      opening = false;
      notify();
    }
    if (recorder?.state !== "recording") return;
    finishing = true;
    recorder.stop();
    release();
    notify();
  }

  function remove() {
    clip = undefined;
    notify();
  }

  function dispose() {
    disposed = true;
    ++request;
    if (recorder?.state === "recording") recorder.stop();
    recorder = undefined;
    release();
  }

  return { start, stop, remove, dispose };
}
