import { useState, useEffect } from "react"

const Profile = (props) => {
  console.log(props)

  const [btn, setButton] = useState(0)
   const {name , address, email} = props;
  return (
    <div style={{
      "border": "2px solid black",
      "margin": "5px",
      "paddingLeft": "6px"
    }}>
      <h1>Profile functional component</h1>
      <h1>Name - {name}</h1>
      <h2>
        Address: {address}
      </h2>
      <h1>{email}</h1>
      <button onClick={() => {
        setButton(btn + 1)
      }}>increament</button>

      <p>increament - {btn}</p>

    </div>);

}

export { Profile }