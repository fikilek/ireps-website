import { initializeApp } from "firebase/app";
import { getToken, initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";
import { talkToUsAppCheck } from "../../talkToUsTarget";

let appCheck;

export async function getDevAppCheckHeader(submitUrl) {
  if (["localhost", "127.0.0.1"].includes(submitUrl.hostname)) return {};
  const { siteKey, ...config } = talkToUsAppCheck;
  if (!config.apiKey || !config.appId || !siteKey) throw new Error("Talk to Us verification is unavailable.");
  appCheck ??= initializeAppCheck(initializeApp(config, "talk-to-us"), {
    provider: new ReCaptchaEnterpriseProvider(siteKey),
  });
  const { token } = await getToken(appCheck);
  return { "X-Firebase-AppCheck": token };
}
