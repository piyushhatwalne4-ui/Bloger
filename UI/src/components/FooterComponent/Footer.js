import './Footer.css';
import { useState,useEffect } from 'react';
function Footer()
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
      
      <div class="site-footer-bottom">
                <div class="container">
                    <div class="row">

                        <div class="col-lg-6 col-md-7 col-12">
                            <p class="copyright-text mb-0">Copyright © 2036 <a >Bloggers</a>
                        	Design: <a target="_blank">React Batch :6pm </a></p>
                        </div>
                        
                        <div class="col-lg-6 col-md-5 col-12 d-flex justify-content-center align-items-center mx-auto">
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
                                    <a class="social-icon-link bi-linkedin"></a>
                                </li>

                                <li class="social-icon-item">
                                    <a class="social-icon-link bi-youtube"></a>
                                </li>
                            </ul>
                        </div>
                        
                    </div>
                </div>
            </div>
      </>
     
      )}

      {role === "user" && (
      <>
      
      <div class="site-footer-bottom">
                <div class="container">
                    <div class="row">

                        <div class="col-lg-6 col-md-7 col-12">
                            <p class="copyright-text mb-0">Copyright © 2036 <a >Bloggers</a>
                        	Design: <a target="_blank">React Batch :6pm </a></p>
                        </div>
                        
                        <div class="col-lg-6 col-md-5 col-12 d-flex justify-content-center align-items-center mx-auto">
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
                                    <a class="social-icon-link bi-linkedin"></a>
                                </li>

                                <li class="social-icon-item">
                                    <a class="social-icon-link bi-youtube"></a>
                                </li>
                            </ul>
                        </div>
                        
                    </div>
                </div>
            </div>
      </>
      )}

      {!role && (
        <>
        
       {/*Footer Section*/}
       <footer class="site-footer">
            <div class="container">
                <div class="row">
                    <div class="col-lg-3 col-12 mb-4">
                        <img src="./assets/images/logo.png" class="logo img-fluid" alt=""/>
                    </div>

                    <div class="col-lg-4 col-md-6 col-12 mb-4">
                        <h5 class="site-footer-title mb-3">Quick Links</h5>

                        <ul class="footer-menu">
                            <li class="footer-menu-item"><a class="footer-menu-link">Our Story</a></li>

                            <li class="footer-menu-item"><a class="footer-menu-link">Newsroom</a></li>

                            <li class="footer-menu-item"><a class="footer-menu-link">Causes</a></li>

                            <li class="footer-menu-item"><a class="footer-menu-link">Become a volunteer</a></li>

                            <li class="footer-menu-item"><a class="footer-menu-link">Partner with us</a></li>
                        </ul>
                    </div>

                    <div class="col-lg-4 col-md-6 col-12 mx-auto">
                        <h5 class="site-footer-title mb-3">Contact Infomation</h5>

                        <p class="text-white d-flex mb-2">
                            <i class="bi-telephone me-2"></i>

                            <a class="site-footer-link">
                                xxx-xxxx-xxx
                            </a>
                        </p>

                        <p class="text-white d-flex">
                            <i class="bi-envelope me-2"></i>

                            <a class="site-footer-link">
                                blogger@gmail.com
                            </a>
                        </p>

                        <p class="text-white d-flex mt-3">
                            <i class="bi-geo-alt me-2"></i>
                           Abhay Prashal Indore
                        </p>

                        <a class="custom-btn btn mt-3">Get Direction</a>
                    </div>
                </div>
            </div>
        
      <div class="site-footer-bottom">
                <div class="container">
                    <div class="row">

                        <div class="col-lg-6 col-md-7 col-12">
                            <p class="copyright-text mb-0">Copyright © 2036 <a >Bloggers</a>
                        	Design: <a target="_blank">React Batch :6pm </a></p>
                        </div>
                        
                        <div class="col-lg-6 col-md-5 col-12 d-flex justify-content-center align-items-center mx-auto">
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
                                    <a class="social-icon-link bi-linkedin"></a>
                                </li>

                                <li class="social-icon-item">
                                    <a class="social-icon-link bi-youtube"></a>
                                </li>
                            </ul>
                        </div>
                        
                    </div>
                </div>
            </div>  
            
        </footer>

        </>
      )}
    </>
   )
}

export default Footer;