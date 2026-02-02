import './Nav.css';
import { Link } from 'react-router-dom';
import { useState,useEffect } from 'react';
function Nav()
{
    const [role,setRole]=useState(localStorage.getItem("role"));
    useEffect(() => {
        const interval = setInterval(() => {
          setRole(localStorage.getItem("role"));
        }, 200);
        return () => clearInterval(interval);
    }, [])
    return(
        <>
         {role === "admin" && (
          <>
           {/*Navigation Section*/}   
   <nav class="navbar navbar-expand-lg bg-light shadow-lg">
            <div class="container">
                <a class="navbar-brand">
                    <span>
                      AdminHome
                     </span>
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item">
                            <a class="nav-link click-scroll"><Link to="/admin">AdminHome</Link></a>
                        </li>
                       <li class="nav-item">
                            <a class="nav-link click-scroll"><Link to="/manageuser">ManageUser</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link click-scroll"><Link to="/addblogs">Add Blogs</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link click-scroll"><Link to="/manageblogs">ManageBlog</Link></a>
                        </li>
                        <li class="nav-item dropdown">
                            <a class="nav-link click-scroll dropdown-toggle"  id="navbarLightDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">Profile Settings</a>
                            <ul class="dropdown-menu dropdown-menu-light" aria-labelledby="navbarLightDropdownMenuLink">
                                <li><a class="dropdown-item"><Link to="/epadmin">Edit Profile</Link></a></li>
                                <li><a class="dropdown-item"><Link to="/cpadmin">Change Password</Link></a></li>
                            </ul>
                        </li>
                       {/* <li class="nav-item dropdown">
                            <a class="nav-link click-scroll dropdown-toggle"  id="navbarLightDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">Blogs</a>
                            <ul class="dropdown-menu dropdown-menu-light" aria-labelledby="navbarLightDropdownMenuLink">
                                <li><a class="dropdown-item"><Link to="/addblogs">Add Blogs</Link></a></li>
                                <li><a class="dropdown-item"><Link to="/editblogs">Edit Blogs</Link></a></li>
                            </ul>
                   </li>
                
                       <li class="nav-item ms-3">
                            <a class="nav-link custom-btn custom-border-btn btn" ><Link to="/register">Register</Link></a>
                        </li>*/}
                        <li class="nav-item ms-3">
                            <a class="nav-link custom-btn custom-border-btn btn" ><Link to ="/logout">Logout</Link></a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
           {/*Navigation Section*/}   
 
     
          </>
      )}

      {role === "user" && (
     
     <>
     {/*Navigation Section*/}   
<nav class="navbar navbar-expand-lg bg-light shadow-lg">
      <div class="container">
          <a class="navbar-brand">
              <span>
                userHome
               </span>
          </a>

          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
          </button>

          <div class="collapse navbar-collapse" id="navbarNav">
              <ul class="navbar-nav ms-auto">
                  <li class="nav-item">
                      <a class="nav-link click-scroll"><Link to="/user">UserHome</Link></a>
                  </li>
                  <li class="nav-item dropdown">
                            <a class="nav-link click-scroll dropdown-toggle"  id="navbarLightDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">Profile Settings</a>
                            <ul class="dropdown-menu dropdown-menu-light" aria-labelledby="navbarLightDropdownMenuLink">
                                <li><a class="dropdown-item"><Link to="/epuser">Edit Profile</Link></a></li>
                                <li><a class="dropdown-item"><Link to="/cpuser">Change Password</Link></a></li>
                            </ul>
                   </li>
                 
                  {/*<li class="nav-item">
                      <a class="nav-link click-scroll"><Link to="/about">About</Link></a>
                  </li>
                  <li class="nav-item">
                      <a class="nav-link click-scroll"><Link to="/contact">Contact</Link></a>
                   </li>
                  <li class="nav-item dropdown">
                      <a class="nav-link click-scroll dropdown-toggle"  id="navbarLightDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">Pages</a>
                      <ul class="dropdown-menu dropdown-menu-light" aria-labelledby="navbarLightDropdownMenuLink">
                          <li><a class="dropdown-item">Blogs</a></li>
                          <li><a class="dropdown-item">Portfolio</a></li>
                      </ul>
                  </li>*/}
                  {/*<li class="nav-item ms-3">
                      <a class="nav-link custom-btn custom-border-btn btn" ><Link to="/register">Register</Link></a>
                  </li>*/}
                  <li class="nav-item ms-3">
                      <a class="nav-link custom-btn custom-border-btn btn" ><Link to ="/logout">Logout</Link></a>
                  </li>
              </ul>
          </div>
      </div>
  </nav>
     {/*Navigation Section*/}   


    </>
      )}

      {!role && (
      <>

   {/*Navigation Section*/}   
   <nav class="navbar navbar-expand-lg bg-light shadow-lg">
            <div class="container">
                <a class="navbar-brand">
                    <img src="./assets/images/logo.png" class="logo img-fluid" alt="Kind Heart Charity"/>
                    <span>
                      Bloogers
                     </span>
                </a>

                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item">
                            <a class="nav-link click-scroll"><Link to="/">Home</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link click-scroll"><Link to="/about">About</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link click-scroll"><Link to="/contact">Contact</Link></a>
                         </li>
                        {/*<li class="nav-item dropdown">
                            <a class="nav-link click-scroll dropdown-toggle"  id="navbarLightDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">Pages</a>
                            <ul class="dropdown-menu dropdown-menu-light" aria-labelledby="navbarLightDropdownMenuLink">
                                <li><a class="dropdown-item">Blogs</a></li>
                                <li><a class="dropdown-item">Portfolio</a></li>
                            </ul>
                        </li>*/}
                        <li class="nav-item ms-3">
                            <a class="nav-link custom-btn custom-border-btn btn" ><Link to="/register">Register</Link></a>
                        </li>
                        <li class="nav-item ms-3">
                            <a class="nav-link custom-btn custom-border-btn btn" ><Link to ="/login">Login</Link></a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
           {/*Navigation Section*/}   
 
     
      </>
      )}
        </>
    )
}

export default Nav; 