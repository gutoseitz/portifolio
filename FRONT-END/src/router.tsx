import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";

// Uma página só: os endereços escolhem a seção ou o projeto aberto.
export const router = createBrowserRouter(
  [
    {
      path: "/*",
      element: <Home />,
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
