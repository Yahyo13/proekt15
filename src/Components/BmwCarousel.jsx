import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './BmwCarousel.css';

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function App() {
  return (
    <>
   
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 1500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        

        <SwiperSlide>
          <div className="bannerb1">
            <div className="infoa"> <br />
            <h1 >Last Chance!</h1>
              <h2 style={{color:`white`}}>ONE OF THE BEST SELLERS!</h2>
              <h2 style={{color:`white`}}>The BMW M3</h2>
              <h1><span>SAVE 5%</span></h1>
            
            </div>

          </div>
        </SwiperSlide>

        <SwiperSlide>

          <div className="bannerb2">

          
            <div className="infoa"> <br />
            <h1 >Last Chance!</h1>
              <h2 style={{color:`white`}}>ONE OF THE BEST SELLERS!</h2>
              <h2 style={{color:`white`}}>The Audi A6</h2>
              <h1><span>SAVE 5%</span></h1>
              
            </div>

          </div>

       
        </SwiperSlide>




        <SwiperSlide>
          <div className="bannerb3">

            <div className="infoa" >

              <h1 style={{color:`white`}}>Last Chance!</h1>
              <h2 style={{color:`white`}}>ONE OF THE BEST SELLERS!</h2>
              <h2 style={{color:`white`}}>Mercedes-Benz A-Class Sedan</h2>
              <h1><span>SAVE 15%</span></h1>
              
            </div>

          </div>
        </SwiperSlide>
      </Swiper>
    </>
  );
}
