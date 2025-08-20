import React, { useRef, useEffect } from 'react';
import Banner1 from '../assets/images/Banner1.jpg';
import Banner2 from '../assets/images/Banner2.jpg';
import Banner3 from '../assets/images/Banner3.jpg';
import { IoMdArrowRoundBack, IoMdArrowRoundForward } from "react-icons/io";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import SliderCont from './SliderCont';

const data = [
  {
    Image: Banner1,
    Icon1: <IoMdArrowRoundBack />,
    Icon2: <IoMdArrowRoundForward />,
    subTitle: '1/3 Baseline Grounds'
  },
  {
    Image: Banner2,
    Icon1: <IoMdArrowRoundBack />,
    Icon2: <IoMdArrowRoundForward />,
    subTitle: '2/3 Cricket Grounds'
  },
  {
    Image: Banner3,
    Icon1: <IoMdArrowRoundBack />,
    Icon2: <IoMdArrowRoundForward />,
    subTitle: '3/3 Basketball Grounds'
  }
];

const Sliders = () => {
  const sliderRef = useRef(null);
  
  const autoSlideInterval = 3000; 
  let autoSlideTimer;
  
  const next = () => {
    sliderRef.current.slickNext();
    resetAutoSlide();
  };
  
  const previous = () => {
    sliderRef.current.slickPrev();
    resetAutoSlide();
  };

  const startAutoSlide = () => {
    autoSlideTimer = setInterval(() => {
      sliderRef.current.slickNext();
    }, autoSlideInterval);
  };

  const resetAutoSlide = () => {
    clearInterval(autoSlideTimer);
    startAutoSlide();
  };

  useEffect(() => {
    startAutoSlide();
    return () => clearInterval(autoSlideTimer); 
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
    pauseOnHover: true,
    pauseOnFocus: true
  };

  return (
    <div className='w-full relative group'>
      <Slider 
        ref={sliderRef} 
        {...settings}
        onSwipe={resetAutoSlide} 
      >
        {data.map((item, index) => (
          <div key={index} className='rounded-xl flex flex-col justify-center items-center relative'>
            <div>
              <img 
                src={item.Image}
                className='w-full rounded-b-[30px] lg:h-[100vh]  object-cover lg:w-full md:w-full md:h-[60vh]'
                alt={`Slide ${index + 1}`}
              />
            </div>

            <div className='flex gap-4 sm:gap24 items-center justify-center absolute bottom-2 right-28 lg:bottom-16 lg:right-8 md:bottom-8 md:right-60'>
              <div
                className='cursor-pointer bg-white p-1 text-[6px] sm:text-xl sm:p-2 rounded-full text-gray-700 hover:bg-amber-100 hover:shadow-amber-950 transition-all duration-300 z-10'
                onClick={previous}
              >
                {item.Icon1}
              </div>

              <p className='text-[10px] sm:text-[20px] text-amber-200 font-medium text-center shadow-cyan-900'>
                {item.subTitle}
              </p>

              <div
                className='cursor-pointer bg-gray-700 p-1 text-[6px] sm:text-xl sm:p-2 rounded-full text-white hover:bg-gray-500 hover:shadow-amber-950 transition-all duration-300 z-10'
                onClick={next}
              >
                {item.Icon2}
              </div>
            </div>
          </div>
        ))}
      </Slider>
      <SliderCont/>
    </div>
  );
};

export default Sliders;