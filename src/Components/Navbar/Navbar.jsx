import React, { useEffect, useRef } from 'react'
import "./Navbar.css"
import logo from "../../assets/logo.png"
import search from "../../assets/search_icon.svg"
import bell_icon from "../../assets/bell_icon.svg"
import profile_img from "../../assets/profile_img.png"
import caret from "../../assets/caret_icon.svg"
import { logout } from '../../firebase'
const Navbar = () => {

  const navRef=useRef();

  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      if(window.scrollY>=80){
        navRef.current.classList.add("nav-dark")
      }
      else{
        navRef.current.classList.remove("nav-dark")
      }
    })
  },[])

  return (
    <div className='navbar' ref={navRef}>
        <div className="navbar-left" > 
            <img src={logo} alt='netflix-logo' className='netflix-logo'/>
            <ul>
                <li>Home</li>
                <li>TV Shows</li>
                <li>New & Popular</li>
                <li>My List</li>
                <li>Browse by Languages</li>
            </ul>
        </div>
        <div className="navbar-right">
            <img src={search} alt="search-icon" className='icom'/>
            <p>Children</p>
              <img src={bell_icon} alt="bell-icon" className='icon' />
            <div className='navbar-profile'>
                <img src={profile_img } alt="Profile-image" className='profile'/>
                  <img src={caret} alt="dropdown-icon" />
                  <div className="dropdown">
                    <p onClick={()=>logout()}>Logout</p>
                  </div>
            </div>
        </div>

    </div>
  )
}

export default Navbar