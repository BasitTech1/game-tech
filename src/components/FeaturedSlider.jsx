import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import FeatureImg1 from '../assets/Images/FeaturedImg1.jpg'
import FeatureImg2 from '../assets/Images/FeaturedImg2.jpg'
import FeatureImg3 from '../assets/Images/FeaturedImg3.jpg'
import FeatureImg4 from '../assets/Images/FeaturedImg4.jpg'
import FeatureImg5 from '../assets/Images/FeaturedImg5.jpg'
import FeatureImg6 from '../assets/Images/FeaturedImg6.jpg'
import { FaStar } from "react-icons/fa";
import { TbCalendarTime } from "react-icons/tb";
import { BiTime } from "react-icons/bi";
import { IoIosArrowBack } from "react-icons/io";
import { MdNavigateNext } from "react-icons/md";

const data = [
    {
        Image: FeatureImg1,
        StarIcon: FaStar,
        Rating: 4.5,
        Button1: 'Hard Court',
        Title: 'Grand slam Arena, Downtown',
        Para: 'We are more than just a platform - we are a community built for athletes, trainers, event organizers, and sports enthusiasts.',
        DayIcon: TbCalendarTime,
        DayPara: 'Open 7 days a week',
        TimeIcon: BiTime,
        TimePara: '5 AM to 10 PM',
        Price: '$10.32',
        PriceTime: 'Per hour',
        Button2: 'View Details'
    },
    {
        Image: FeatureImg2,
        StarIcon: FaStar,
        Rating: 4.5,
        Button1: 'Hard Court',
        Title: 'Premier Basketball Grounds',
        Para: 'Welcome to premier Basketball Grounds - where passion meets performance event organizers, and sports enthusiasts.',
        DayIcon: TbCalendarTime,
        DayPara: 'Open 7 days a week',
        TimeIcon: BiTime,
        TimePara: '5 AM to 10 PM',
        Price: '$10.32',
        PriceTime: 'Per hour',
        Button2: 'View Details'
    },
    {
        Image: FeatureImg3,
        StarIcon: FaStar,
        Rating: 4.5,
        Button1: 'Hard Court',
        Title: 'Premium Tennis Ground',
        Para: 'We are more than just a platform - we are a community built for athletes, trainers, event organizers, and sports enthusiasts.',
        DayIcon: TbCalendarTime,
        DayPara: 'Open 7 days a week',
        TimeIcon: BiTime,
        TimePara: '5 AM to 10 PM',
        Price: '$10.32',
        PriceTime: 'Per hour',
        Button2: 'View Details'
    },
    {
        Image: FeatureImg4,
        StarIcon: FaStar,
        Rating: 4.5,
        Button1: 'Hard Court',
        Title: 'Grand Soccer Field Arena',
        Para: 'We are more than just a platform - we are a community built for athletes, trainers, event organizers, and sports enthusiasts.',
        DayIcon: TbCalendarTime,
        DayPara: 'Open 7 days a week',
        TimeIcon: BiTime,
        TimePara: '5 AM to 10 PM',
        Price: '$10.32',
        PriceTime: 'Per hour',
        Button2: 'View Details'
    },
    {
        Image: FeatureImg5,
        StarIcon: FaStar,
        Rating: 4.5,
        Button1: 'Hard Court',
        Title: 'Baseball World',
        Para: 'We are more than just a platform - we are a community built for athletes, trainers, event organizers, and sports enthusiasts.',
        DayIcon: TbCalendarTime,
        DayPara: 'Open 7 days a week',
        TimeIcon: BiTime,
        TimePara: '5 AM to 10 PM',
        Price: '$10.32',
        PriceTime: 'Per hour',
        Button2: 'View Details'
    },
    {
        Image: FeatureImg6,
        StarIcon: FaStar,
        Rating: 4.5,
        Button1: 'Hard Court',
        Title: 'Hockey Friendly Game',
        Para: 'We are more than just a platform - we are a community built for athletes, trainers, event organizers, and sports enthusiasts.',
        DayIcon: TbCalendarTime,
        DayPara: 'Open 7 days a week',
        TimeIcon: BiTime,
        TimePara: '5 AM to 10 PM',
        Price: '$10.32',
        PriceTime: 'Per hour',
        Button2: 'View Details'
    }
];

