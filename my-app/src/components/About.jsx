import React from "react"
import { Profile } from "./Profile"
import ProfileClass from "./ProfileClass"
// export default function About() {

//     // useEffect(()=>{

//     // },[])
//   return (

// <div>
// <h1>About Page</h1>

//  <Profile name="Vivek Patel" address ="Gujarat" email ="patel@gmail.com"/>
//  <ProfileClass name="Vivek Patel" address ="Gujarat" email ="patel@gmail.com"/>
// </div>

//   )
// }

class About extends React.Component{
  constructor() {
    super()

    console.log("Parent crt is called")
  }

  componentDidMount() {
      console.log("Parent compdidmou is called")
  }

  render() {
    console.log("Parent render is called")
    return (
      <div>
        <h1>About Page</h1>

        {/* <Profile name="Vivek Patel" address="Gujarat" email="patel@gmail.com" /> */}
        <ProfileClass name="Vivek Patel" address="Gujarat" email="patel@gmail.com" />
         <ProfileClass name="Vivek Patel" address="Gujarat" email="patel@gmail.com" />
      </div>
    )
  }

}

export default About;
