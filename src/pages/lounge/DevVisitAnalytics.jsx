import { useEffect, useState } from "react";
import "./DevVisitAnalytics.css";

const previewHost = "ireps-website--premises-review-5ghxhdzb.web.app";
const measurementId = import.meta.env.VITE_TALK_TO_US_DEV_GA_ID;
const enabled = import.meta.env.MODE === "lounge-review" &&
  window.location.hostname === previewHost && /^G-[A-Z0-9]+$/u.test(measurementId ?? "");
const preferenceKey = "ireps.talkToUs.devAnalytics";
const disabledKey = "ga-disable-" + measurementId;
let tagged = false;

function readPreference() {
  try {
    return sessionStorage.getItem(preferenceKey);
  } catch {
    return null;
  }
}

function tagPage() {
  window[disabledKey] = false;
  if (tagged) return;
  tagged = true;
  window.dataLayer ??= [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag("consent", "default", {
    analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", measurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: "none",
    cookie_prefix: "ireps_dev",
    page_location: "https://" + previewHost + "/talk-to-us",
    page_referrer: "",
    page_title: "Talk to Us | iREPS",
  });
  gtag("event", "page_view", { send_to: measurementId });
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
  document.head.append(script);
}

function DevAnalyticsPreference() {
  const [choice, setChoice] = useState(readPreference);
  const [open, setOpen] = useState(choice == null);
  useEffect(() => {
    if (choice === "allow") tagPage();
    else window[disabledKey] = true;
  }, [choice]);

  function choose(next) {
    if (next === "skip") window[disabledKey] = true;
    try {
      sessionStorage.setItem(preferenceKey, next);
    } catch {
      // The preference still applies while the current page is open.
    }
    setChoice(next);
    setOpen(false);
  }

  return (
    <div className="lounge-dev-analytics">
      <button type="button" aria-expanded={open} aria-controls="dev-visit-preference" onClick={() => setOpen(value => !value)}>DEV analytics</button>
      <section hidden={!open} id="dev-visit-preference" aria-label="DEV analytics preference">
        <p>Allow Google Analytics to count visits to this test page?</p>
        <div className="lounge-dev-analytics-actions">
          <button type="button" onClick={() => choose("skip")}>{choice === "allow" ? "Turn off" : "Skip"}</button>
          <button type="button" onClick={() => choose("allow")}>Allow visits</button>
        </div>
      </section>
    </div>
  );
}

export default function DevVisitAnalytics() {
  return enabled ? <DevAnalyticsPreference /> : null;
}

