import { lazy, Suspense } from "react";
import App from "./App";

const TemporaryHeroDesign = lazy(() => import("./hero-design/TemporaryHeroDesign"));
const TalkToUs = lazy(() => import("./pages/TalkToUs"));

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
