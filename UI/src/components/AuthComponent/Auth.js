import {useState,useEffect} from 'react';
import {useNavigate} from 'react-router-dom';

function Auth()
{
  const navigate = useNavigate();
   useEffect(()=>{
      let path = window.location.pathname;
      //console.log(path);
      if(path=="/admin" || path=="/epadmin" || path=="/cpadmin" || path=="/manageuser")
      {
           if(!localStorage.getItem('token') || localStorage.getItem('role')!="admin")
           {
                navigate("/logout");
           }  
      }
      
      else if(path=="/user" || path=="/epuser" || path=="/cpuser")
      {
             if(!localStorage.getItem('token') || localStorage.getItem('role')!="user")
             {
                  navigate("/logout");
             }  
      }
      else
      {
         if(localStorage.getItem('role')=="admin")
         {
            navigate("/admin");
         }  
         else if(localStorage.getItem('role')=='user')
         {
            navigate("/user");
         }   
         else
         {
            navigate(path);
         }
      }
            
   },[])
    return(
        <>    
        </>
    )
}

export default Auth;