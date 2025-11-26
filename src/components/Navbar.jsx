import { useState, useEffect, use } from 'react';
import {Brain,  Link,  Menu, X} from 'lucide-react';
import  { NavLink, useNavigate } from 'react-router'
import { AuthContext } from '../context/AuthContext';
import useRole from '../hooks/useRole';
// Navbar Component
 const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
const {user,signOutUser}=use(AuthContext)
  const { role } = useRole()
  
  const navigate=useNavigate()
   
  const handleSignOut=() => { 
     signOutUser()
.then(()=>{
  setTimeout(() => {  navigate('/')}, 100)

}).catch(error=>{
  // console.log(error)
})
   }
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{backgroundColor: '#00246B'}}>
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold" style={{color: '#00246B'}}>EduGuide.ai</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
         <ul className="menu menu-horizontal px-1">
       <li className='text-gray-700'><NavLink to='/' className={({ isActive }) =>
          isActive
            ? "text-blue-700 font-bold underline" // Active styles
            : "text-gray-900 hover:text-primary"
        }>Home</NavLink></li>
       
        <li><NavLink to='/help' className={({ isActive }) =>
          isActive
            ? "text-blue-700 font-bold underline" // Active styles
            : "text-gray-900 hover:text-primary"
        }>Help & Support</NavLink></li>
        <li><NavLink to='/courses' className={({ isActive }) =>
          isActive
            ? "text-blue-700 font-bold underline" // Active styles
            : "text-gray-900 hover:text-primary"
        }>Courses</NavLink></li>
        <li><NavLink to='/career-advice' className={({ isActive }) =>
          isActive
            ? "text-blue-700 font-bold underline" // Active styles
            : "text-gray-900 hover:text-primary"
        }>Career Advice</NavLink></li>
        {role === 'student' && (
          <li><NavLink to='/practice-exam' className={({ isActive }) =>
            isActive
              ? "text-blue-700 font-bold underline" // Active styles
              : "text-gray-900 hover:text-primary"
          }>Practice Exam</NavLink></li>
        )}
        {role === 'student' && (
          <li><NavLink to='/doubt-solver' className={({ isActive }) =>
            isActive
              ? "text-blue-700 font-bold underline" // Active styles
              : "text-gray-900 hover:text-primary"
          }>Doubt Solver</NavLink></li>
        )}
        <li><NavLink to='/blogs' className={({ isActive }) =>
          isActive
            ? "text-blue-700 font-bold underline" // Active styles
            : "text-gray-900 hover:text-primary"
        }>Blogs</NavLink></li>
      
    </ul>
           {user ? 
   <>
  <div className="dropdown dropdown-end ">
           <div className='flex gap-2'>
             <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img alt="User Avatar" src={user.photoURL} />
              </div>
            </div>
            <ul>
               <li><button className='btn ' onClick={handleSignOut}>Log Out</button></li>
            </ul>
           </div>
            <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
            <li><NavLink className='btn bg-[#00246B] text-white' to='/dashboard'>Dashboard</NavLink></li>
            {role === 'admin' && (
              <li><NavLink className='btn bg-red-600 text-white mt-2' to='/admin'>Admin Panel</NavLink></li>
            )}
             <li>Email:{user.email}</li>
             
            </ul>
          </div>
    
   </>:<>
  <NavLink className="px-4 py-2 rounded-lg text-[#00246B] border-2 border-[#00246B] hover:bg-[#00246B] hover:text-white transition-all" to='/auth/login'>Login</NavLink>
   <NavLink className="border-l-4 px-4 py-2 rounded-lg text-white" style={{backgroundColor: '#00246B'}} to='/auth/register'>Register</NavLink>
  </>}
          </div>

          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
             <ul className="menu menu-horizontal px-1 flex flex-col">
       <li className='text-gray-700'><NavLink to='/' className={({ isActive }) =>
          isActive
            ? "text-blue-700 font-bold underline" // Active styles
            : "text-gray-900 hover:text-primary"
        }>Home</NavLink></li>
        <li><NavLink to='/courses' className={({ isActive }) =>
          isActive
            ? "text-blue-700 font-bold underline" // Active styles
            : "text-gray-900 hover:text-primary"
        }>Courses</NavLink></li>
        <li><NavLink to='/career-advice' className={({ isActive }) =>
          isActive
            ? "text-blue-700 font-bold underline" // Active styles
            : "text-gray-900 hover:text-primary"
        }>Career Advice</NavLink></li>
        {role === 'student' && (
          <li><NavLink to='/practice-exam' className={({ isActive }) =>
            isActive
              ? "text-blue-700 font-bold underline" // Active styles
              : "text-gray-900 hover:text-primary"
          }>Practice Exam</NavLink></li>
        )}
        {role === 'student' && (
          <li><NavLink to='/doubt-solver' className={({ isActive }) =>
            isActive
              ? "text-blue-700 font-bold underline" // Active styles
              : "text-gray-900 hover:text-primary"
          }>Doubt Solver</NavLink></li>
        )}
        <li><NavLink to='/help' className={({ isActive }) =>
          isActive
            ? "text-blue-700 font-bold underline" // Active styles
            : "text-gray-900 hover:text-primary"
        }>Help & Support</NavLink></li>
        <li><NavLink to='/blogs' className={({ isActive }) =>
          isActive
            ? "text-blue-700 font-bold underline" // Active styles
            : "text-gray-900 hover:text-primary"
        }>Blogs</NavLink></li>
      
    </ul>
            {user ? 
   <>
   <li><NavLink className='btn bg-[#00246B] text-white' to='/dashboard'>Dashboard</NavLink></li>
   {role === 'admin' && (
     <li><NavLink className='btn bg-red-600 text-white mt-2' to='/admin'>Admin Panel</NavLink></li>
   )}
               <button className='btn ' onClick={handleSignOut}>Log Out</button>
           
    
   </>:<>
  <NavLink className="px-4 py-2 rounded-lg text-[#00246B] border-2 border-[#00246B] hover:bg-[#00246B] hover:text-white transition-all" to='/auth/login'>Login</NavLink>
   <NavLink className="border-l-4 px-4 py-2 rounded-lg text-white" style={{backgroundColor: '#00246B'}} to='/auth/register'>Register</NavLink>
  </>}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar