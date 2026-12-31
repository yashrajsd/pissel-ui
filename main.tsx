import { hydrateRoot, createRoot } from "react-dom/client";
import App from "./App";
import "@fontsource-variable/inter";
import "./style.css";
import "./features.css";
const root = document.getElementById("root")!;
if (root.hasChildNodes()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
