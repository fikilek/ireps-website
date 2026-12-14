const pages = {
  "/": "Website opening | iREPS",
  "/revenue-protection": "Revenue Protection movie | iREPS",
  "/hero-design": "Website hero | iREPS",
  "/talk-to-us": "Talk to Us | iREPS",
};

const roomPath = "/talk-to-us";
const doorEntry = "#door-entry";
const analyticsId = import.meta.env.VITE_TALK_TO_US_GA_ID;
const analyticsHost = import.meta.env.VITE_TALK_TO_US_GA_HOST;
let page;
let initialized = false;

export const talkToUsDoorHref = roomPath + doorEntry;

function gtag() {
  window.dataLayer.push(arguments);
}

function record(name) {
  if (!page || window.location.hostname !== analyticsHost || !/^G-[A-Z0-9]+$/u.test(analyticsId ?? "")) return;
  const context = { page_location: window.location.origin + page, page_title: pages[page], page_referrer: "" };
  if (!initialized) {
    initialized = true;
    window.dataLayer ??= [];
    gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    gtag("js", new Date());
    gtag("config", analyticsId, {
      ...context,
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: "none",
    });
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(analyticsId);
    document.head.append(script);
  }
  gtag("event", name, { ...context, send_to: analyticsId });
}

export function recordWebsitePage(path) {
  if (page === path) return;
  page = path;
  record("page_view");
}

export function recordTalkToUsPage() {
  const url = new URL(window.location.href);
  const enteredThroughDoor = url.pathname === roomPath && url.hash === doorEntry;
  if (enteredThroughDoor) {
    url.hash = "";
    window.history.replaceState(window.history.state, "", url);
  }

  recordWebsitePage(roomPath);
  if (enteredThroughDoor) record("talk_to_us_enter");
}

export function recordTalkToUsFormOpen() {
  record("talk_to_us_form_open");
}

export function recordTalkToUsFormSubmit() {
  record("talk_to_us_form_submit");
}
