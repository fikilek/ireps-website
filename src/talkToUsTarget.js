const projects = Object.freeze({ DEV: "ireps2", TEST: "ireps-test", LIVE: "ireps-5c3e9" });

const target = import.meta.env.VITE_TALK_TO_US_TARGET;
if (target && !Object.hasOwn(projects, target)) {
  throw new Error("Select DEV, TEST or LIVE for VITE_TALK_TO_US_TARGET.");
}

const projectId = target ? projects[target] : projects.DEV;
export const activeTalkToUsTarget = target || "DEV";
export const talkToUsEndpoint = target
  ? `https://us-central1-${projectId}.cloudfunctions.net/submitTalkToUsDev`
  : import.meta.env.MODE === "lounge-review" ? import.meta.env.VITE_TALK_TO_US_DEV_SUBMIT_URL : undefined;

export const useTalkToUsLounge = Boolean(target) || import.meta.env.MODE === "lounge-review";
export const talkToUsAppCheck = {
  projectId,
  apiKey: target ? import.meta.env.VITE_TALK_TO_US_FIREBASE_API_KEY : import.meta.env.VITE_TALK_TO_US_DEV_FIREBASE_API_KEY,
  appId: target ? import.meta.env.VITE_TALK_TO_US_FIREBASE_APP_ID : import.meta.env.VITE_TALK_TO_US_DEV_FIREBASE_APP_ID,
  siteKey: target ? import.meta.env.VITE_TALK_TO_US_RECAPTCHA_SITE_KEY : import.meta.env.VITE_TALK_TO_US_DEV_RECAPTCHA_SITE_KEY,
};
