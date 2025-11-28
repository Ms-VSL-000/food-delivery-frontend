import React,{useState} from "react";
import './LoginPopup.css';
import { assets } from "../../assets/assets";


const LoginPopup =({setShowLogin}) =>{
    const[currentState,setCurrrentState]=useState("Sign Up")
    return(
        <div className="login-popup">
            <form className='login-popup-container'>
                <div className='login-popup-title'>
                    <h2>{currentState}</h2>
                    <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt='cross'/>
        </div>

        <div className='login-popup-inputs'>
            {currentState==="Sign Up"?<input type="text" placeholder="your name" required/> :<></>}
            <input type="email" placeholder="Email" required/>
            <input type="Password" placeholder="Password" required/>
            <button>{currentState==="Sign Up"? "Create Account":"Login"}</button>

        </div>

        <div className="login-popup-condition">
            <input type="checkbox"/>
            <p>By continuing, i agree with terms of  use & Privacy Policy</p>

        </div>
        {currentState ==="Sign Up"
        ?<p> Alredy have an account ? <span onClick={()=> setCurrrentState("Login")}>Login</span></p>
        :<p> Create a new account ? <span onClick={()=> setCurrrentState("Sign Up")}> Click me</span></p>}
        </form>
        </div>
    )
}


export default LoginPopup;