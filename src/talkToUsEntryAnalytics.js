const roomPath = "/talk-to-us";
const doorEntry = "#door-entry";
const analyticsId = import.meta.env.VITE_TALK_TO_US_GA_ID;
const analyticsHost = import.meta.env.VITE_TALK_TO_US_GA_HOST;

export const talkToUsDoorHref = roomPath + doorEntry;

export function recordTalkToUsEntry() {
  const url = new URL(window.location.href);
  if (url.pathname !== roomPath || url.hash !== doorEntry) return;

  // Consume the door entry before loading Analytics so refreshes do not count it again.
  url.hash = "";
  window.history.replaceState(window.history.state, "", url);
  if (url.hostname !== analyticsHost || !/^G-[A-Z0-9]+$/u.test(analyticsId ?? "")) return;

  window.dataLayer ??= [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", analyticsId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: "none",
    page_location: url.origin + roomPath,
    page_referrer: "",
    page_title: "Talk to Us | iREPS",
  });
  gtag("event", "talk_to_us_enter", { send_to: analyticsId });

  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(analyticsId);
  document.head.append(script);
}
