import { useState, useEffect } from "react";
import { Link } from "react-router-dom"


const Navbar = () => {
  const [btn, setBtn] = useState("Light")

  // [] empty array dependecy ->only once called when navbar render

  // 2nd case -> jab jab navbar render hoga tab tab apna useEffect called hoga

  // [button]  jab jab button name change hoga tab use effect call hoga
  useEffect(() => {
    // console.log("useEffect called")
  }, [])

  console.log("Navbar render")
  return (
    <div className="navbar">
      <h1>LOGO</h1>
      <ul className="menu-items">
        <li><Link to="/men">MEN</Link></li>
        <li><Link to="/women">WOMEN</Link></li>
        <li><Link to="/kids">KIDS</Link></li>
        <li><Link to="/about">ABOUT</Link></li>
        <li><Link to="/cart">CART</Link></li>
        <button onClick={() => {
          btn == "Light" ? setBtn("Dark") : setBtn("Light")
        }}>{btn}</button>

      </ul>
    </div>
  )
}

export { Navbar };