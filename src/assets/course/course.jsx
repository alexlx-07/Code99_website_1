
// ---------------------------------

import React from "react";
import "./course.css";
import Navbar from "../components/navbar";
import Placement from "../components/placement/placement";
import Reviews from "../Reviews/reviews";
import Project_1 from'../image/Project_1.jpg';
import Project_2 from '../image/Project_2.jpg';
// import Ctabutton1 from '../image/'
// icons
import { 
  FaUsers, 
  FaIdCard, 
  FaChalkboardTeacher, 
  FaCalendarAlt, 
  FaDollarSign, 
  FaAward, 
  FaBookOpen, 
  FaComments, 
  FaCertificate,
  FaEnvelope,
  FaStar,FaUserGraduate, FaBriefcase, FaBuilding
} from "react-icons/fa";

export default function Course() {
      const studentStats = [
  { id: 1, number: "500+", label: "Students Trained", icon: <FaUserGraduate /> },
  { id: 2, number: "100+", label: "Placed in MNCs", icon: <FaBriefcase /> },
  { id: 3, number: "50+", label: "Courses Offered", icon: <FaAward /> },
  { id: 4, number: "30+", label: "Hiring Partners", icon: <FaBuilding /> },
];
  const projectData = [
  {
    id: 1,
    name: "Student Project Review",
    title: "Project Title",
    tech: "Python",
    img: Project_1, // replace with your actual image
  },
  {
    id: 2,
    name: "Student Project Review",
    title: "Project Title",
    tech: "Python",
    img: Project_2,
  },
  {
    id: 3,
    name: "Student Project Review",
    title: "Project Title",
    tech: "Python",
    img: Project_1,
  },
  {
    id: 4,
    name: "Student Project Review",
    title: "Project Title",
    tech: "Python",
    img: Project_2,
  },
];
// -------icons
const features = [
  {
    icon: <FaUsers />,
    title: "100% Placement Support",
    description: "Practice projects to apply every concept in real-world cases.",
  },
  {
    icon: <FaIdCard />,
    title: "ID Card Provided",
    description: "Get official student ID for campus access and events.",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Live Teaching",
    description: "Learn directly from trainers with hands-on practical sessions.",
  },
  {
    icon: <FaCalendarAlt />,
    title: "Attendance Monitoring",
    description: "Track your class presence and maintain consistent learning.",
  },
  {
    icon: <FaDollarSign />,
    title: "Affordable Price",
    description: "Best-in-class training at student-friendly pricing.",
  },
  {
    icon: <FaAward />,
    title: "Industrial Experts",
    description: "Learn from professionals currently working in the IT industry.",
  },
  {
    icon: <FaBookOpen />,
    title: "100% Practical Sessions",
    description: "Build projects and learn by doing for better retention.",
  },
  {
    icon: <FaComments />,
    title: "Mock Interviews & Portfolio Building",
    description: "Prepare with mock sessions and get portfolio-ready.",
  },
  {
    icon: <FaCertificate />,
    title: "Certification",
    description: "Earn a certificate to validate your technical expertise.",
  },
];



  return (
    <>
    <section className="hero">
        
      <div className="hero-inner ">
        {/* LEFT: text */}
        <div className="hero-left">
            {/* <Navbar/> */}
          <p className="eyebrow">Learn Code99 IT Academy</p>

          <h1 className="hero-title">
            Welcome to the World-Leaders in <br />
            Learning — Chennai’s 1 Course <br />
            Institute
          </h1>

          <p className="hero-sub">
            At Code99, we set the benchmark. With world-class faculty,
            industry-leading curriculum and global placements, we are the world’s
            number one institute for professional courses in Chennai.
          </p>

          <div className="hero-cta">
            <button className="btn enroll">Enroll</button>
            <button className="btn outline">view syllabus</button>
          </div>

          <div className="ratings-row">
            <ul className="ratings-list">
              {/* Facebook icon */}
              <div className="rating-soc">
                     
    <svg
      // className={className}
      width={"50"}
      height={"30"}
      viewBox="-20 0 400 380"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Combined logo"
    >
      {/* Orange / yellow curved shape */}
      <path
        d="M312.228 267.141C312.813 239.63 293.613 178.286 212.133 152.999C110.283 121.39 97.9911 84.5132 99.7472 61.6848C101.503 38.8563 120.821 0.223535 177.014 3.73561C233.207 7.24768 284.132 31.8321 315.741 84.5132C347.35 137.194 359.639 193.387 312.228 270.653V267.141Z"
        fill="rgb(255,180,0)"
      />

      {/* Red shape (left/bottom) */}
      <path
        d="M33.1029 76.9425C32.5175 104.454 51.7168 165.798 133.197 191.085C235.047 222.693 247.339 259.57 245.583 282.399C243.827 305.227 224.51 343.86 168.316 340.348C112.123 336.836 61.1982 312.251 29.5896 259.57C-2.01904 206.889 -14.3089 150.696 33.1029 73.4305V76.9425Z"
        fill="rgb(220,0,9)"
      />

      {/* Blue band (first of last group) */}
      <path
        d="M165.477 337.993C171.831 341.17 176.95 339.317 178.715 337.993C223.282 311.959 312.944 259.626 315.062 258.567C315.504 256.802 315.857 253.007 313.738 251.948C311.62 250.889 216.852 198.859 169.732 172.976C168.29 176.015 165.687 178.218 164.151 179.14C125.762 200.761 47.6607 245.329 42.3655 250.624C37.0704 255.919 40.1592 261.655 42.3655 263.862C80.7552 287.248 159.123 334.816 165.477 337.993Z"
        fill="rgb(54,85,255)"
      />

      {/* Blue band (second of last group) */}
      <path
        d="M170.77 106.332V168.549C170.77 170.16 170.362 171.648 169.732 172.976C216.852 198.859 311.62 250.889 313.738 251.948C315.857 253.007 315.504 256.802 315.062 258.567C315.945 257.684 317.71 255.389 317.71 253.271V94.4177C317.71 89.1226 315.062 85.9365 313.738 85.0053L178.713 7.04817C173.21 3.8711 166.712 5.72439 164.151 7.04817L159.619 9.69578C167.642 6.5187 170.396 12.7846 170.77 16.3147V106.332Z"
        fill="rgb(86,112,251)"
      />

      {/* Blue band (third of last group) */}
      <path
        d="M164.151 101.037C168.387 101.037 170.329 104.567 170.77 106.332V16.3147C170.396 12.7846 167.642 6.5187 159.619 9.69578C113.789 36.4649 29.8503 85.4508 27.8019 86.475C25.6838 87.534 25.1543 91.3289 25.1543 93.0939V163.254C25.1543 164.313 28.6844 168.108 30.4494 169.873C33.6265 173.05 38.8334 171.197 41.0397 169.873C79.8706 147.81 157.797 103.419 158.856 102.36C159.915 101.301 162.827 101.037 164.151 101.037Z"
        fill="rgb(60,89,243)"
      />

      {/* Optional combined outline / thin strokes */}
      <path
        d="M329.679 61.9686V56.6945M329.679 56.6945V51.4204C332.316 50.9809 337.59 50.893 337.59 54.0574C337.59 55.9465 335.711 56.6766 333.635 56.8647M329.679 56.6945C330.742 56.8716 332.233 56.9916 333.635 56.8647M333.635 56.8647L337.59 61.9686
           M270.345 135.806V61.9686C270.345 55.8155 274.565 43.5093 291.442 43.5093C308.319 43.5093 312.538 55.8155 312.538 61.9686V278.206C312.538 284.359 308.319 296.665 291.442 296.665C274.565 296.665 270.345 286.117 270.345 280.843V272.932C265.071 282.162 247.667 300.357 220.242 299.302C185.96 297.984 142.449 267.658 143.767 210.961C145.086 154.265 176.73 118.665 222.878 117.346C232.548 116.907 255.579 119.984 270.345 135.806Z
           M228.152 159.539C241.337 159.979 267.707 170.087 267.707 207.006C267.707 243.925 241.337 255.791 228.152 257.11C214.967 257.11 191.233 246.562 191.233 207.006C191.233 167.428 216.285 159.539 228.152 159.539Z
           M80.4775 61.9686C81.3565 55.8155 87.0701 43.5093 102.892 43.5093C118.715 43.5093 124.428 55.8155 125.307 61.9686V246.562C125.307 263.702 112.649 298.248 62.0182 299.302C11.387 300.357 0.48718 275.13 1.36619 262.384C1.80607 255.352 6.11397 241.287 19.8266 241.287C36.9674 249.199 68.3482 265.548 77.8415 241.287L80.4775 61.9686Z
           M333.635 67.2427C329.679 67.2427 321.768 64.8693 321.768 55.376C321.768 45.8826 329.679 43.5093 333.635 43.5093C337.59 43.5093 345.501 45.8826 345.501 55.376C345.501 64.8693 337.59 67.2427 333.635 67.2427Z"
        fill="none"
        stroke="black"
        strokeWidth={2.63704}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
                <div className="rating-social">
                        <p>2.7/5 <FaStar className="fastarted-1"/></p>
                        <p>400+ facebook</p>
                     </div>
               </div>
               {/* google icon */}
               <div className="rating-soc">

                  <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 350 350"     // adjust if needed
                        width={"50px"}
                        height={"30px"}
                        // className={className}
                        role="img"
                        // aria-label={title}
                      >

                        <path
                          d="M172.091 14.3408C115.832 14.3408 66.5992 45.1739 39.6812 91.2514L91.2513 132.51C97.2977 119.612 106.22 108.271 117.332 99.3586C128.445 90.446 141.452 84.1988 155.356 81.0969C169.259 77.995 183.688 78.1208 197.535 81.4647C211.382 84.8086 224.279 91.2816 235.234 100.387L279.648 53.2478C253.935 29.0116 217.853 14.3408 172.091 14.3408Z"
                          fill="#EC4738"
                        />

                        <path
                          d="M 82.4603 172.091 C 82.4603 178.545 83.1199 184.826 84.3533 190.892 L 29.7142 232.696 C 21.8984 213.448 17.8948 192.866 17.926 172.091 C 17.926 150.437 22.1996 129.786 29.915 110.985 L 84.1382 154.366 C 83.0339 160.102 82.4603 166.025 82.4603 172.091 Z"
                          fill="rgb(255, 187, 0)"
                        />

                        <path
                          d="M 172.091 329.842 C 212.863 329.842 245.947 318.197 270.857 298.521 L 216.62 256.144 L 216.993 255.67 C 205.935 261.138 193.902 264.357 181.591 265.14 C 169.28 265.922 156.936 264.254 145.274 260.231 C 133.613 256.207 122.866 249.91 113.656 241.702 C 104.447 233.495 96.9582 223.541 91.6241 212.418 L 39.3514 252.401 C 66.2263 298.765 115.602 329.842 172.091 329.842 Z"
                          fill="rgb(0, 174, 69)"
                        />

                        <path
                          d="M 286.79 283.664 C 312.805 255.126 326.257 215.674 326.257 172.091 C 326.257 162.296 325.583 152.717 324.22 143.409 H 172.091 V 200.773 H 264.39 C 258.975 217.476 248.959 232.314 235.493 243.581 L 286.79 283.664 Z"
                          fill="rgb(66, 133, 245)"
                        />
                    </svg>
                      <div className="rating-social">
                        <p>4.5/5 <FaStar className="fastarted-1"/></p>
                        <p>400+ Google</p>
                     </div>
                      {/* <span>2.7/5z <FaStar/></span><small>400+ facebook</small> */}
               </div>
               {/* just dial */}
               <div>
                  <div className="rating-soc">
                           <svg
      // className={className}
      width={"50px"}
      height={"30px"}
      viewBox="0 0 350 320"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Custom icon"
    >
      {/* Orange (right) */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M270.345 135.806V61.9686C270.345 55.8155 274.565 43.5093 291.442 43.5093C308.319 43.5093 312.538 55.8155 312.538 61.9686V278.206C312.538 284.359 308.319 296.665 291.442 296.665C274.565 296.665 270.345 286.117 270.345 280.843V272.932C265.071 282.162 247.667 300.357 220.242 299.302C185.96 297.984 142.449 267.658 143.767 210.961C145.086 154.265 176.73 118.665 222.878 117.346C232.548 116.907 255.579 119.984 270.345 135.806Z
           M267.707 207.006C267.707 170.087 241.337 159.979 228.152 159.539C216.285 159.539 191.233 167.428 191.233 207.006C191.233 246.562 214.967 257.11 228.152 257.11C241.337 255.791 267.707 243.925 267.707 207.006Z"
        fill="rgb(242,112,36)"
      />

      {/* Blue (left) */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M80.4775 61.9686C81.3565 55.8155 87.0701 43.5093 102.892 43.5093C118.715 43.5093 124.428 55.8155 125.307 61.9686V246.562C125.307 263.702 112.649 298.248 62.0182 299.302C11.387 300.357 0.48718 275.13 1.36619 262.384C1.80607 255.352 6.11397 241.287 19.8266 241.287C36.9674 249.199 68.3482 265.548 77.8415 241.287L80.4775 61.9686Z"
        fill="rgb(16,117,187)"
      />

      {/* Outline / strokes (combined path) */}
      <path
        d="M329.679 61.9686V56.6945M329.679 56.6945V51.4204C332.316 50.9809 337.59 50.893 337.59 54.0574C337.59 55.9465 335.711 56.6766 333.635 56.8647M329.679 56.6945C330.742 56.8716 332.233 56.9916 333.635 56.8647M333.635 56.8647L337.59 61.9686
           M270.345 135.806V61.9686C270.345 55.8155 274.565 43.5093 291.442 43.5093C308.319 43.5093 312.538 55.8155 312.538 61.9686V278.206C312.538 284.359 308.319 296.665 291.442 296.665C274.565 296.665 270.345 286.117 270.345 280.843V272.932C265.071 282.162 247.667 300.357 220.242 299.302C185.96 297.984 142.449 267.658 143.767 210.961C145.086 154.265 176.73 118.665 222.878 117.346C232.548 116.907 255.579 119.984 270.345 135.806Z
           M228.152 159.539C241.337 159.979 267.707 170.087 267.707 207.006C267.707 243.925 241.337 255.791 228.152 257.11C214.967 257.11 191.233 246.562 191.233 207.006C191.233 167.428 216.285 159.539 228.152 159.539Z
           M80.4775 61.9686C81.3565 55.8155 87.0701 43.5093 102.892 43.5093C118.715 43.5093 124.428 55.8155 125.307 61.9686V246.562C125.307 263.702 112.649 298.248 62.0182 299.302C11.387 300.357 0.48718 275.13 1.36619 262.384C1.80607 255.352 6.11397 241.287 19.8266 241.287C36.9674 249.199 68.3482 265.548 77.8415 241.287L80.4775 61.9686Z
           M333.635 67.2427C329.679 67.2427 321.768 64.8693 321.768 55.376C321.768 45.8826 329.679 43.5093 333.635 43.5093C337.59 43.5093 345.501 45.8826 345.501 55.376C345.501 64.8693 337.59 67.2427 333.635 67.2427Z"
        fill="none"
        stroke="black"
        strokeWidth={2.63704}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
                    <div className="rating-social">
                            <p>2.7/5 <FaStar className="fastarted-1"/></p>
                            <p>400+ facebook</p>
                      </div>
                  </div>
               </div>
               {/* ------------------ */}
               <div>
                  <div className="rating-soc">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 360 360"
                              width="50"
                              height="30"
                            >
                              <path
                                d="M 312.228 267.141 C 312.813 239.63 293.613 178.286 212.133 152.999 C 110.283 121.39 97.9911 84.5132 99.7472 61.6848 C 101.503 38.8563 120.821 0.223535 177.014 3.73561 C 233.207 7.24768 284.132 31.8321 315.741 84.5132 C 347.35 137.194 359.639 193.387 312.228 270.653 V 267.141 Z"
                                fill="rgb(255,180,0)"
                              />
                              <path
                                d="M 33.1029 76.9425 C 32.5175 104.454 51.7168 165.798 133.197 191.085 C 235.047 222.693 247.339 259.57 245.583 282.399 C 243.827 305.227 224.51 343.86 168.316 340.348 C 112.123 336.836 61.1982 312.251 29.5896 259.57 C -2.01904 206.889 -14.3089 150.696 33.1029 73.4305 V 76.9425 Z"
                                fill="rgb(220,0,9)"
                              />
                            </svg>
                    <div className="rating-social">
                            <p>2.7/5 <FaStar className="fastarted-1"/></p>
                            <p>400+ facebook</p>
                    </div>
                  </div>
               </div>
               <div>
                   <div className="rating-soc">
                     
    <svg
      // className={className}
      width={"50"}
      height={"30px"}
      viewBox="-20 0 400 380"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Combined logo"
    >
      {/* Orange / yellow curved shape */}
      <path
        d="M312.228 267.141C312.813 239.63 293.613 178.286 212.133 152.999C110.283 121.39 97.9911 84.5132 99.7472 61.6848C101.503 38.8563 120.821 0.223535 177.014 3.73561C233.207 7.24768 284.132 31.8321 315.741 84.5132C347.35 137.194 359.639 193.387 312.228 270.653V267.141Z"
        fill="rgb(255,180,0)"
      />

      {/* Red shape (left/bottom) */}
      <path
        d="M33.1029 76.9425C32.5175 104.454 51.7168 165.798 133.197 191.085C235.047 222.693 247.339 259.57 245.583 282.399C243.827 305.227 224.51 343.86 168.316 340.348C112.123 336.836 61.1982 312.251 29.5896 259.57C-2.01904 206.889 -14.3089 150.696 33.1029 73.4305V76.9425Z"
        fill="rgb(220,0,9)"
      />

      {/* Blue band (first of last group) */}
      <path
        d="M165.477 337.993C171.831 341.17 176.95 339.317 178.715 337.993C223.282 311.959 312.944 259.626 315.062 258.567C315.504 256.802 315.857 253.007 313.738 251.948C311.62 250.889 216.852 198.859 169.732 172.976C168.29 176.015 165.687 178.218 164.151 179.14C125.762 200.761 47.6607 245.329 42.3655 250.624C37.0704 255.919 40.1592 261.655 42.3655 263.862C80.7552 287.248 159.123 334.816 165.477 337.993Z"
        fill="rgb(54,85,255)"
      />

      {/* Blue band (second of last group) */}
      <path
        d="M170.77 106.332V168.549C170.77 170.16 170.362 171.648 169.732 172.976C216.852 198.859 311.62 250.889 313.738 251.948C315.857 253.007 315.504 256.802 315.062 258.567C315.945 257.684 317.71 255.389 317.71 253.271V94.4177C317.71 89.1226 315.062 85.9365 313.738 85.0053L178.713 7.04817C173.21 3.8711 166.712 5.72439 164.151 7.04817L159.619 9.69578C167.642 6.5187 170.396 12.7846 170.77 16.3147V106.332Z"
        fill="rgb(86,112,251)"
      />

      {/* Blue band (third of last group) */}
      <path
        d="M164.151 101.037C168.387 101.037 170.329 104.567 170.77 106.332V16.3147C170.396 12.7846 167.642 6.5187 159.619 9.69578C113.789 36.4649 29.8503 85.4508 27.8019 86.475C25.6838 87.534 25.1543 91.3289 25.1543 93.0939V163.254C25.1543 164.313 28.6844 168.108 30.4494 169.873C33.6265 173.05 38.8334 171.197 41.0397 169.873C79.8706 147.81 157.797 103.419 158.856 102.36C159.915 101.301 162.827 101.037 164.151 101.037Z"
        fill="rgb(60,89,243)"
      />

      {/* Optional combined outline / thin strokes */}
      <path
        d="M329.679 61.9686V56.6945M329.679 56.6945V51.4204C332.316 50.9809 337.59 50.893 337.59 54.0574C337.59 55.9465 335.711 56.6766 333.635 56.8647M329.679 56.6945C330.742 56.8716 332.233 56.9916 333.635 56.8647M333.635 56.8647L337.59 61.9686
           M270.345 135.806V61.9686C270.345 55.8155 274.565 43.5093 291.442 43.5093C308.319 43.5093 312.538 55.8155 312.538 61.9686V278.206C312.538 284.359 308.319 296.665 291.442 296.665C274.565 296.665 270.345 286.117 270.345 280.843V272.932C265.071 282.162 247.667 300.357 220.242 299.302C185.96 297.984 142.449 267.658 143.767 210.961C145.086 154.265 176.73 118.665 222.878 117.346C232.548 116.907 255.579 119.984 270.345 135.806Z
           M228.152 159.539C241.337 159.979 267.707 170.087 267.707 207.006C267.707 243.925 241.337 255.791 228.152 257.11C214.967 257.11 191.233 246.562 191.233 207.006C191.233 167.428 216.285 159.539 228.152 159.539Z
           M80.4775 61.9686C81.3565 55.8155 87.0701 43.5093 102.892 43.5093C118.715 43.5093 124.428 55.8155 125.307 61.9686V246.562C125.307 263.702 112.649 298.248 62.0182 299.302C11.387 300.357 0.48718 275.13 1.36619 262.384C1.80607 255.352 6.11397 241.287 19.8266 241.287C36.9674 249.199 68.3482 265.548 77.8415 241.287L80.4775 61.9686Z
           M333.635 67.2427C329.679 67.2427 321.768 64.8693 321.768 55.376C321.768 45.8826 329.679 43.5093 333.635 43.5093C337.59 43.5093 345.501 45.8826 345.501 55.376C345.501 64.8693 337.59 67.2427 333.635 67.2427Z"
        fill="none"
        stroke="black"
        strokeWidth={2.63704}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
                    <div className="rating-social">
                            <p>2.7/5 <FaStar className="fastarted-1"/></p>
                            <p>400+ facebook</p>
                    </div>
                   </div>
               </div>
              {/* <li><span>2.7/5 ★</span><small>400+ Google</small></li>
              <li><span>2.7/5 ★</span><small>400+ facebook</small></li> */}
              
            </ul>
          </div>
        </div>

        {/* RIGHT: hero image + floating badges */}
        <div className="hero-right">
          <div className="hero-frame">
            {/* <img src={} alt="Student" className="hero-person" /> */}

            <div className="badge badge-price">
              <div className="badge-inner">₹2500 <small>Per Month</small></div>
            </div>

            <div className="badge badge-no-online">
              <div className="badge-inner">NO <small>Online Classes</small></div>
            </div>

            <div className="badge badge-placement">
              <div className="badge-inner">100% <small>Placement Support</small></div>
            </div>

            <div className="badge badge-duration">
              <div className="badge-inner">4 Months <small>Duration</small></div>
            </div>

            <div className="badge badge-free">
              <div className="badge-free-inner">FREE IT TRAINING</div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM stats bar */}

        <section className="stats-bar">
            <div className="stats container">
            {studentStats.map((item) => (
            <div key={item.id} className="stat-card">
              <div className="stat-icon">{item.icon}</div>
                <div className="stat-flex">
                  
                <div className="stat-num">{item.number}</div>
                <div className="stat-sub">{item.label}</div>
                </div>
                <div className="stat-line" ></div>
                
            </div>
            ))}
            </div>
         </section>

    </section>
    {/* ------------------------- */}
    <Placement/>
    {/* projects */}
  <section className="project-section">
      <h2 className="project-heading">
        Real <span className="highlight">Projects.</span> Real Skills.
      </h2>

      <p className="project-sub">
        See how our offline approach helps you learn better and get hired faster. See how our offline approach helps you learn better and get hired faster.
      </p>

      <div className="project-grid">
        {projectData.map((item) => (
          <article className="project-card" key={item.id}>
            {/* green corner shapes behind the image */}
            <div className="corner left-corner" aria-hidden="true"></div>
            <div className="corner right-corner" aria-hidden="true"></div>

            <div className="project-img-wrap">
              <img src={item.img} alt={item.title} className="project-img" />
              <div className="img-overlay">
                {/* Play icon (SVG) */}
                <svg className="play-icon" viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
                  <circle cx="12" cy="12" r="12" fill="rgba(217, 217, 217, 0.58)"/>
                  <path d="M10 8l6 4-6 4V8z" style={{borderRadius:'100%',backgroundColor:'#fff',}} fill="#fff" />
                </svg>
                {/* <div className="overlay-text">Student Project Review</div> */}
              </div>
            </div>

            <h3 className="proj-title">{item.title}</h3>
            <div className="proj-tech">{item.tech}</div>
          </article>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: '30px',marginBottom:'30px'}}>
        <button className="view-btn">View All Student Projects</button>
      </div>
    </section>
    {/* ----------- */}
    <Reviews/>
    {/* STUDENTS PREFER */}
        <section className="why-students-section">
      <div className="section-heading">
        <h2>
          why <span style={{backgroundColor:'rgba(174, 232, 108, 1)',borderRadius:'95px',}}>students prefer code99</span> it academy
        </h2>
      </div>

      <p className="section-description">
        See how our offline approach helps you learn better and get hired faster.
      </p>
        
      <div className="features-grid">
        
        {features.map((feature, index) => (
          <article className="project-card hover-card" key={feature.id}>
              {/* green corner shapes behind the image */}
              <div className="corner left-corner-1 dish" aria-hidden="true"></div>
              
            < div key={index} className="feature-card">
              {/* decorative corners */}
              {/* <div className="corner corner-top-left" aria-hidden="true"></div>
              <div className="corner corner-bottom-right" aria-hidden="true"></div> */}

              <div className="feature-icon hover-lite">{feature.icon}</div>
              <h3 className="feature-title hover-lite">{feature.title}</h3>
              <p className="feature-description hover-lite">{feature.description}</p>
            </div>  
            <div className="corner rigth-corner-1 dish" aria-hidden="true"></div>
          </article>
        ))}
      </div>
    </section>
    {/* ----------------------------- */}
    <secttion>

    </secttion>
    </>
    
  );
}
