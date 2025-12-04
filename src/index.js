import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import "./index.css";
import App from "./App";
import ErrorBoundary from "./common/ErrorBoundary";

// Safety: wrap MetaMask/provider methods to avoid uncaught runtime errors
// No wallet-specific handling — wallet features removed per user request.

// Suppress noisy runtime errors from other wallet extensions that try to
// redefine `window.ethereum`. These errors originate inside the extension
// and cannot be fixed from the app; suppress them to avoid the React error overlay.
window.addEventListener("error", (event) => {
  try {
    const msg = event && (event.message || "");
    const filename = event && event.filename;
    if (
      typeof msg === "string" &&
      msg.includes("Cannot redefine property: ethereum")
    ) {
      // Many wallet extensions inject scripts which can conflict with each other.
      // Only suppress the error when it comes from an extension in the filename
      if (
        typeof filename === "string" &&
        filename.startsWith("chrome-extension://")
      ) {
        console.warn("Suppressed extension runtime error:", msg, filename);
        event.preventDefault();
        return;
      }
    }
  } catch (e) {
    // ignore
  }
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </Provider>
  </React.StrictMode>
);
