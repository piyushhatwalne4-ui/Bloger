import './App.css';
import { Routes,Route } from 'react-router-dom';
import Header from './components/HeaderComponent/Header';
import Nav from './components/NavComponent/Nav';
import Banner from './components/BannerComponent/Banner';
import Home from './components/HomeComponet/Home';
import About from './components/AboutComponet/About';
import Contact from './components/ContactComponet/Contact';
import Register from './components/RegisterComponet/Register';
import Login from './components/LoginComponet/Login'; 
import Footer from './components/FooterComponent/Footer';
import UserHome from './components/userDashboardComponent/UserHome';
import AdminHome from './components/adminDashboardComponent/adminHome';
import Logout from './components/LogoutComponent/Logout';
import ManageUser from './components/ManageUserComponent/ManageUser';
import EpAdmin from './components/EpAdminComponent/EpAdmin';
import CpAdmin from './components/CpAdminComponent/CpAdmin';
import CpUser from './components/CpUserComponent/CpUser';
import EpUser from './components/EpUserComponent/EpUser';
import AddBlogs from './components/addBlogsComponent/AddBlogs';
import ManageBlog from './components/ManageBlogComponet/ManageBlog';
import EditBlog from './components/EditBlogComponet/EditBlog';
function App() {

   return (
   <> 
    <Header />

    <Nav />
   
    <main>

     <Banner />         
        
     <Routes>
       <Route path="/" element={<Home />}></Route> 
       <Route path="/about" element={<About />}></Route> 
       <Route path="/contact" element={<Contact />}></Route> 
       <Route path="/register" element={<Register />}></Route>
       <Route path="/login" element={<Login />}></Route>
       <Route path="/admin" element={<AdminHome />}></Route>  
       <Route path="/user" element={<UserHome />}></Route>
       <Route path="/logout" element={<Logout />}></Route>
       <Route path="/manageuser" element={<ManageUser />}></Route>
       <Route path="/epadmin" element={<EpAdmin />}></Route>
       <Route path="/cpadmin" element={<CpAdmin />}></Route>
       <Route path="/epuser" element={<EpUser />}></Route>
       <Route path="/cpuser" element={<CpUser />}></Route>
       <Route path="/addblogs" element={<AddBlogs />}></Route>
       <Route path="/manageblogs" element={<ManageBlog />}></Route>
       <Route path="/editblog/:id" element={<EditBlog />} />
     </Routes> 
   
    </main>

    <Footer />

    
   </>
  );
}

export default App;
