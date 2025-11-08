// import { useState } from 'react'
// import Navbar from './assets/components/navbar'
// import { BrowserRouter, Route, Routes } from 'react-router-dom';
// // import Course from "./course/course";


// function App() {
//   // const [count, setCouJnt] = useState(0)

//   return (
//     <>
//       <Navbar/>
//       <BrowserRouter>
//       <Routes>
         
//         {/* <Route path="/courses/:courseId" element={<Course />} /> */}
//         {/* <Route path="/course" element={<Course />} /> */}
//       </Routes>
//       </BrowserRouter>
    
//     </>
//   )
// }

// export default App

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from'../src/components/navbar'
// import Course from '../src/course/course';
import Navbar from "./assets/components/navbar";
import Course from './assets/course/course';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Example routes */}
        <Route path="/" element={<div>Home page content here</div>} />
        <Route path="/course" element={<Course />} />
        <Route path="/courses/:courseId" element={<Course />} />
        {/* add other routes here */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