const FeaturedSlider = () => {
    const sliderRef = useRef();
    const next = () => {
        sliderRef.current.slickNext();
    };

    const previous = () => {
        sliderRef.current.slickPrev();
    };
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1
    };
    return (
        <div className="ml-1 lg:ml-10 md:ml-5">
            <div className='flex items-center gap-2 lg:gap-10 md:gap-2 absolute z-9 top-[132px] lg:top-[27%] md:top-[26%] left-76 lg:left-[87%] md:left-[82%]'>
                <div className='bg-gray-400 p-2 lg:p-3 md:p-3 rounded-full text-[10px] lg:text-[18px] md:text-[18px] cursor-pointer' onClick={previous}>
                    <IoIosArrowBack />
                </div>
                <div className='bg-gray-400 p-2 lg:p-3 md:p-3 rounded-full text-[10px] lg:text-[18px] md:text-[18px] cursor-pointer' onClick={next}>
                    <MdNavigateNext />
                </div>
            </div>
            <Slider {...settings} ref={sliderRef} >
                {data.map((item, index) => (
                    <div key={index} className="bg-gray-100 rounded-3xl w-[100%] lg:w-[40%] md:w-[30%] relative px-1">
                        <div className='p-2 lg:p-6'>
                            <img src={item.Image} className='rounded-3xl w-[100%] h-[20vh] lg:h-[55vh] md:h-[25vh] object-cover' />
                        </div>
                        <div className='absolute top-12'>
                            <div className='absolute top-[-19px] text-[5px] lg:text-[14px] md:text-[13px] left-20 lg:left-9 md:left-9 bg-white flex items-center lg:gap-4 md:gap-2 px-1 lg:py-2 lg:px-3 rounded-full font-bold'>
                                <item.StarIcon className='text-yellow-500' />
                                {item.Rating}
                            </div>
                            <div className='absolute top-[80px] lg:top-80 md:top-39 text-[4px] lg:text-[12px] md:text-[13px] left-4 lg:left-80 md:left-28 w-8 lg:w-20 md:w-20 rounded-full bg-white p-1 lg:p-2 font-semibold'>
                                {item.Button1}
                            </div>
                        </div>
                        <div className='py-0 px-4 lg:py-2 lg:px-6'>
                            <div className='font-bold text-[8px] lg:text-2xl md:text-xl md:leading-5'>{item.Title}</div>
                            <div className='leading-2 lg:leading-5 md:leading-6 text-[6px] lg:text-[18px] md:text-[14px] text-gray-500'>{item.Para}</div>
                        </div>
                        <div className='flex flex-col ml-2 justify-start py-0 px-2 lg:py-2 lg:px-6 lg:flex-row md:flex-row md:gap-2 items-left lg:items-center lg:justify-between'>
                            <div className='flex items-center gap-2 lg:gap-3 md:gap-1 lg:text-xl text-[6px] lg:text-[18px] md:text-[10px] font-medium'>
                                <item.DayIcon />
                                {item.DayPara}
                            </div>
                            <div className='flex items-center gap-2 lg:gap-3 md:gap-1 lg:text-xl text-[6px] lg:text-[18px] md:text-[10px] font-medium'>
                                <item.TimeIcon />
                                {item.TimePara}
                            </div>
                        </div>
                        <div className='py-0 px-2 ml-2 lg:py-5 md:py-2 lg:px-6 flex flex-col items-start lg:flex-row md:flex-row md:gap-4 lg:items-center lg:justify-between '>
                            <div className='flex items-center gap-1'>
                                <h1 className='text-[8px] lg:text-3xl md:text-xl font-bold'>{item.Price}</h1>
                                <p className='mt-1 text-[6px] md:text-[10px] text-gray-500'>{item.PriceTime}</p>
                            </div>
                            <div className='bg-green-700 text-[4px] lg:text-[12px] md:text-[8px] py-1 px-2 lg:py-3 lg:px-4 rounded-full text-white font-semibold cursor-pointer hover:bg-green-600 transition-all'>
                                {item.Button2}
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default FeaturedSlider;