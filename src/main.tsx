import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { createStore } from "./store";
import "./styles.css";

const store = createStore(localStorage);
window.addEventListener("storage", store.refresh); // a change made in another tab

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App store={store} />
  </StrictMode>,
);
