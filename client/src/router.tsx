import { createBrowserRouter } from "react-router";
import "./global.css";

import App from "./App";
import Home from "./pages/Home/Home";
import Contact from "./pages/Contact/Contact";
import Services from "./pages/Services/Services";
import About from "./pages/About/About";
import Project from "./pages/Project/Project";
import PrivacyPolicy from "./pages/PrivacyPolicy/PrivacyPolicy";
import NotFound from "./pages/NotFound/Notfound";
import LegalNotices from "./pages/LegalNotices/LegalNotices";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/services",
        element: <Services />,
      },
      {
        path: "/project",
        element: <Project />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/politique-confidentialite",
        element: <PrivacyPolicy />,
      },
      {
        path: "/mentions-legales",
        element: <LegalNotices />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
