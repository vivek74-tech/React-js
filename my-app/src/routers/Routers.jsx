import { createBrowserRouter } from "react-router-dom"
import { App } from "../App"
import Kids from "../components/Kids"
import Men from "../components/Men"
import Women from "../components/Women"
import About from "../components/About"
import Cart from "../components/Cart"
import Error from "../components/Error"
import { Product } from "../components/Product"
import { ProductCard } from "../components/ProductCard"
import { ProductDetails } from "../components/ProductDetails"
export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <ProductCard />,
      },
      {
        path: "/kids",
        element: <Kids />
      },
      {
        path: "/men",
        element: <Men />
      },
      {
        path: "/women",
        element: <Women />
      },
      {
        path: "/about",
        element: <About />
      }
      , {
        path: "/cart",
        element: <Cart />
      },
      {
        path: "/product/:productId",
        element: <ProductDetails />
      },
    ],
    errorElement: <Error />
  },


])


