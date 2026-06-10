import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
} from "react-router-dom";
import "./App.css";
// import Navbar from './components/Navbar'
import "./index.css";
// import Header from './components/Header/Header'
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import { useState } from "react";
import LoginPopup from "./components/LoginPopup/LoginPopup";
import Navbar from "./components/Navbar";
import Verify from "./pages/Verify/Verify";
import MyOrders from "./pages/MyOrders/MyOrders";
// import Header from './components/Header/Header'
// import ExploreMenu from './components/ExploreMenu/ExploreMenu'

function AppLayout() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <div className="app">
        <Navbar setShowLogin={setShowLogin} />
      </div>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
      <Outlet />
    </>
  );
}

function App() {
  const router = createBrowserRouter([
    {
      element: <AppLayout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/cart",
          element: <Cart />,
        },
        {
          path: "/placeorder",
          element: <PlaceOrder />,
        },
        {
          path: "/verify",
          element: <Verify />,
        },
        {
          path: "/myorders",
          element: <MyOrders />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
