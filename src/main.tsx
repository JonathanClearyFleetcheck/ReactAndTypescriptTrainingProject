import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app.tsx";
import "./app.css";

const domNode = document.getElementById("root");
if (!domNode) {
  throw new Error('No element found with id "root"');
}

createRoot(domNode).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
