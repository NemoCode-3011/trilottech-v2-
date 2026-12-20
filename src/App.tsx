import type { RouteRecord } from "vite-react-ssg";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import { projects } from "./data/projects";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";

// Only routes live here. Components are in their own files, so fast refresh keeps working.
export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "start-project", lazy: () => import("./pages/StartProject") },
      { path: "add-ons", lazy: () => import("./pages/AddOns") },
      // One fixed route per case study, so each page is pre-rendered at build time
      ...projects.map((project) => ({
        path: `work/${project.slug}`,
        element: <CaseStudy slug={project.slug} />,
      })),
      { path: "privacy", element: <Legal doc="privacy" /> },
      { path: "terms", element: <Legal doc="terms" /> },
      { path: "404", element: <NotFound /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];