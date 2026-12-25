
import ReactDOM from "react-dom/client";

import App from "./App";

import { watchForUpdates } from "./utils/appUpdate";

import "./styles/global.css";

watchForUpdates();

ReactDOM.createRoot(document.getElementById("root")).render(
  <App />
);
