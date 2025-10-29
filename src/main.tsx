import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { WithQuery } from "./api/query";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <WithQuery>
      <App />
    </WithQuery>
  </React.StrictMode>
);
