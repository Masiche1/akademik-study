import { createRoot } from "react-dom/client";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(<App />);

// Remove the pre-React splash once the app has painted.
requestAnimationFrame(() => {
  document.getElementById("akademik-splash")?.remove();
});
