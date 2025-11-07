
import {   RouterProvider, createBrowserRouter } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Schedule from "./pages/Schedule";
import Courses from "./pages/Courses";
import Books from "./pages/Books";
import Performance from "./pages/Performance";
import Announcement from "./pages/Announcement";
import Layout from "./layout/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRouter from "./ProtectedRoute";
import { Provider } from "react-redux";
import storeData from "./store/store";
import Quiz from "./pages/Quiz";

export default function App() {











  const routers = createBrowserRouter([
    {
      path: "/",
      element: <Layout   />,
      children: [
        {
          path: "/",
          element: (
              <Dashboard />
          ),
        },
        {
          path: "/schedule",
          element: (
            <ProtectedRouter>
              <Schedule />
            </ProtectedRouter>
          ),
        },
        {
          path: "/courses",
          element: (
            <ProtectedRouter>
              <Courses />
            </ProtectedRouter>
          ),
        },
        {
          path: "/books",
          element: (
            <ProtectedRouter>
              <Books />
            </ProtectedRouter>
          ),
        },
        {
          path: "/performance",
          element: (
            <ProtectedRouter>
              <Performance />
            </ProtectedRouter>
          ),
        },
        {
          path: "/announcement",
          element: (
            <ProtectedRouter>
                <Announcement />
            </ProtectedRouter>
          ),
        },
        {
          path: "/quiz",
          element: (
            <ProtectedRouter>
                <Quiz />
            </ProtectedRouter>
          ),
        },
          {
          path: "/login",
          element: (
              <Login />
          ),
        },
          {
          path: "/register",
          element: (
              <Register />
          ),
        },
        { path: "*", element: <Dashboard /> },
      ],
    },
  ]);

  return<>
  <Provider store={storeData}>
     <RouterProvider router={routers} />;
  </Provider>
  </>
}
