import {useState} from "react";
const Navbar = () => {
const [btn,setBtn] = useState("Light")
  return (
    <div className="navbar">
      <h1>LOGO</h1>
      <ul className="menu-items">
        <li>Men</li>
        <li>Women</li>
        <li>Kids</li>
        <li>Cart</li>
        <button onClick={()=>{
          btn=="Light"? setBtn("Dark"):setBtn("Light")
        }}>{btn}</button>

      </ul>
    </div>
  )
}

export {Navbar};