import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { ThemeProvider } from "./context/ThemeContext";
import { StudyProvider } from "./context/StudyContext";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* 1. Redux Toolkit Central Store Provider (Criteria C) */}
    <Provider store={store}>
      {/* 2. Context API Theme Provider (Criteria B) */}
      <ThemeProvider>
        {/* 3. Context API StudyOS State Provider (Criteria B) */}
        <StudyProvider>
          {/* 4. React Router Navigation (Criteria A) */}
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </StudyProvider>
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);