import React from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Generator from "./pages/main/Generator";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import { ToastContainer } from "react-toastify";

const LayoutWithoutNavbarAndFooter = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      <main className="flex-grow flex items-center justify-center">
        <Outlet />
      </main>
    </div>
  );
};

const LayoutWithNavbarAndFooter = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 font-sans">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

const router = createBrowserRouter([
  {
    element: <LayoutWithNavbarAndFooter />,
    children: [
      {
        path: "/",
        element: <Generator />,
      },
    ],
  },
  {
    element: <LayoutWithoutNavbarAndFooter />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
]);

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer position="top-right" autoClose={2000} theme="dark" />
    </>
  );
};

export default App;
