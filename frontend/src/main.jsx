import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import "./styles/globals.css";
import { ToastProvider } from "@/context/ToastContext";

createRoot(document.getElementById("root")).render(
<AuthProvider>
    <ToastProvider>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </ToastProvider>
</AuthProvider>

);

