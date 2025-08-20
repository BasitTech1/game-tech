import React from 'react'
import BannerService from '../assets/Images/ServiceBanner.jpg'
import { LuBookAudio } from "react-icons/lu";
import { MdOutlineModelTraining } from "react-icons/md";
import { TbTimelineEventFilled } from "react-icons/tb";
import { MdOutlineSportsCricket } from "react-icons/md";

const ServiceItem = () => {
    return (
        <div className='mt-10 lg:mt-30 md:mt-20 relative '>
            <div className='w-full '>
                <img src={BannerService} className='w-full h-50vh lg:w-[1515px] md:w-[900px] lg:h-[100vh] md:h-[70vh] object-cover' />
            </div>

            <div className='font-medium absolute top-5 lg:top-20 md:top-10 lg:px-10 md:px-5'>
                <button className='bg-gray-200 py-1 px-2 lg:py-2 lg:px-4 md:py-2 md:px-4 rounded-2xl text-[8px] lg:text-[14px] md:text-[14px] cursor-pointer hover:bg-gray-400 transition-all'>Service</button>
                <button className='ml-65 lg:ml-[1200px] md:ml-[500px] bg-green-600 text-white py-1 px-2 lg:py-2 lg:px-4 md:py-2 md:px-4 rounded-2xl text-[8px] lg:text-[14px] md:text-[14px] cursor-pointer hover:bg-green-800 transition-all mt-0'>View all Service</button>
            </div>

            <div className='absolute top-20 lg:top-60 md:top-40 ml-2 lg:ml-12 md:ml-6'>
                <h1 className='text-[14px] lg:text-6xl md:text-5xl font-bold text-white'>Fuel Your Passion with our Full <br /> service Experience</h1>
                <p className='mt-2 w-[100%] lg:w-[50%] md:w-[100%] text-[10px] lg:text-[16px] md:text-[16px] text-gray-400 leading-3 md:leading-5'>
                    We are more than just a platform - we are a community buily for athletes, trainers, event organizers, and sports enthusiasts. Our mission is to make access to sports easier, more organized, and more exciting than ever before.
                </p>
            </div>

            <div className='absolute p-5 lg:p-12 md:p-8 top-39 lg:top-105 md:top-90 flex items-center justify-between lg:justify-center md:justify-center gap-3 lg:gap-4 md:gap-2'>
                <div className='bg-white p-2 lg:p-7 md:p-5 w-[20%] lg:w-[35%] md:w-[45%] rounded-[6px] lg:rounded-2xl md:rounded-2xl flex flex-col gap-2 lg:gap-4 md:gap-4 cursor-pointer hover:bg-gray-300 transition-all'>
                    <div className='bg-gray-400 w-5 lg:w-10 md:w-10 text-[7px] lg:text-2xl md:text-2xl p-2 rounded-[10px] text-white'>
                        <LuBookAudio />
                    </div>
                    <div className='flex flex-col gap-1 lg:gap-3 md:gap-3'>
                        <h1 className='text-[6px] lg:text-2xl md:text-xl font-bold'>Slot Booking</h1>
                        <p className='text-[5px] lg:text-[14px] md:text-[13px] text-gray-400'>Book training sessions, events, gym hours, or personal coaching.</p>
                    </div>
                </div>
                <div className='bg-white p-2 lg:p-7 md:p-5 w-[20%] lg:w-[35%] md:w-[45%] rounded-[6px] lg:rounded-2xl md:rounded-2xl flex flex-col gap-2 lg:gap-4 md:gap-4 cursor-pointer hover:bg-gray-300 transition-all'>
                    <div className='bg-gray-400 w-5 lg:w-10 md:w-10 text-[7px] lg:text-2xl md:text-2xl p-2 rounded-[10px] text-white'>
                        <MdOutlineModelTraining />
                    </div>
                    <div className='flex flex-col gap-1 lg:gap-3 md:gap-3'>
                        <h1 className='text-[6px] lg:text-2xl md:text-[14px] font-bold'>Training Sessions</h1>
                        <p className='text-[5px] lg:text-[14px] md:text-[13px] text-gray-400'>Level up your game or start your fitness journey with our expery-led training.</p>
                    </div>
                </div>
                <div className='bg-white p-2 lg:p-7 md:p-5 w-[20%] lg:w-[35%] md:w-[45%] rounded-[6px] lg:rounded-2xl md:rounded-2xl flex flex-col gap-2 lg:gap-4 md:gap-4 cursor-pointer hover:bg-gray-300 transition-all'>
                    <div className='bg-gray-400 w-5 lg:w-10 md:w-10 text-[7px] lg:text-2xl md:text-2xl p-2 rounded-[10px] text-white'>
                        <TbTimelineEventFilled />
                    </div>
                    <div className='flex flex-col gap-1 lg:gap-3 md:gap-3'>
                        <h1 className='text-[5px] lg:text-2xl md:text-[14px] font-bold'>Event Management</h1>
                        <p className='text-[6px] lg:text-[14px] md:text-[13px] text-gray-400'>Planning a sports tournament, fitness workshop, or wellness event?</p>
                    </div>
                </div>
                <div className='bg-white p-2 lg:p-7 md:p-5 w-[20%] lg:w-[35%] md:w-[45%] rounded-[6px] lg:rounded-2xl md:rounded-2xl flex flex-col gap-2 lg:gap-4 md:gap-4 cursor-pointer hover:bg-gray-300 transition-all'>
                    <div className='bg-gray-400 w-5 lg:w-10 md:w-10 text-[7px] lg:text-2xl md:text-2xl p-2 rounded-[10px] text-white'>
                        <MdOutlineSportsCricket />
                    </div>
                    <div className='flex flex-col gap-1 lg:gap-3 md:gap-3'>
                        <h1 className='text-[5px] lg:text-2xl md:text-[14px] font-bold'>Sports Online Shop</h1>
                        <p className='text-[6px] lg:text-[14px] md:text-[14px] text-gray-400'>Find the best sportswear, fitness gear, and accessories.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ServiceItem
