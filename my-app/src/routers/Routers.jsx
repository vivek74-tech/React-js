import {createBrowserRouter} from "react-router-dom"
 import {App} from "../App"
 import Kids from "../components/Kids" 
 import Error from "../components/Error" 
export const appRouter = createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    errorElement:<Error/>
  },
  {
    path:"/Kids",
    element:<Kids/>
  }
])


