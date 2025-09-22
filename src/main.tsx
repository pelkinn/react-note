import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import "./assets/App.css";
import { store } from "./store";
import { Provider } from "react-redux";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <div className="min-h-screen flex flex-col items-center py-10">
        <h1 className="text-2xl text-center mb-12">Note List</h1>
        <RouterProvider router={router} />
      </div>
    </Provider>
  </StrictMode>
);
