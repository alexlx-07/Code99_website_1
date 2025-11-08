import React from 'react';
import './reviews.css';
// import Zoho from 'image/Zoho.png'
import Zoho from '../image/zoho.png';
import Accenture from '../image/accenture.png';
import Myntra from '../image/myntra.png';
import Amazon from '../image/amazon.png';
import Cognizant from '../image/cognizant.png';
import Shopee from '../image/Shopee.png';
 import {FaStar} from "react-icons/fa";
export default function reviews() {
    const testimonials = [
    {
      id: 1,
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80&auto=format&fit=crop",
      text:
        "The transparency is amazing. They clearly show where the ₹2500 goes — no hidden costs.",
      name: "Kiran",
      role: "Full Stack Intern",
      
    },
    {
      id: 2,
      avatar:
        "https://images.unsplash.com/photo-1545996124-1b0f6c3d5c2f?w=200&q=80&auto=format&fit=crop",
      text:
        "I got placed after finishing my Django project. The best affordable learning place ever!",
      name: "Priya",
      role: "Backend Developer",
    },
    {
      id: 3,
      avatar:
        "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=200&q=80&auto=format&fit=crop",
      text:
        "The transparency is amazing. They clearly show where the ₹2500 goes — no hidden costs.",
      name: "Kiran",
      role: "Full Stack Intern",
    },
    {
      id: 4,
      avatar:
        "https://images.unsplash.com/photo-1545996124-1b0f6c3d5c2f?w=200&q=80&auto=format&fit=crop",
      text:
        "I got placed after finishing my Django project. The best affordable learning place ever!",
      name: "Priya",
      role: "Backend Developer",
    },
    {
      id: 5,
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80&auto=format&fit=crop",
      text:
        "The transparency is amazing. They clearly show where the ₹2500 goes — no hidden costs.",
      name: "Kiran",
      role: "Full Stack Intern",
    },
  ];

  const partners = [
    { id: 1, name: "Amazon", logo: Zoho },
    { id: 2, name: "TCS", logo: Shopee },
    { id: 3, name: "Zoho", logo: Accenture },
    { id: 4, name: "Flipkart", logo: Amazon },
    { id: 5, name: "Shopee", logo: Myntra },
    { id: 6, name: "Myntra", logo: Cognizant },
    { id: 7, name: "Accenture", logo: Accenture },
    { id: 8, name: "Cognizant", logo: Amazon },
  ];
    // Duplicate partners to create seamless marquee
  const marqueeList = [...partners, ...partners];
  return (
          <div className="tp-root">
      <section className="tp-hero">
        <div className="tp-hero-inner">
          <h2 className="tp-title">WHAT OUR OFFLINE STUDENTS SAY</h2>
          <p className="tp-sub">
            See how our offline approach helps you learn better and get hired faster. See how our offline
            approach helps you learn better and get hired faster.
          </p>

          <div className="tp-cards">
            {testimonials.map((t) => (
              <div key={t.id} className="tp-card">
                {/* gradient circular behind avatar */}
                <div className="tp-avatar-bg" />
                <img src={t.avatar} alt={t.name} className="tp-avatar" />

                <div className="tp-rating">
                  <div className="tp-stars">
                    {/* using star image files, 5 stars */}
                    {[1, 2, 3, 4, 5].map((s) => (
                      <FaStar className='fastarted' />
                      // <img key={s} src={<FaStar/>} alt="star" className="tp-star-img" />
                    ))}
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
                  </div>
                  {/* <img src={googleImg} alt="G" className="tp-google" /> */}
                </div>

                <p className="tp-text">{t.text}</p>
                <p className="tp-author">
                  {t.name}, <span>{t.role}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="tp-dots">
            <div className="tp-dot-large" />
            <div className="tp-dot" />
            <div className="tp-dot" />
          </div>
        </div>

        {/* decorative faint star like shape */}
        <svg className="tp-deco" viewBox="0 0 100 100" aria-hidden>
          <g fill="#ffffff">
            <path d="M50 5 L61 39 H98 L67 60 L78 95 L50 75 L22 95 L33 60 L2 39 H39 Z" />
          </g>
        </svg>
      </section>

      <section className="tp-partners">
        <h3 className="tp-part-title">Our <span>Hiring Partners</span></h3>

        <div className="tp-marquee-viewport" aria-hidden>
          <div className="tp-marquee">
            {marqueeList.map((p, idx) => (
              <div key={idx} className="tp-part-item">
                <img src={p.logo} alt={p.name} />
              </div>
            ))}
          </div>
        </div>
        <div className="tp-marquee-viewport" aria-hidden>
          <div className="tp-marquee-1">
            {marqueeList.map((p, idx) => (
              <div key={idx} className="tp-part-item">
                <img src={p.logo} alt={p.name} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
