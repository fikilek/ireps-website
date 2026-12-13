import { initializeApp } from "firebase/app";
import { getToken, initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";

let appCheck;

export async function getDevAppCheckHeader(submitUrl) {
  if (["localhost", "127.0.0.1"].includes(submitUrl.hostname)) return {};
  const config = {
    apiKey: import.meta.env.VITE_TALK_TO_US_DEV_FIREBASE_API_KEY,
    appId: import.meta.env.VITE_TALK_TO_US_DEV_FIREBASE_APP_ID,
    projectId: "ireps2",
  };
  const siteKey = import.meta.env.VITE_TALK_TO_US_DEV_RECAPTCHA_SITE_KEY;
  if (!config.apiKey || !config.appId || !siteKey) throw new Error("DEV preview verification is not configured.");
  appCheck ??= initializeAppCheck(initializeApp(config, "talk-to-us-dev"), {
    provider: new ReCaptchaEnterpriseProvider(siteKey),
  });
  const { token } = await getToken(appCheck);
  return { "X-Firebase-AppCheck": token };
}
