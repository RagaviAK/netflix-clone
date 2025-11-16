import React, { useState } from 'react'
import './Login.css'
import logo from "../../assets/logo.png"
import {signIn,signUp} from "../../firebase.js"
import netflix_spinner from "../../assets/netflix_spinner.gif"

const Login = () => {
  const [signState, setSignState] = useState(false);
const [loading,setLoading]=useState(false);
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const user_auth=async(event)=>{
    setLoading(true);
    event.preventDefault();
    if(signState==true){
      await signIn(email,password)
    }
    else{
      await signUp(name,email,password)
    }
    setLoading(false)
  }

  return (
    loading?
      <div className="loading">
        <img src={netflix_spinner} alt="spinner"/>
      </div>:
    <div className='Login-head'>
      <div className='logo-class'>
        <img src={logo} alt="Netflix-logo" />
      </div>

      <div className='form-class'>
        <h2>{signState ? "Sign In" : "Sign Up"}</h2>

        <form>
          {!signState && <input type='text' placeholder='Enter your Name' value={name} onChange={(e)=>{setName(e.target.value)}}/>}
          <input type='email' value={email} onChange={(e)=>{setEmail(e.target.value)}} placeholder='Enter your Email' />
          <input type='password' value={password} onChange={(e)=>{setPassword(e.target.value)}} placeholder='Password' />

          <button type='submit' onClick={user_auth}>
            {signState ? "Sign In" : "Sign Up"}
          </button>

          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label>Remember Me</label>
            </div>
            <p>Need help?</p>
          </div>
        </form>

        <div className="form-switch">
          {signState ? (
            <p>
              New to Netflix?
              <span onClick={() => setSignState(false)}> Sign Up</span>
            </p>
          ) : (
            <p>
              Already have an account?
              <span onClick={() => setSignState(true)}> Sign In</span>
            </p>
          )}
        </div>
      </div>
    </div>
        
  )
}

export default Login;
