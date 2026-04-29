import { createBrowserRouter, Navigate } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Lesson } from "./pages/Lesson";
import { Consulting } from "./pages/Consulting";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/ru" replace />,
  },
  {
    path: "/:lang",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "lessons/:slug",
        element: <Lesson />,
      },
      {
        path: "consulting",
        element: <Consulting />,
      },
    ],
  },
]);
