import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
      </div>

      <div className='flex flex-col md:flex-row gap-12 my-10'>
        <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dignissimos officiis in debitis non, magni, tempora ea facere porro sed pariatur placeat nemo, quis ipsa repellendus! Neque eum nemo repellendus? Ut.</p>
          <p>Sit amet consectetur adipisicing elit. Sit minus eos vitae autem inventore quos ducimus. Saepe harum earum, enim facere nihil, ut commodi, voluptates accusantium laboriosam natus est aliquam.</p>
          <b className='text-gray-800'>Our Vision</b>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eveniet dolorum aut maxime dolores alias consequuntur. Facere vel, consequuntur quaerat rerum voluptatum voluptatem impedit autem? Doloribus ea adipisci officia consectetur debitis?</p>
        </div>
      </div>

      <div className='text-xl my-4'>
        <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>EFFICIENCY:</b>
          <p>  labore error, nobis repellendus similique beatae eaque ullam nam, odit quisquam!</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>CONENIENCE</b>
          <p>labore error, nobis repellendus similique beatae eaque ullam nam, odit quisquam!</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>PERSONALIZATION</b>
          <p>labore error, nobis repellendus similique beatae eaque ullam nam, odit quisquam!</p>
        </div>
      </div>
    </div>
  )
}

export default About
