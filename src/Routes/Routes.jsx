import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Products from "../pages/Products";
import MainLayout from "../Layout/MainLayout";
import ErrorPage from "../pages/ErrorPage";
import WishList from "../pages/WishList";
import ProductDetail from "../pages/ProductDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement: <ErrorPage/>,
    hydrateFallbackElement: <p>Loading...</p>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/products",
        element: <Products/>,
      },
      {
        path: "/wishlist",
        element: <WishList/>,
      },
      {
        path: "/product/:id",
        element: <ProductDetail/>
      }
    ],
  },
//   {
//     path: '*',
//     element: ErrorPage
//   }
]);

export default router;
