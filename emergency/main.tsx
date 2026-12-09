import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../src/index.css";
import EmergencyApp from "../src/EmergencyApp";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <EmergencyApp />
  </StrictMode>,
);
