import { NavLink } from "react-router-dom";

import "../styles/navbar.css"

function Navbar()
{
  return(
  
<section className="navbar">

<h2>The Training Institute</h2>

 <nav>

<NavLink to="/" className={({isActive}) => isActive ? "active" : ""} >Home</NavLink>
<NavLink to="/about" className={({isActive}) => isActive ? "active" : ""}>About</NavLink>
<NavLink to="/courses" className={({isActive}) => isActive ? "active" : ""} >Courses</NavLink>
<NavLink to="/instructors" className={({isActive}) => isActive ? "active" : ""} >Instructors</NavLink>
<NavLink to="/contact" className={({isActive}) => isActive ? "active" : ""} >Contact</NavLink> 

 </nav>

 </section>

  )
}

export default Navbar


