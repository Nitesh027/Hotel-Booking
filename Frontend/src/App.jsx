import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';
import AllRooms from './pages/AllRooms';
import RoomDetails from './pages/RoomDetails';
import MyBookings from './components/MyBookings';
import { HotelReg } from './components/HotelReg';
import Layout from './pages/HotelOwner/Layout';
import Dashboard from './pages/HotelOwner/Dashboard';
import AddRoom from './pages/HotelOwner/AddRoom';
import ListRoom from './pages/HotelOwner/ListRoom';

const App = () => {
  const isOwnerPath = useLocation().pathname.includes("owner");

  return (
    <div>
      {/* Navbar sirf tabhi dikhega jab path me "owner" na ho */}
      {!isOwnerPath && <Navbar />}

      <div className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<AllRooms />} />
          <Route path="/rooms/:id" element={<RoomDetails />} />
          <Route path="/my-bookings" element={<MyBookings />} />

          {/* ✅ Owner ke liye nested routes */}
          <Route path="/owner/*" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="add-room" element={<AddRoom />} />
            <Route path="list-room" element={<ListRoom />} />
          </Route>
        </Routes>
      </div>

      {/* Footer bhi sirf tab dikhana hai jab owner panel na ho */}
      {!isOwnerPath && <Footer />}
    </div>
  );
};

export default App;











// import React from 'react';
// import { Routes, Route, useLocation } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Home from './pages/Home';

// const App = () => {
//   const isOwnerPath = useLocation().pathname.includes("owner");

//   return (
//     <div>
//       {/* Navbar sirf tab dikhana jab path me "owner" na ho */}
//       {!isOwnerPath && <Navbar />}

//       {/* Main routing area */}
//       <div className="min-h-[70vh]">
//         <Routes>
//           <Route path="/" element={<Home />} />
//         </Routes>
//       </div>
//     </div>
//   );
// };

// export default App;











// import React from 'react'
// import Navbar from './components/Navbar'
// import { Route, useLocation } from 'react-router-dom'
// //import Navbar from './components/Navbar'
// import Home from './pages/Home'
// const App = () => {
//     const isOwnerPath=useLocation().pathname.includes( "owner");
//     return(
//         <div>
//             {!isOwnerPath && <Navbar/>}
//             <div className='min-h-[70vh]' >
//              <Routes>
//                <Route path='/' element={<Home/>} />
//              </Routes>

//             </div>
//         </div>
//     )
//   return (
//     <div>

//         <Navbar/>
//     </div>
//   )
// }

// export default App