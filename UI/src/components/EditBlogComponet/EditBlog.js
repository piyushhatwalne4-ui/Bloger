import './EditBlog.css';
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {apiblogs} from '../../ApiUrl'
function EditBlog()
{
    const { id } = useParams();
    const navigate = useNavigate();
  
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [image, setImage] = useState("");

    // Load Blog
  useEffect(() => {
    axios.get(apiblogs +"single/"+id)
      .then(res => {
        setTitle(res.data.title);
        setDescription(res.data.description);
        setCategory(res.data.category);
      });
  }, []);

    // Update
    const handleSubmit = (e) => {
        e.preventDefault();
        let formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("category", category);
    
        if (image) {
          formData.append("image", image);
        }
        axios.patch(apiblogs+"updateblogs?_id="+id, formData)
          .then(res => {
            alert(res.data.msg);
            navigate("/manageblogs");
        });
     };
    
    
   return(
        <>
             {/*Content Section */}
             <section class="section-padding section-bg" id="section_2">
                    <div class="container">
                        <div class="row">
                            <div class="col-lg-12 col-12">
                                <div class="custom-text-box">
                                <div className="container mt-4">

                                   <h3>Edit Blog</h3>

                                   <form onSubmit={handleSubmit}>

                                       <input
                                           type="text"
                                           value={title}
                                           onChange={e => setTitle(e.target.value)}
                                           className="form-control mb-3"
                                       />

                                       <textarea
                                           value={description}
                                           onChange={e => setDescription(e.target.value)}
                                           className="form-control mb-3"
                                       />

                                       <input
                                           type="text"
                                           value={category}
                                           onChange={e => setCategory(e.target.value)}
                                           className="form-control mb-3"
                                       />

                                       <input
                                           type="file"
                                           onChange={e => setImage(e.target.files[0])}
                                           className="form-control mb-3"
                                       />

                                       <button className="btn btn-success">
                                           Update Blog
                                       </button>

                                   </form>

                               </div>
                                </div>
                                
                            </div>
    
                        </div>
                    </div>
                </section>
               {/*Content Section*/}
        
       </>
    )
}

export default EditBlog;