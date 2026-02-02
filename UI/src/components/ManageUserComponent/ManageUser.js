import './ManageUser.css';
import {useState,useEffect} from 'react';
import axios from 'axios';
import {apiuser} from '../../ApiUrl';
function ManageUser()
{
     const [users,setUsers] = useState([]);
     const [msg,setMsg] = useState();
     useEffect(()=>{
        axios.get(apiuser+"fetch?role=user").then((res)=>{
           // console.log(res.data)
           setUsers(res.data);
           console.log(users);
        }).catch((err)=>{
            console.log(err);
        })

    },[users]);

    const updateUser=(_id,s)=>{
       // alert(s);
        if(s=='block')
        {
           axios.patch(apiuser+"update?_id="+_id,{status:0}).then((res)=>{
                alert("user block successfully");
           })   
        }   
        else if(s=='verify')
        {
            axios.patch(apiuser+"update?_id="+_id,{status:1}).then((res)=>{
                alert("user verify successfully");
           })   
        } 
        else
        {
            axios.delete(apiuser+"delete?_id="+_id).then((res)=>{
                alert("user deleted successfully");
           }) 
        }

    }
   return(
        <>
             {/*Content Section */}
             <section class="section-padding section-bg" id="section_2">
                    <div class="container">
                        <div class="row">
                            <div class="col-lg-12 col-12">
                                <div class="custom-text-box">
                                    <h2 class="mb-2">Show UserDetail !!!</h2>
                                    <table className='table table-borderd'>
                                        <tr>
                                            <th>Rno</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Address</th>
                                            <th>City</th>
                                            <th>Gender</th>
                                            <th>Info</th>
                                            <th>status</th>
                                            <th>Action</th>
                                        </tr>
                                        {
                                            users.map((row)=>(
                                                <tr>
                                                    <td>{row._id}</td>
                                                    <td>{row.name}</td>
                                                    <td>{row.email}</td>
                                                    <td>{row.address}</td>
                                                    <td>{row.city}</td>
                                                    <td>{row.gender}</td>
                                                    <td>{row.info}</td>
                                                    <td>
                                                        {row.status==1 && <font style={{color:"orange"}} onClick={()=>updateUser(row._id,'block')}>Block</font>}
                                                         {row.status==0 && <font style={{color:"green"}} onClick={()=>updateUser(row._id,'verify')}>Verify</font>}
                                                    </td>
                                                    <td>
                                                        <font style={{color:"red"}} onClick={()=>updateUser(row._id,'delete')}>Delete</font>
                                                    </td>
                                                </tr>
                                            ))
                                        }
                                    </table>
                                </div>   
                            </div>
    
                        </div>
                    </div>
                </section>
               {/*Content Section*/}
        
       </>
    )
}

export default ManageUser;