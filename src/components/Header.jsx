import React from 'react'
import Logo from '../assets/Images/Logo-01.png'
import { IoSearch } from "react-icons/io5";
import { MdCall } from "react-icons/md";

const Header = () => {
    return (
        <div className='flex items-center justify-between px-4 sm:px-6 w-full absolute z-12'>
            <div className='flex-shrink-0 mr-4 sm:mr-8'>
                <img src={Logo} className='w-20 sm:w-24 md:w-32 lg:w-40' />
            </div>

            <div className='hidden md:flex flex-1 max-w-2xl'>
                <ul className='flex items-center justify-center gap-2 md:gap-3 lg:gap-5 w-full'>
                    <li className='text-white backdrop-brightness-75 py-1 px-3 md:py-2 md:px-4 lg:px-6 rounded-xl text-sm md:text-base cursor-pointer hover:backdrop-brightness-50'><a href="Home">Home</a></li>
                    <li className='text-white backdrop-brightness-75 py-1 px-3 md:py-2 md:px-4 lg:px-6 rounded-xl text-sm md:text-base cursor-pointer hover:backdrop-brightness-50'><a href="/About">About</a></li>
                    <li className='text-white backdrop-brightness-75 py-1 px-3 md:py-2 md:px-4 lg:px-6 rounded-xl text-sm md:text-base cursor-pointer hover:backdrop-brightness-50'><a href="#">Service</a></li>
                    <li className='text-white backdrop-brightness-75 py-1 px-3 md:py-2 md:px-4 lg:px-6 rounded-xl text-sm md:text-base cursor-pointer hover:backdrop-brightness-50'><a href="#">Court</a></li>
                    <li className='text-white backdrop-brightness-75 py-1 px-3 md:py-2 md:px-4 lg:px-6 rounded-xl text-sm md:text-base cursor-pointer hover:backdrop-brightness-50'><a href="#">Shop</a></li>
                </ul>
            </div>

            <div className='flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 ml-auto'>
                <div className='hidden sm:flex items-center gap-1 cursor-pointer backdrop-brightness-75 text-white py-1 px-3 sm:py-1.5 sm:px-4 rounded-xl'>
                    <div className='text-xs sm:text-sm md:text-base whitespace-nowrap'>
                        Search here..
                    </div>
                    <div className='bg-white text-black p-1 rounded-xl'>
                        <IoSearch size={14} className="sm:w-4" />
                    </div>
                </div>
                <div className='flex items-center gap-1 sm:gap-2 cursor-pointer bg-white py-1 px-3 sm:py-1.5 sm:px-4 rounded-xl'>
                    <div className='text-xs sm:text-sm md:text-base font-medium whitespace-nowrap'>Contact</div>
                    <div className='bg-[#008000] p-1 text-white rounded-xl'>
                        <MdCall size={14} className="sm:w-4" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header