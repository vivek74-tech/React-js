import { createBrowserRouter } from "react-router-dom"
import { App } from "../App"
import Kids from "../components/Kids"
import Men from "../components/Men"
import Women from "../components/Women"
import Cart from "../components/Cart"
import Error from "../components/Error"
import { Product } from "../components/Product"
import { ProductCard } from "../components/ProductCard"
export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <ProductCard/>,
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
      }
      ,{
        path:"/cart",
        element:<Cart/>
      }
    ],
    errorElement: <Error />
  },
  {
    path: "/kids",
    element: <Kids />
  }
])


