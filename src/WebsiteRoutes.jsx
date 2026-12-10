import { lazy, Suspense } from "react";
import App from "./App";

const TemporaryHeroDesign = lazy(() => import("./hero-design/TemporaryHeroDesign"));

export default function WebsiteRoutes() {
  if (window.location.pathname.replace(/\/+$/, "") === "/hero-design") {
    return <Suspense fallback={null}><TemporaryHeroDesign /></Suspense>;
  }
  return <App />;
}
