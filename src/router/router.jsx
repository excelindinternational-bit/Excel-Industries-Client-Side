import React from "react";
import Home from "../pages/Home";
import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Login from "../pages/adminPage/Login.jsx";
import AdminPageLayout from "../layout/AdminPageLayout.jsx";
import DashBoard from "../pages/adminPage/DashBoard.jsx";
import ProductDetails from "../pages/ProductDetails.jsx";
import Cart from "../pages/Cart.jsx";
import CategoryPage from "../pages/CategoryPage.jsx";
import About from "../pages/About.jsx";
import Contact from "../pages/Contact.jsx";
import NotFound from "../pages/NotFound.jsx";

let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/product/:productId",
        element: <ProductDetails />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/:category",
        element: <CategoryPage />,
      },
      {
        path: "/:category/:subcategory",
        element: <CategoryPage />,
      },
      {
        path: "/about-us",
        element: <About />,
      },
      {
        path:"/contact-us",
        element:<Contact/>
      },
      {
        path: "*",
        element: <NotFound />,
      }
    ],
  },
  {
    path: "/admin/login",
    element: <Login />,
  },
  {
    path: "/admin",
    element: <AdminPageLayout />,
    children: [
      {
        path: "dashboard",
        element: <DashBoard />,
      },
    ],
  },
]);

export default router;
