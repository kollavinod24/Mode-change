import React, { Component } from "react";
import './index.css'

class Mode extends Component{
  state={isDark:false}
  onToggle=()=>{
    this.setState(prevState=>{
      return {isDark:!prevState.isDark}
    })
  }
  render(){

    const {isDark}=this.state
    const modeChange=isDark?"dark":"light"
    const headText=isDark?"dark":"light"


    return(
      <div className="container">
            <div className={`card ${modeChange}`}>
             <h1 className={`head ${headText}`}>This is a mode</h1>
             <p className={`head ${headText}`}>Click on a mode u want to change</p>
             <button className="change" onClick={this.onToggle}>Click</button>
            </div>
      </div>
    )
  }
}
export default Mode