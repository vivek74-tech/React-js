import React from "react"

class ProfileClass extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      count:0
    }
     
    console.log("child ctr is called" )
  }

  componentDidMount() {
    console.log("child componentDidMount is called");

  }

  render() {
    console.log("child render method is called")
    return (

      <div style={{ "border": "2px solid black" }}>
        <h1>ProfileClass class based component</h1>
        <h1>Name -{this.props.name}</h1>
        <h2>
          Address: {this.props.address}
        </h2>
        <h1>Email-{this.props.email}</h1>
        <button onClick={()=>{
          
        this.setState({
          count:this.state.count+1 
        })
    }}>increament</button>

    <p>increament - {this.state.count}</p>
      </div>
    )


  }



}

export default ProfileClass