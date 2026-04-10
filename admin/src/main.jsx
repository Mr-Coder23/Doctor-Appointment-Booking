import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import './index.css';

// Import React Router
import { BrowserRouter } from "react-router-dom";

// Importing all context providers
import AdminContextProvider from "./context/adminContext";
import AppContextProvider from "./context/appContext";
import DoctorContextProvider from "./context/doctorContext";

// Render the app within the providers and BrowserRouter
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AdminContextProvider>
        <AppContextProvider>
          <DoctorContextProvider>
            <App />
          </DoctorContextProvider>
        </AppContextProvider>
      </AdminContextProvider>
    </BrowserRouter>
  </React.StrictMode>
);
