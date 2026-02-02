import './Home.css';
import { useState, useEffect } from 'react';
import { apiblogs } from '../../ApiUrl';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [blogDetail, setBlogDetail] = useState([]);
  const [openComment, setOpenComment] = useState(null);
  const [comment, setComment] = useState("");

  const navigate = useNavigate();

  const loadBlogs = () => {
    axios.get(apiblogs + "fetchbogs").then((res) => {
      //console.log(res.data);
      setBlogDetail(res.data);
      // console.log(blogDetail);
    }).catch((err) => {
      console.log(err);
    });
  }
  useEffect(() => {
    loadBlogs();
  }, [])

  //like handler
  const likeblog = (id) => {
    //alert();
    const userId = localStorage.getItem('_id');
    if (!userId) {
      alert("please Login first");
      navigate('/login');
      return;
    }
//save like
    axios.post(`${apiblogs}like/${id}`, {
      userId
    }).then((res) => {
      loadBlogs();
    }).catch((err) => {
      console.log(err);
    })
  }

  //comment handler
  const sendComment =(id)=>{
    const userId = localStorage.getItem("_id");
    const name = localStorage.getItem("name");
    if (!userId) {
      alert("Please Login First");
      navigate("/login");
      return;
    }
    if (!comment.trim()) {
      alert("Write something first");
      return;
    }
    axios.post(`${apiblogs}comment/${id}`, {
      userId,
      name,
      text: comment
    }).then(() => {
        setComment("");
        setOpenComment(null);
        loadBlogs();
      }).catch(err => console.log(err));
  };
  return (
    <>
      {/*Content Section */}
      <section class="section-padding section-bg" id="section_2">
        <div class="container">
          <div class="row">
            <div class="col-lg-12 col-12">
              <div class="custom-text-box">
                <div className='row'>
                  {
                    blogDetail.map((blog) => (
                      <div className='col-md-4 mb-3' key={blog._id}>
                        <div className='card h-100'>
                          <img
                            src={`/assets/uploads/${blog.image}`}
                            className='card-img-top'
                            alt="blog"
                          />
                          {/*Card Body inside card */}
                          <div className="card-body d-flex flex-column">
                            <h5 className="card-title text-center">
                              {blog.title}
                            </h5>
                            <p className="card-text text-justify">
                              {blog.description}
                            </p>
                            {/*Push buttons to bottom */}
                            <div className='mt-auto d-flex justify-content-between'>
                              <button className='btn btn-outline-danger btn-sm' onClick={() => likeblog(blog._id)}>
                                ❤️ Like ({blog.likes?.length || 0})
                              </button>
                              <button className='btn btn-outline-secondary btn-sm' onClick={() => setOpenComment(blog._id)}>
                                💬 Comment
                              </button>
                            </div>
                            {/* Comment Box */}
                            {openComment == blog._id && (
                              <div className='mt-2'>
                                <textarea className='form-control mb-2' placeholder='enter comment...' value={comment}
                                  onChange={e => setComment(e.target.value)}
                                >
                                </textarea>
                                <button
                                  className='btn btn-primary btn-sm w-100'
                                  onClick={() => sendComment(blog._id)}
                                >Send
                                </button>
                              </div>
                            )}
                            {/* Show Comments */}
                            {blog.comments?.length > 0 && (
                              <div className='mt-3'>
                                <h6>Comments</h6>
                                {blog.comments.map((c, i) => (
                                  <div
                                    key={i}
                                    className='border p-2 mb-1 rounded'
                                  >
                                    <b>{c.name}</b>
                                    <p className='mb-1'>{c.text}</p>
                                    <small className='text-muted'>
                                      {new Date(c.date).toLocaleString()}
                                    </small>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  }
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

export default Home;