import React from 'react'
import ServiceShop from '../components/ServiceShop'
import ServiceItem from '../components/ServiceItem'

const Service = () => {
    return (
        <div className='bg-gray-300 font-poppins'>
            <div className='p-3 lg:p-5 md:p-2 flex items-center justify-center'>
                <h1 className='text-center text-[12px] lg:text-5xl md:text-4xl md:mt-10 font-bold'>Explore Our Exclusive <br /> Golf Product</h1>
            </div>
            <div className='font-medium flex items-center justify-between p-2 lg:p-20 md:p-14 text-[6px] lg:text-1xl md:text-xl'>
                <div className='flex items-center gap-2 lg:gap-10 md:gap-5'>
                    <button className='bg-emerald-500 p-2 rounded-full text-white cursor-pointer hover:bg-green-900 hover:shadow-2xl transition-all'>See all</button>
                    <button className='bg-white p-2 rounded-full text-black cursor-pointer hover:bg-gray-200 hover:shadow-2xl'>Golf Balls</button>
                    <button className='bg-white p-2 rounded-full text-black cursor-pointer hover:bg-gray-200 hover:shadow-2xl'>Gloves</button>
                    <button className='bg-white p-2 rounded-full text-black cursor-pointer hover:bg-gray-200 hover:shadow-2xl'>Accessories</button>
                </div>
                <div><button className='bg-white p-2 rounded-full text-black cursor-pointer hover:bg-gray-200 hover:shadow-2xl'>Explore Categories</button></div>
            </div>
            <ServiceShop/>
            <ServiceItem/>
        </div>
    )
}

export default Service
