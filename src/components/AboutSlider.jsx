import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import AboImg1 from '../assets/Images/AboutImg1.jpg';
import AboImg2 from '../assets/Images/AboutImg2.jpg';
import AboImg3 from '../assets/Images/AboutImg3.jpg';
import AboImg4 from '../assets/Images/AboutImg4.jpg';
import AboImg5 from '../assets/Images/AboutImg5.jpg';
import { MdArrowOutward } from "react-icons/md";

const data = [
    {
        Image: AboImg1,
        Title: 'Our mission is to make access to sports easier, more organized and more than ever',
        Icon: <MdArrowOutward />,
        button: 'Outdoor'
    },
    {
        Image: AboImg2,
        Title: 'Our mission is to make access to sports easier, more organized and more than ever',
        Icon: <MdArrowOutward />,
        button: 'Indoor'
    },
    {
        Image: AboImg3,
        Title: 'Our mission is to make access to sports easier, more organized and more than ever',
        Icon: <MdArrowOutward />,
        button: 'Swimining'
    },
    {
        Image: AboImg4,
        Title: 'Our mission is to make access to sports easier, more organized and more than ever',
        Icon: <MdArrowOutward />,
        button: 'Javlin'
    },
    {
        Image: AboImg5,
        Title: 'Our mission is to make access to sports easier, more organized and more than ever',
        Icon: <MdArrowOutward />,
        button: 'Volley'
    }
]

const AboutSlider = () => {
    return (
        <div>
            <div className='flex flex-col lg:flex-row md:flex-row lg:h-[50vh] md:h-[30vh] lg:pt-5 md:pt-2 gap-8 lg:gap-10 md:gap-3'>
                {
                    data.map((item, index) => {
                        return (
                            <div key={index} className='relative'>
                                <div>
                                    <img src={item.Image} className='w-[100%] lg:w-[100%] md:w-[400px] lg:h-[40vh] md:h-[20vh] object-cover lg:rounded-4xl md:rounded-2xl hover:shadow-2xl transition-all cursor-pointer' />
                                </div>

                                <div className='leading-5 font-bold text-[20px] lg:text-[14px] md:text-[9px] lg:leading-4 md:leading-3 absolute top-[60%] lg:top-[60%] md:top-[50%] left-2 lg:left-5 md:left-2 lg:w-[80%] md:w-[80%]  text-blue-50 '>
                                    {item.Title}
                                </div>
                                <div className='flex items-center gap-55 lg:gap-25 md:gap-10 p-4 lg:p-5 md:p-2 absolute top-0'>
                                    <div className='font-semibold bg-gray-300 text-[10px] p-2 lg:text-xl lg:p-2 md:p-1 rounded-full hover:bg-gray-500 hover:text-gray-50 transition-all cursor-pointer lg:text-[13px] md:text-[8px]'>{item.button}</div>
                                    <div className='bg-gray-300 text-[10px] p-2 lg:text-xl lg:p-2 md:p-1 rounded-full hover:bg-gray-500 hover:text-gray-50 transition-all cursor-pointer md:text-[10px]'>{item.Icon}</div>
                                </div>
                            </div >
                        )
                    })
                }
            </div>
        </div>
    )
}

export default AboutSlider
