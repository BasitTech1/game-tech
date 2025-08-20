import React from 'react'
import Profile1 from '../assets/Images/Profile1.png'
import Profile2 from '../assets/Images/Profile2.png'
import Profile3 from '../assets/Images/Profile3.png'
import Profile4 from '../assets/Images/Profile4.png'

const SliderCont = () => {
  return (
    <div className="absolute top-10 lg:top:25 md:top-30 w-full px-4 sm:px-3 md:px-8 lg:px-18 py-8 sm:py-8 md:py-16 lg:py-20">

      <div className="mb-0 sm:mb-1 md:mb-12 text-center sm:text-left">
        <h1 className='text-2xl md:text-5xl lg:text-7xl font-bold text-white mb-1 sm:mb-1 drop-shadow-lg'>
          Choose Your Game <br /> Play Your Game.
        </h1>
        <p className='text-[8px] sm:text-lg md:text-xl text-gray-300 font-medium drop-shadow-lg max-w-2xl mx-auto sm:mx-0'>
          Book premium sports Game across the city for Football, cricket,
          Hockey, and more - with just a few clicks.
        </p>
      </div>

      <div className="flex sm:flex-row items-center gap-2
       sm:gap-8 ml-20 sm:ml-0">

        <div className='relative flex items-center justify-center w-18 h-6 sm:w-45 sm:h-14 bg-gray-300 bg-opacity-50 rounded-full'>
          <img src={Profile1} alt="" className='w-5 h-5 sm:w-12 sm:h-12 rounded-full absolute left-0 border-2 border-white' />
          <img src={Profile2} alt="" className='w-5 h-5 sm:w-12 sm:h-12 rounded-full absolute left-4 sm:left-10 border-2 border-white' />
          <img src={Profile3} alt="" className='w-5 h-5 sm:w-12 sm:h-12 rounded-full absolute left-8 sm:left-20 border-2 border-white' />
          <img src={Profile4} alt="" className='w-5 h-5 sm:w-12 sm:h-12 rounded-full absolute left-12 sm:left-30 border-2 border-white' />
        </div>

        <div className='text-center sm:text-left'>
          <h1 className='text-white text-[10px] text-lg sm:text-xl font-semibold drop-shadow-md'>
            <span className='text-zinc-300'>12k + </span> Membership
          </h1>
          <p className='text-[10px] text-lg sm:text-xl font-semibold text-zinc-200 drop-shadow-md'>
            Enjoy our Facilities
          </p>
        </div>
      </div>
    </div>
  )
}

export default SliderCont