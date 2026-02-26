import React from "react";
import "./App.css";
import Header from './components/header';
import {Footer, Details} from './components/footer';
import Child from './components/child';


class App extends React.Component {
  constructor(){
    super()
    this.state = {
      name: "Faraz Ahmed",
      email: "Faraz@gmail.com",
      value: "",
      live: "",
      abc: "",
    }
  }

  getName = () => {
    console.log(this.state.name)
  }

  setName = () => {
    this.setState({
      name: this.state.value
    })
  }
  
  handle = (e) =>{
    this.setState({
      [e.target.name]: [e.target.value]
    })
  }

  // let changeVal = 'dlkdlkmdlksmlkdf';  
  // changeVal = "skdskjsll"

  get_props = (e) => {
    console.log(e)
  }

  get_data(e){
    console.log(e)
  }

  render() {
    return(
      <div>
        <Header get={this.get_props} name={this.state.name} page='Application Page'/>

        <h2>My name is {this.state.name}</h2>
        <br />
        <br />
        <br />
        <h4>Email: {this.state.email}</h4>
        <input type="text" onChange={(e)=>{this.setState({value: e.target.value})}}
          placeholder='Enter You Name'/>
        <button onClick={this.setName}>Set Name</button>
        <button onClick={this.getName}>Get Name</button>
        <br />
        <br />
        <h1>live change without refresh => {this.state.live} </h1>
        <input type="text" onChange={(e)=>{this.setState({live: e.target.value})}}
         placeholder="Live value Change" />
        <br />
        <br />
        <input type="text" name="name" onChange={(e)=>{this.handle(e)}} placeholder='Enter your name'/>
        <input type="text" name="email" onChange={(e)=>{this.handle(e)}} placeholder='Enter your email'/>
        <Details/>
        <Footer/>
        <h2>State End</h2>
        <br />
        <br />
        <h1>Prop Start</h1>
        <br />
        <h1>Parent Component</h1>
        <br />
        <br />
        <Child get={this.get_data} name='car' price='2000000'/>
        <Child get={this.get_data} name='bike' price='80000'/>
        <Child name='watch' price='11500'/>
        <Child name='House' price='7500000'/>
      </div>
    )
  }
}

export default App;