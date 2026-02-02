import './EpAdmin.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import {apiuser} from '../../ApiUrl'

function EpAdmin()
{
       const [name,setName]=useState();
       const [email,setEmail]=useState();
       const [mobile,setMobile]=useState();
       const [address,setAddress]=useState();
       const [city,setCity]=useState();
       const [gender,setGender]=useState();
       const [msg,setMsg]=useState('');

       useEffect(()=>{
        axios.get(apiuser+"fetch?role=admin").then((res)=>{
            //console.log(res.data[0]);
            setName(res.data[0].name);
            setEmail(res.data[0].email);
            setAddress(res.data[0].address);
            setMobile(res.data[0].mobile)
            setCity(res.data[0].city);
             setGender(res.data[0].gender);              
        }).catch((err)=>{
            console.log(err);
            setMsg("Server Error");
        });
       },[]);
       
       const handleSubmit=()=>{

        axios.patch(apiuser+"update?email="+email,{name,address,city,mobile,gender}).then((res)=>{
            setMsg("Data Updated Successfully");
        }).catch((err)=>{
            setMsg("Data Updated not Successfully")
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
                                    <h2 class="mb-2">Edit Profile Here!!!</h2>
            <font style={{color:"blue"}}>{msg}</font>
          <form >
              <label>Name :</label>
              <input class="form-control" placeholder="Name"
                value={name} onChange={(e) => setName(e.target.value)} />
              <br/>
              <label>Email :</label>
              <input class="form-control mt-2" placeholder="Email"
                value={email} onChange={(e) => setEmail(e.target.value)} disabled />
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
              <button type="button" onClick={handleSubmit} class="btn btn-success mt-3">Edit Profile</button>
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

export default EpAdmin;