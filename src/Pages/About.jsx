import React from 'react'
import AboutSlider from '../components/AboutSlider'

const About = () => {
    return (
        <div className='px-5 py-5 lg:px-20 lg:py-20 md:py-10 md:px-14'>
            <h1 className='font-semibold text-blue-950 mb-5 lg:mb-10 md:mb-4'>
                About
            </h1>
            <div className='flex flex-col lg:flex-row md:flex-row items-left justify-between '>
                <h1 className='font-bold text-2xl lg:text-5xl ml-0 lg:ml-[0%] md:text:xl md:ml-[0%] md:w-[100%]'>
                    Empowering Sports Through <br /> Innovation and Convenience
                </h1>
                <p className='ml-0 lg:ml-65 lg:w-[30%] lg:mr-[2%] md:ml-55 md:w-[80%] md:mr-[0] text-[8px] lg:text-[14px] mb-4 md:text-[12px]'>
                    We are more than just a platform - we are a community built for athletes, trainers, event organizers, and sports enthusiasrs. Our mission is to make access to sports easier, more organized, and more exciting than ever before.
                </p>
            </div>
            <AboutSlider />
            <div className='flex items-center justify-between gap-8 p-0 mt-4 lg:p-3 md:p-2 lg:mt-6 md:mt-[-10%] md:gap-4'>
                <div>
                    <h1 className='text-xl lg:text-4xl md:text-2xl font-bold'>10,00+</h1>
                    <h3 className='text-[10px] lg:text-2xl md:text-[14px] font-semibold'>Athletes Trained Since 2015</h3>
                    <p className='text-[6px] lg:text-[15px] md:text-[12px]'>Proven Track record:8 years, 10,000+ success stories</p>
                </div>
                <div>
                    <h1 className='text-xl lg:text-4xl md:text-2xl font-bold'>97%</h1>
                    <h3 className='text-[12px] lg:text-2xl md:text-[14px] font-semibold'>Satisfaction Rate</h3>
                    <p className='text-[8px] lg:text-[15px] md:text-[12px]'>Physical and mental gains - backed by our participants.</p>
                </div>
                <div>
                    <h1 className='text-xl lg:text-4xl md:text-2xl font-bold'>10+</h1>
                    <h3 className='text-[10px] lg:text-2xl md:text-[14px] font-semibold'>Professional Experience</h3>
                    <p className='text-[6px] lg:text-[15px] md:text-[12px]'>Decades of expertise, one powerful team.</p>
                </div>
            </div>
        </div>
    )
}

export default About
