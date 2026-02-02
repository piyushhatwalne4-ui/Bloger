import './AddBlogs.css';
import { useState } from 'react';
import axios from 'axios';
import {apiblogs} from '../../ApiUrl';

function AddBlogs()
{
    const [title,setTitle]=useState();
    const [description,setDescription]=useState();
    const [category,setCategory]=useState();
    const [image,setImage]=useState(null);
    const [msg,setMsg]=useState();
     
    const handleChange=(event)=>{
       setImage(event.target.files[0]);
 }
  
    const handleSubmit = (event)=>{
     event.preventDefault();
	
     if(!title || !image ||!description || !category )
	  {
	    setMsg("All fields are required");
	    return;
	  }
        let formdata = new FormData();
        formdata.append('title',title);
        formdata.append('description',description);
        formdata.append('category',category);
        formdata.append('image',image);
        
        axios.post(apiblogs + "addblog",formdata,{headers:{'Content-Type':'multipart/form-data'}
    }).then((res)=>{
            setMsg("Blog created successfully!!!!!!");
            setTitle("");
            setDescription("");
            setCategory("");
            setImage(null);
            
        }).catch((err)=>{
            setMsg("Blog not created successfully!!!!!!");
            setTitle("");
            setDescription("");
            setCategory("");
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
              <font style={{color:"blue"}}>{msg}</font>
              <form >
              <label>Title :</label>
              <input class="form-control" placeholder="Name"
                value={title} onChange={(e) => setTitle(e.target.value)} />
              <br/>
              <label>Description :</label>
              <br />
              <textarea class="form-control mt-2" value ={description} onChange={(e) => setDescription(e.target.value)} ></textarea>
              <br/>
              <label>category :</label>
              
               <select class="form-control mt-2" value={category} onChange={(e) => setCategory(e.target.value)}>
                 <option>Select Category</option>
                 <option>Food</option>
                 <option>SightSeen</option> 
                 <option>Education</option>       
               </select> 
              <br/>
              <label>Image :</label>
              <input class="form-control mt-2" type='file' onChange={handleChange}/>
              <br/>
              <br/>
              <button type="button" onClick={handleSubmit} class="btn btn-success mt-3">Add Blogs</button>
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

export default AddBlogs;
