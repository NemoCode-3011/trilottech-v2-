import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./App";
import "@fontsource-variable/manrope";
import "@fontsource-variable/familjen-grotesk";
import "./index.css";

export const createRoot = ViteReactSSG({ routes });