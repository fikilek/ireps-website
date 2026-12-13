import { lazy, Suspense } from "react";
import App from "./App";

const TemporaryHeroDesign = lazy(() => import("./hero-design/TemporaryHeroDesign"));
// The hosted marketing review can show the in-production lounge while the
// regular release continues to serve the approved interim contact page.
const TalkToUs = import.meta.env.MODE === "lounge-review"
  ? lazy(() => import("./pages/lounge/TalkToUsLounge"))
  : lazy(() => import("./pages/TalkToUs"));

export default function WebsiteRoutes() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/talk-to-us") {
    return <Suspense fallback={null}><TalkToUs /></Suspense>;
  }
  if (path === "/hero-design") {
    return <Suspense fallback={null}><TemporaryHeroDesign /></Suspense>;
  }
  return <App />;
}
