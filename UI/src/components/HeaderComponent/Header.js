import './Header.css';
import {useState,useEffect} from 'react';
import Auth from '../AuthComponent/Auth';

function Header()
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
        <Auth />        
         {role === "admin" && (
          <>

          {/*Header Section*/}
       <header class="site-header">
            <div class="container">
                <div class="row">
                    
                    <div class="col-lg-8 col-12 d-flex flex-wrap">
                        <p class="d-flex me-4 mb-0">
                            <i className=""></i>
                             Hi {localStorage.getItem("name")}
                        </p>

                        <p class="d-flex mb-0">
                            <i class="bi-envelope me-2"></i>

                            <a href="mailto:info@company.com">
                              {localStorage.getItem("email")}   
                            </a>
                        </p>
                    </div>

                    <div class="col-lg-3 col-12 ms-auto d-lg-block d-none">
                        <ul class="social-icon">
                            <li class="social-icon-item">
                                <a class="social-icon-link bi-twitter"></a>
                            </li>

                            <li class="social-icon-item">
                                <a class="social-icon-link bi-facebook"></a>
                            </li>

                            <li class="social-icon-item">
                                <a class="social-icon-link bi-instagram"></a>
                            </li>

                            <li class="social-icon-item">
                                <a class="social-icon-link bi-youtube"></a>
                            </li>

                            <li class="social-icon-item">
                                <a class="social-icon-link bi-whatsapp"></a>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>
        </header>
   {/*Header Section*/}

          </>
          )}
    
          {role === "user" && (
            <>

            {/*Header Section*/}
         <header class="site-header">
              <div class="container">
                  <div class="row">
                      
                      <div class="col-lg-8 col-12 d-flex flex-wrap">
                          <p class="d-flex me-4 mb-0">
                              <i className=""></i>
                               Hi {localStorage.getItem("name")}
                          </p>
  
                          <p class="d-flex mb-0">
                              <i class="bi-envelope me-2"></i>
  
                              <a href="mailto:info@company.com">
                                {localStorage.getItem("email")}   
                              </a>
                          </p>
                      </div>
  
                      <div class="col-lg-3 col-12 ms-auto d-lg-block d-none">
                          <ul class="social-icon">
                              <li class="social-icon-item">
                                  <a class="social-icon-link bi-twitter"></a>
                              </li>
  
                              <li class="social-icon-item">
                                  <a class="social-icon-link bi-facebook"></a>
                              </li>
  
                              <li class="social-icon-item">
                                  <a class="social-icon-link bi-instagram"></a>
                              </li>
  
                              <li class="social-icon-item">
                                  <a class="social-icon-link bi-youtube"></a>
                              </li>
  
                              <li class="social-icon-item">
                                  <a class="social-icon-link bi-whatsapp"></a>
                              </li>
                          </ul>
                      </div>
  
                  </div>
              </div>
          </header>
     {/*Header Section*/}
  
            </>
         
          )}

        {!role && (
            <>

          {/*Header Section*/}
       <header class="site-header">
            <div class="container">
                <div class="row">
                    
                    <div class="col-lg-8 col-12 d-flex flex-wrap">
                        <p class="d-flex me-4 mb-0">
                            <i class="bi-geo-alt me-2"></i>
                           Abhay Prashal Indore
                        </p>

                        <p class="d-flex mb-0">
                            <i class="bi-envelope me-2"></i>

                            <a href="mailto:info@company.com">
                              blogger@gmail.com
                            </a>
                        </p>
                    </div>

                    <div class="col-lg-3 col-12 ms-auto d-lg-block d-none">
                        <ul class="social-icon">
                            <li class="social-icon-item">
                                <a class="social-icon-link bi-twitter"></a>
                            </li>

                            <li class="social-icon-item">
                                <a class="social-icon-link bi-facebook"></a>
                            </li>

                            <li class="social-icon-item">
                                <a class="social-icon-link bi-instagram"></a>
                            </li>

                            <li class="social-icon-item">
                                <a class="social-icon-link bi-youtube"></a>
                            </li>

                            <li class="social-icon-item">
                                <a class="social-icon-link bi-whatsapp"></a>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>
        </header>
   {/*Header Section*/}

            </>
        )}

        </>
    )
}

export default Header; 