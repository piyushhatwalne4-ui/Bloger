import './ManageBlog.css';
import {useState,useEffect} from 'react';
import {apiblogs} from '../../ApiUrl';
import axios from 'axios';
import {Link} from 'react-router-dom'
function ManageBlog()
{
   const [Data,setData] = useState([]);
   
   useEffect(()=>{
    axios.get(apiblogs + "fetchbogs").then((res)=>{
        //console.log(res.data);
        setData(res.data);
    }).catch((err)=>{
        console.log(err);
    })
   },[Data]);

   const deleteBlog = (_id) => {
    if (window.confirm("Are you sure?")) {
    axios.delete(apiblogs + "deleteblog?_id="+_id).then((res)=>{
        alert("Blogs deleted successfully!!!");
    }).catch((err)=>{
        console.log(err);
    });     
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
                                    <h1>Manage Blog Here!!!!</h1>
                                      <table className='table table-bordered'>
                                        <tr>
                                            <th>BlogId</th>
                                            <th>Title</th> 
                                            <th>Category</th>
                                            <th>Description</th>
                                            <th>Image</th>
                                            <th>Edit</th>
                                            <th>Delete</th>
                                        </tr> 
                                        {
                                            Data.map((row)=>(
                                                <tr>
                                                   <td>{row._id}</td>
                                                   <td>{row.title}</td>
                                                   <td>{row.category}</td>
                                                   <td>{row.description}</td>
                                                   <td>
                                                   <img src={`/assets/uploads/${row.image}`} width="70"/>
                                                    </td> 
                                                   <td>
                                                   <Link to={`/editblog/${row._id}`} className="btn btn-primary btn-sm">Edit
                                                   </Link>
                                                   </td>
                                                   <td>
                                                   <button                  onClick={() => deleteBlog(row._id)} className="btn btn-danger btn-sm">Delete
                                                  </button>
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

export default ManageBlog;