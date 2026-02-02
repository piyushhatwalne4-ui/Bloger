import './Register.css';
import { useState } from 'react';
import axios from 'axios';
import {apiuser} from '../../ApiUrl'
function Register()
{
    const [name,setName]=useState();
    const [email,setEmail]=useState();
    const [password,setPassword]=useState();
    const [mobile,setMobile]=useState();
    const [address,setAddress]=useState();
    const [city,setCity]=useState();
    const [gender,setGender]=useState();
    const [msg,setMsg]=useState('');

    const handleSubmit=(e)=>{
          // 🔹 REGEX
            const namePattern = /^[A-Za-z ]{3,30}$/;
            const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
            const mobilePattern = /^[6-9][0-9]{9}$/;
            const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;
            // 🔹 VALIDATION
            if(name=="")
            {
              setMsg(" Name required");
              return;
            }
            if(email=="")
            {
              setMsg(" Email required");
              return;
            }   
            if(password=="")
            {
              setMsg(" Password required");
              return;
            } 
            if (!namePattern.test(name)) {
              setMsg(" Enter valid name (min 3 letters)");
              return;
            }
            if (!emailPattern.test(email)) {
              setMsg(" Invalid email");
              return;
            }
            if (!passwordPattern.test(password)) {
              setMsg(" Password must have 1 capital, 1 number & 1 special char");
              return;
            }
            if (!mobilePattern.test(mobile)) {
              setMsg(" Enter valid 10 digit mobile");
              return;
            }
            if (address.trim() === "") {
              setMsg(" Address required");
              return;
            }
            if (city === "") {
              setMsg("Select city");
              return;
            }
            if (gender === "") {
              setMsg(" Select gender");
              return;
            }
       
       //api call to send data to server using axios tool
        let userDetail={name,email,password,mobile,address,city,gender}
        axios.post(apiuser+"save",userDetail).then((res)=>{
            setMsg("Registration Successful");
            setName('');
            setEmail('');
            setPassword('');
            setMobile('');
            setAddress('');
            setCity('');
        }).catch((err)=>{
          console.log(err);
          setMsg("Registration Failed");
        })
    }
   return(
        <>
             {/*Content Section */}
       <section class="section-padding section-bg">
         <div class="container">
          <div class="custom-text-box">
            <h4 style={{ color: "green" }}>{msg}</h4>
            <h5>Register Here</h5>
            <form >
              <label>Name :</label>
              <input class="form-control" placeholder="Name"
                value={name} onChange={(e) => setName(e.target.value)} />
              <br/>
              <label>Email :</label>
              <input class="form-control mt-2" placeholder="Email"
                value={email} onChange={(e) => setEmail(e.target.value)} />
              <br/>
              <label>Password :</label>
              <input class="form-control mt-2" type="password" placeholder="Password"
                value={password} onChange={(e) => setPassword(e.target.value)} />
              <br/>
              <label>Mobile :</label>
              <input class="form-control mt-2" placeholder="Mobile"
                value={mobile} onChange={(e) => setMobile(e.target.value)} />
              <br/>
              <label>Address :</label>
              <textarea class="form-control mt-2" placeholder="Address"
                value={address} onChange={(e) => setAddress(e.target.value)}></textarea>
                <br/>
              <label>City :</label>
              <select class="form-control mt-2" value={city} onChange={(e) => setCity(e.target.value)}>
                <option value="">Select City</option>
                <option>Indore</option>
                <option>Bhopal</option>
                <option>Ujjain</option>
              </select>
              <br/>
              <label>Gender :</label>
              <div class="mt-2">
                <input type="radio" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} /> Male
                &nbsp;&nbsp;
                <input type="radio" value="female" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} /> Female
              </div>
              <br/>
              <button type="button" onClick={handleSubmit} class="btn btn-success mt-3">Register</button>
            </form>
          </div>
        </div>
      </section>
               {/*Content Section*/}
        
       </>
    )
}

export default Register;
