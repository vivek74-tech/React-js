import { Outlet } from "react-router-dom"
import { Navbar } from "./components/Navbar"
import {ProductCard} from "./components/ProductCard"

const App = () => {
  return (<div>

    <Navbar />
    <Outlet/>
    
  </div>

  )
}

export { App }
// Navbar
// Logo
// Menu Items