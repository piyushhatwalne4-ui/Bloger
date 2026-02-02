import './Login.css';
import { useState } from 'react';
import axios from 'axios';
import {apiuser} from '../../ApiUrl'
import { useNavigate } from 'react-router-dom';
function Login()
{
    const [email,setEmail]=useState();
    const [password,setPassword]=useState();
    const [msg,setMsg]=useState('');
    const navigate=useNavigate();
    
    const handleSubmit=()=>{

      const userDetail={"email":email,"password":password};
       
       axios.post(apiuser +"login",userDetail).then((res)=>{
       //console.log(res.data.userList);
         let userDetails=res.data.userList;
         
         localStorage.setItem('token',res.data.token);
         localStorage.setItem('name',userDetails.name);
         localStorage.setItem('email',userDetails.email);
        // localStorage.setItem('password',userDetails.name);
         localStorage.setItem('address',userDetails.address);
         localStorage.setItem('city',userDetails.city);
         localStorage.setItem('mobile',userDetails.mobile);
         localStorage.setItem('gender',userDetails.gender);
         localStorage.setItem('status',userDetails.status);
         localStorage.setItem('role',userDetails.role);
         localStorage.setItem('_id',userDetails._id);
         localStorage.setItem('info',userDetails.ifno);
         if(userDetails.role==="admin")
         {
            navigate('/admin');
         }
         else
         {
          navigate('/user');
         }
        }).catch((err)=>{
        console.log(err);
        setMsg('Invalid login details');
       })
       

    }   
   return(
        <>
             {/*Content Section */}
             <section class="section-padding section-bg" id="section_2">
                    <div class="container">
                        <div class="row">
                            <div class="col-lg-12 col-12">
                                <div class="custom-text-box">
                                <h4 style={{ color: "green" }}>{msg}</h4>
            <h5>Login Here</h5>
            <form >
              
              <label>Email :</label>
              <input class="form-control mt-2" placeholder="Email"
                value={email} onChange={(e) => setEmail(e.target.value)} />
              <br/>
              <label>Password :</label>
              <input class="form-control mt-2" type="password" placeholder="Password"
                value={password} onChange={(e) => setPassword(e.target.value)} />
              <br/>
              <button type="button" onClick={handleSubmit} class="btn btn-success mt-3">Login</button>
            </form>

                                </div>
                                
                            </div>
    
                        </div>
                    </div>
                </section>
               {/*Content Section*/}
        
       </>
    )
}

export default Login;