import {useState , useEffect} from "react";
const Navbar = () => {
const [btn,setBtn] = useState("Light")

// [] empty array dependecy ->only once called when navbar render

// 2nd case -> jab jab navbar render hoga tab tab apna useEffect called hoga

// [button]  jab jab button name change hoga tab use effect call hoga
useEffect(()=>{
  console.log("useEffect called")
},[])

console.log("Navbar render")
  return (
    <div className="navbar">
      <h1>LOGO</h1>
      <ul className="menu-items">
        <li  ><a href="/men">Men</a></li>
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