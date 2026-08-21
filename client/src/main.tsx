import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { initContentProtection } from "./lib/security";

createRoot(document.getElementById("root")!).render(<App />);

// Initialize lightweight content protection after render
initContentProtection();
