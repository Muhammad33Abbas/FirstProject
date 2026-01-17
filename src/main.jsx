import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
// import FirstTrial from "./Compontes/Usecontext/FirstTrial.jsx";
import TrialContext from "./Compontes/Usecontext/TrialContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <TrialContext>
      <App />
    </TrialContext>
  </BrowserRouter>
);
