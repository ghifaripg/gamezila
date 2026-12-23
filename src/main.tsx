import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "@fontsource-variable/fredoka/index.css";
import "@fontsource/noto-naskh-arabic/arabic-700.css";
import "./styles.css";
import App from "./App";
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
