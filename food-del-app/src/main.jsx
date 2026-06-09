import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import StoreContextProvider from "./components/context/StoreContext.jsx";
// import Home from "./pages/Home/Home.jsx";
// import Cart from "./pages/Cart/Cart.jsx";
// import PlaceOrder from "./pages/PlaceOrder/PlaceOrder.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StoreContextProvider>
      <App />
    </StoreContextProvider>
  </StrictMode>,
);
