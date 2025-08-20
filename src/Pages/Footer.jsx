import React from 'react'
import { GrLinkNext } from "react-icons/gr";

const Footer = () => {
    return (
        <div className='bg-green-700 mt-5 lg:mt-10 md:mt-6'>
            <div className='flex flex-col items-center lg:flex-row md:flex-row lg:justify-between md:justify-between py-2 lg:px-18 md:px-8 text-white'>
                <div className='flex flex-col items-center justify-center'>
                    <div className='mt-8 p-2 lg:mt-6 md:mt-6 flex flex-col items-center justify-center lg:ml-[-28px]'>
                        <h1 className='lg:text-2xl md:text-xl font-semibold lg:ml-[-50px]'>Get Exclusive Updates Offers</h1>
                        <p className=' text-center lg:text-left lg:text-[12px] md:text-[8px] text-gray-300'>Be the first to know about upcoming training sessions, special events,</p>
                    </div>
                    <div className='flex items-center bg-green-500 py-2 px-4 rounded-full lg:mt-8 md:mt-2 gap-12 lg:gap-38 md:gap-10 lg:w-[100%] md:w-[71%] lg:ml-[-50px] md:ml-[-60px]'>
                        <input type="text" placeholder='Enter your email Address...' className='text-black outline-none border-none lg:text-[13px] md:text-[9px]' />
                        <p className='bg-green-800 p-2 rounded-full cursor-pointer hover:bg-green-900'><GrLinkNext /></p>
                    </div>
                </div>
                <div className='md:ml-[-145px]'>
                    <div className='mt-4 mb-4 lg:mb-0 md:mt-2 lg:leading-6 md:leading-4'>
                        <p className='lg:text-[12px] md:text-[10px] text-gray-300 font-semibold'>Have a Question or Feedback?</p>
                        <h1 className='lg:text-2xl md:text-[14px] font-semibold'>hello@game.com</h1>
                    </div>
                    <div className='lg:mt-6 md:mt-3'>
                        <p className='lg:text-[12px] md:text-[10px] text-gray-300 font-semibold'>Give us a call</p>
                        <h1 className='lg:text-2xl md:text-[14px] font-semibold'>+1 (625) 1256321
                        </h1>
                    </div>
                </div>
                <div className='mt-4 mb-4 lg:mb-0 ml-[-17%] lg:leading-7 md:leading-5'>
                    <h1 className='lg:text-2xl md:text-xl font-semibold'>Facilities</h1>
                    <p className='lg:text-[15px] md:text-[13px] text-gray-300 font-medium cursor-pointer'>Tennis Courts</p>
                    <p className='lg:text-[15px] md:text-[13px] text-gray-300 font-medium cursor-pointer'>Basketball Courts</p>
                    <p className='lg:text-[15px] md:text-[13px] text-gray-300 font-medium cursor-pointer'>Swimming Pool</p>
                    <p className='lg:text-[15px] md:text-[13px] text-gray-300 font-medium cursor-pointer'>Gym & Fitness Center</p>
                </div>
                <div className='mt-4 mb-4 lg:mb-0 ml-[-24%] md:ml-[-112px] lg:leading-7 md:leading-5'>
                    <h1 className='lg:text-2xl md:text-xll font-semibold'>Support</h1>
                    <p className='lg:text-[15px] md:text-[13px] text-gray-300 font-medium cursor-pointer'>FAQ's</p>
                    <p className='lg:text-[15px] md:text-[13px] text-gray-300 font-medium cursor-pointer'>Contact Us</p>
                    <p className='lg:text-[15px] md:text-[13px] text-gray-300 font-medium cursor-pointer'>Help Center</p>
                    <p className='lg:text-[15px] md:text-[13px] text-gray-300 font-medium cursor-pointer'>Live Chat Support</p>
                </div>
            </div>
            <hr className='h-2 text-gray-500 mt--5 lg:mt-12 md:mt-8' />
            <div className='flex items-center justify-between px-8 lg:px-18 md:px-10 lg:py-0 text-gray-400 font-medium text-[10px] lg:text-[15px] md:text-[13px] font-poppins cursor-pointer'>
                <div>
                    <h1>Riverside Game@2025 All right reserved</h1>
                </div>
                <div className='flex gap-4'>
                    <p>Privacy & Policy</p>
                    <p>Terms & onditions</p>
                </div>
            </div>
        </div>
    )
}

export default Footer
