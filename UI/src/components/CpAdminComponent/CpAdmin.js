import './CpAdmin.css';
import { useState } from 'react';
import axios from 'axios';
import {apiuser} from '../../ApiUrl'
function CpAdmin()
{
        const [opass,setOpass]=useState();
        const [npass,setNewPassword]=useState();
        const [cnpass,setCnPassword]=useState();
        const [msg,setMsg]=useState('');

       const handleSubmit =()=>{
           // alert();
           if(!opass || !npass || !cnpass)
           {
               setMsg("Feild is required!!!!");
               return;
           }
           //Step1 verify the user
            axios.get(apiuser+"fetch?email="+localStorage.getItem('email')+"&password=" +opass).then((res)=>{
              // console.log(res.data);
              if(res.data.length==0)
              {
                setMsg("Data Not Found!!!");
                return;
              }
              //step2 check new pass and cnpass 
              if(npass!=cnpass)
              {
                setMsg("New and confirm password is not match!!");
                setCnPassword("");
                setNewPassword("");
                return;
              }  
              //step 3 update password
              axios.patch(apiuser+"update?email="+localStorage.getItem('email'),{password:cnpass}).then((res)=>{
                setMsg("Password updated successfully!!!");
                setCnPassword("");
                setNewPassword("");
                setOpass("");
            }).catch((err)=>{
                console.log(err);
                setMsg("Password not updated successfully!!!");
                setCnPassword("");
                setNewPassword("");
                setOpass("");
            }) 

            }).catch((err)=>{
                //console.log(err);
                setMsg("Old is not Matched!!");
            });
                
        }
        return(
        <>
             {/*Content Section */}
             <section class="section-padding section-bg" id="section_2">
                    <div class="container">
                        <div class="row">
                            <div class="col-lg-12 col-12">
                                <div class="custom-text-box">
                                    <h2 class="mb-2">Change Password Here!!!</h2>
                                    <font style={{color:"blue"}}>{msg}</font>
                                   <form >
                                    
                                    <label>Old Password :</label>
                                    <input class="form-control mt-2" placeholder="old password" type="password"
                                        value={opass} onChange={(e) => setOpass(e.target.value)} />
                                    <br/>
                                    <label>New Password :</label>
                                    <input class="form-control mt-2" type="password" placeholder="new Password"
                                        value={npass} onChange={(e) => setNewPassword(e.target.value)} />
                                    <br/>
                                    <label>Confirm Password :</label>
                                    <input class="form-control mt-2" type="password" placeholder="confirm new Password"
                                        value={cnpass} onChange={(e) => setCnPassword(e.target.value)} />
                                    <br/>
                                    <button type="button" onClick={handleSubmit} class="btn btn-success mt-3">Change Password</button>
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

export default CpAdmin;