import React from 'react'
import Shop1 from '../assets/Images/ServiceImg1.jpg'
import Shop2 from '../assets/Images/ServiceImg2.jpg'
import Shop3 from '../assets/Images/ServiceImg3.jpg'
import Shop4 from '../assets/Images/ServiceImg4.jpg'
import Shop5 from '../assets/Images/ServiceImg5.jpg'

const ServiceShop = () => {
    return (
        <div className='flex flex-col relative'>
            <div className=' flex flex-wrap gap-3 items-center'>
                <div className='px-10 lg:px-20 md:px-10 py-0 relative '>
                    <div className='lg:w-[100%] md:w-[100%]'>
                        <img src={Shop1} className='rounded-4xl lg:w-[800px] md:w-[1000px]' />
                    </div>
                    <div className='absolute top-30 lg:top-90 md:top-80 flex items-center left-15 lg:left-30 md:left-20'>
                        <div className='text-[12px] lg:text-3xl md:text-3xl text-white font-bold '>
                            <h1 className='shadow-2xl'>AirSride Cushioned Sneakers</h1>
                            <p className='shadow-2xl'>$38.00</p>
                        </div>
                        <div className='ml-5 lg:ml-40 md:ml-15'>
                            <button className='bg-gray-50 p-3 lg:p-3 md:p-3 rounded-full font-bold cursor-pointer hover:bg-gray-400 transition-all text-[10px] md:text-[14px]'>Shop Now</button>
                        </div>
                    </div>
                </div>
                <div className=''>
                    <div className='relative mr-0 ml-10 lg:mr-23 md:mr-0 lg:ml-0 md:ml-12'>
                        <img src={Shop2} className='w-[88%] lg:w-[100%] md:w-[680px] lg:h-[60vh] md:h-[28vh] object-cover rounded-xl lg:rounded-4xl md:rounded-2xl opacity-70' />
                    </div>
                    <div className='absolute top-110 lg:top-90 md:top-155 flex ml-12 lg:ml-6 md:ml-18' >
                        <div className='lg:text-2xl md:text-2xl text-gray-800 font-bold '>
                            <h1 className='shadow-2xl'>Active Sports Cap</h1>
                            <p className='shadow-2xl'>$30.00</p>
                        </div>
                        <div className='ml-20 lg:ml-30 md:ml-65'>
                            <button className='bg-gray-50 p-2 lg:p-3 md:p-2 rounded-full font-bold cursor-pointer text-[8px] md:text-[14px] hover:bg-gray-400 transition-all'>Shop Now</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex px-10 py-2 lg:px-20 md:px-10 lg:py-5 md:py-3 gap-4 relative'>
                <div>
                    <div>
                        <img src={Shop3} className=' rounded-xl lg:rounded-3xl md:rounded-2xl' />
                    </div>
                    <div className='absolute top-15 lg:top-95 md:top-40 flex ml-1'>
                        <div className='text-[5px] lg:text-2xl md:text-[12px] text-gray-100 font-bold '>
                            <h1>Play Long Sleeve</h1>
                            <p>$25.00</p>
                        </div>
                        <div className='ml-1 lg:ml-30 md:ml-8'>
                            <button className='bg-gray-50 p-1 lg:p-3 md:p-1 text-[5px] md:text-[12px] rounded-full font-bold cursor-pointer hover:bg-gray-400 transition-all'>Shop Now</button>
                        </div>
                    </div>
                </div>

                <div>
                    <div>
                        <img src={Shop4} className='rounded-xl lg:rounded-3xl md:rounded-2xl' />
                    </div>
                    <div className='absolute top-15 lg:top-95 md:top-40 flex ml-2'>
                        <div className='text-[5px] lg:text-2xl md:text-[12px] text-gray-100 font-bold'>
                            <h1>Play Long Sleeve</h1>
                            <p>$25.00</p>
                        </div>
                        <div className='ml-1 lg:ml-30 md:ml-8'>
                            <button className='bg-gray-50 p-1 lg:p-3 md:p-1 text-[5px] md:text-[12px] rounded-full font-bold cursor-pointer hover:bg-gray-400 transition-all'>Shop Now</button>
                        </div>
                    </div>
                </div>

                <div>
                    <div>
                        <img src={Shop5} className='rounded-xl lg:rounded-3xl md:rounded-2xl' />
                    </div>
                    <div className='absolute top-15 lg:top-95 md:top-40 flex ml-2'>
                        <div className='text-[5px] lg:text-2xl md:text-[12px] text-gray-100 font-bold'> 
                            <h1>Play Long Sleeve</h1>
                            <p>$25.00</p>
                        </div>
                        <div className='ml-1 lg:ml-30 md:ml-8'>
                            <button className='bg-gray-50 p-1 lg:p-3 md:p-1 text-[5px] md:text-[12px] rounded-full font-bold cursor-pointer hover:bg-gray-400 transition-all'>Shop Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ServiceShop
