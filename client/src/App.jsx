// // import React, { use } from 'react'
// // import SideBar  from './components/SideBar'
// // import { Route, Routes } from 'react-router-dom'
// // import ChatBot from './components/ChatBot'
// // import Community from './pages/Community'
// // import Credits from './pages/Credits'
// // import { assets } from './assets/assets'
// // import './assets/prism.css'
// // import Loading from './pages/Loading'

// // const App = () => {
// //   const [isMenuOpen, setIsMenuOpen] = React.useState(false);
// //   const {pathname} = useLocation();
// //   if(pathname === '/loading') {
// //     return <Loading />;
// //   } 
// //   return (
// //     <>
// //     {!isMenuOpen && <img src={assets.menu_icon} className='absolute top-5 left-5 w-8 cursor-pointer not-dark:invert' alt="Menu" onClick={() => setIsMenuOpen(true)}/>}
// //         <div className='dark:bg-gradient-to-b from-[#242124] to-[#000000] dark:text-white'>
// //     <div className='flex h-screen w-screen'>
// //        <SideBar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}/>
// //        <Routes>
// //         <Route path='/' element={<ChatBot/>} />
// //         <Route path='/credits' element={<Credits/>} />
// //         <Route path='/community' element={<Community/>} />
// //         </Routes>
// //     </div>
// //     </div>
// //     </>
// //   )
// // }

// // export default App
 

// import React, { useEffect, useState } from 'react';
// import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
// import SideBar from './components/SideBar';
// import ChatBot from './components/ChatBot';
// import Community from './pages/Community';
// import Credits from './pages/Credits';
// import { assets } from './assets/assets';
// import './assets/prism.css';
// import Loading from './pages/Loading';
// import Login from './pages/Login';

// const App = () => {

//   const {user} = useAppContext();

//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const { pathname } = useLocation();
//   const navigate = useNavigate();

//   // ✅ Redirect from "/loading" to "/" after 8 seconds
//   useEffect(() => {
//     if (pathname === '/loading') {
//       const timer = setTimeout(() => {
//         navigate('/');
//       }, 8000);

//       return () => clearTimeout(timer); // cleanup to avoid memory leaks
//     }
//   }, [pathname, navigate]);

//   // ✅ Show Loading page when on "/loading"
//   if (pathname === '/loading') {
//     return <Loading />;
//   }

//   return (
//     <>
//       {/* ✅ Mobile Menu Icon */}
//       {!isMenuOpen && (
//         <img
//           src={assets.menu_icon}
//           className="absolute top-5 left-5 w-8 cursor-pointer not-dark:invert"
//           alt="Menu"
//           onClick={() => setIsMenuOpen(true)}
//         />
//       )}

//      {user ? (
//        <div className="dark:bg-gradient-to-b from-[#242124] to-[#000000] dark:text-white">
//         <div className="flex h-screen w-screen">
//           {/* ✅ Sidebar */}
//           <SideBar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

//           {/* ✅ Routes */}
//           <Routes>
//             <Route path="/" element={<ChatBot />} />
//             <Route path="/credits" element={<Credits />} />
//             <Route path="/community" element={<Community />} />
//             <Route path="/loading" element={<Loading />} />
//           </Routes>
//         </div>
//       </div>
//      ):(

//       <div className='bg-gradient-to-b from-[#242124] to-[#0000000] flex items-center justify-center h-screen w-screen'> 
//       <Login/>
//       </div>
//      )}
//     </>
//   );
// };

// export default App;

import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import SideBar from './components/SideBar';
import ChatBot from './components/ChatBot';
import Community from './pages/Community';
import Credits from './pages/Credits';
import { assets } from './assets/assets';
import './assets/prism.css';
import Loading from './pages/Loading';
import Login from './pages/Login';
import { useAppContext } from './context/AppContext';  // ✅ FIXED

const App = () => {
  const { user, loading } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // ✅ Auto-redirect from "/loading" to "/" after 8 seconds
  useEffect(() => {
    if (pathname === '/loading') {
      const timer = setTimeout(() => {
        navigate('/');
      }, 8000);

      return () => clearTimeout(timer);
    }
  }, [pathname, navigate]);

  // ✅ Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="bg-gradient-to-b from-[#242124] to-[#000000] flex items-center justify-center h-screen w-screen">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <>
      {/* ✅ Mobile Menu Icon */}
      {!isMenuOpen && pathname !== '/loading' && (
        <img
          src={assets.menu_icon}
          className="absolute top-5 left-5 w-8 cursor-pointer not-dark:invert"
          alt="Menu"
          onClick={() => setIsMenuOpen(true)}
        />
      )}

      {user ? (
        <div className="dark:bg-gradient-to-b from-[#242124] to-[#000000] dark:text-white">
          <div className="flex h-screen w-screen">
            {/* ✅ Sidebar */}
            <SideBar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

            {/* ✅ Routes */}
            <Routes>
              <Route path="/" element={<ChatBot />} />
              <Route path="/credits" element={<Credits />} />
              <Route path="/community" element={<Community />} />
              <Route path="/loading" element={<Loading />} />
            </Routes>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-b from-[#242124] to-[#000000] flex items-center justify-center h-screen w-screen">
          <Login />
        </div>
      )}
    </>
  );
};

export default App;
