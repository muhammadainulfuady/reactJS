import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../App.css";
import ContactForm from "./ContactForm.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ContactForm />
  </StrictMode>,
);
