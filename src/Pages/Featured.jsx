import React from 'react'
import FeaturedSlider from '../components/FeaturedSlider';

const Featured = () => {
    return (
        <div className='p-4 mt-0 lg:p-8 md:p-4 md:mt-6 font-poppins relative'>
            <div className='flex flex-col items-center justify-center gap-5 lg:gap-4 md:gap-2'>
                <button className='text-[14px] lg:text-[18px] md:text-[18px] font-bold text-gray-600 cursor-pointer bg-gray-300 py-2 px-4 rounded-full transition-all'>Featured Courts</button>
                <h1 className='text-center text-[16px] lg:text-6xl md:text-4xl font-bold lg:leading-[70px] md:leading[40px]'>Discover top tennis courts with great <br /> facilities and prime locations.</h1>
            </div>

            <div className='p-4 lg:p-20 md:p-15 flex items-center justify-start'>
                <div className='flex items-center justify-center gap-2 lg:gap-20 md:gap-3'>
                    <button className='bg-green-900 py-1 px-3 lg:py-2 lg:px-4 md:py-2 md:px-4 font-semibold rounded-2xl text-white text-[6px] lg:text-[16px] md:text-[15px] cursor-pointer hover:bg-green-700 transition-all'>All Courts</button>
                    <button className='bg-gray-300 py-1 px-3 lg:py-2 lg:px-4 md:py-2 md:px-4 rounded-2xl cursor-pointer hover:bg-gray-400 font-semibold text-[8px] lg:text-[16px] md:text-[15px] transition-all'>Caly Courtd</button>
                    <button className='bg-gray-300 py-1 px-3 lg:py-2 lg:px-4 md:py-2 md:px-4 rounded-2xl cursor-pointer hover:bg-gray-400 font-semibold text-[6px] lg:text-[16px] md:text-[15px] transition-all'>Hard Courts</button>
                    <button className='bg-gray-300 py-1 px-3 lg:py-2 lg:px-4 md:py-2 md:px-4 rounded-2xl cursor-pointer hover:bg-gray-400 font-semibold text-[6px] lg:text-[16px] md:text-[15px] transition-all'>Articial Courts</button>
                </div>
            </div>

            <FeaturedSlider />
        </div>
    )
}

export default Featured
