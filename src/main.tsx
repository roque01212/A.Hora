import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { AhoraSalud } from "./AhoraSalud";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AhoraSalud />
  </StrictMode>,
);
