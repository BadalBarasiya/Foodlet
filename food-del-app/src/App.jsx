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

const AppLayout = ({ setShowLogin }) => (
  <>
    <div className="app">
      <Navbar setShowLogin={setShowLogin} />
    </div>
    <Outlet />
  </>
);

function App() {
  const [showLogin, setShowLogin] = useState(false);

  const router = createBrowserRouter([
    {
      element: <AppLayout setShowLogin={setShowLogin} />,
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

  return (
    <>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
      <RouterProvider router={router} />
    </>
  );
}

export default App;
