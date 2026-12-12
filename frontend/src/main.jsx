import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Admin from "./Admin.jsx";

// Visit /#admin for the admin portal; everything else is the public site
function Root() {
  const [admin, setAdmin] = useState(location.hash === "#admin");
  useEffect(() => {
    const on = () => setAdmin(location.hash === "#admin");
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  return admin ? <Admin /> : <App />;
}

createRoot(document.getElementById("root")).render(<StrictMode><Root /></StrictMode>);
