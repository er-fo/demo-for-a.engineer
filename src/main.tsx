import { createRoot } from "react-dom/client";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Missing #root mount element");
}

createRoot(container).render(
  <main>
    <h1>Phase 2 Structured Input Workspace</h1>
  </main>
);
