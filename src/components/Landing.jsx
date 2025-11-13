import React from 'react'
import abbg from '../assets/about.jpg'
import bed from '../assets/bed.jpg'
import bba from '../assets/bba.jpg'
import bca from '../assets/bca.jpg'
import contact from '../assets/contact.jpg'
import './Landing.css'

const Landing = () => {
  return (
    <div>
      <section id="bg" className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center text-white p-8 sm:p-10 md:p-16 rounded bg-gray-900/40 backdrop-blur-sm mx-4 md:mx-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Welcome to XYZ College</h1>
          <p className="text-lg sm:text-xl mb-6">
            Empowering Education for a Better Future</p>
          <a href="#about" className="inline-block text-white rounded px-6 py-3 bg-red-900 font-medium
        hover:text-red-900 hover:bg-white hover:border hover:border-red-900">
            Learn More</a>
        </div>
      </section>

      <section id="about" className='mt-15'>
        <div className="px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center text-red-900 mb-10">ABOUT US</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-6 sm:px-10 lg:px-20">
          <div className="bg-red-900 text-white p-6 sm:p-8 rounded shadow-md flex flex-col justify-center">
            <h3 className="text-2xl font-semibold mb-3">Our Story</h3>
            <p className="text-base sm:text-lg mb-5 leading-relaxed">
              Founded with the mission of empowering education and innovation,
              <span className="font-semibold"> XYZ College</span> provides students with
              world-class learning opportunities and a nurturing environment to grow academically and personally.
            </p>

            <h3 className="text-2xl font-semibold mb-3">What We Offer</h3>
            <p className="text-base sm:text-lg leading-relaxed">
              With experienced faculty, modern infrastructure, and strong industry connections,
              XYZ College aims to shape future leaders who contribute to society through knowledge, ethics, and creativity.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src={abbg}
              alt="College"
              className="rounded shadow-lg w-full max-w-md md:max-w-lg"
            />
          </div>
        </div>
      </section>


      <section id='courses' className='mt-15'>
        <div className='p-2 mt-10'>
          <h1 className='text-4xl font-bold text-center text-red-900'>COURSES</h1>
          <h3 className='text-2xl font-semibold text-center mt-5 text-gray-700'>Our Top Programs</h3>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-5 p-5 mt-5 px-10'>
          <div className='border-white bg-red-900 p-5 rounded shadow-lg hover:scale-105 duration-300'>
            <div>
              <img src={bed} alt="BA" className='rounded' />
            </div>
            <h3 className='text-xl text-white font-semibold mb-2'>Bachelor of Education (B.Ed)</h3>
            <p className='text-white'>
              A comprehensive program designed to prepare future educators with the skills and knowledge needed for effective teaching.
            </p>
          </div>
          <div className='border-white bg-red-900 p-5 rounded shadow-lg hover:scale-105 duration-300'>
            <div>
              <img src={bca} alt="BCA" className='rounded' />
            </div>
            <h3 className='text-xl text-white font-semibold mb-2'>Bachelor of Computer Applications (BCA)</h3>
            <p className='text-white'>
              An industry-oriented program focused on computer science, software development, and IT skills to prepare students for careers in technology and innovation.
            </p>
          </div>
          <div className='border-white bg-red-900 p-5 rounded shadow-lg hover:scale-105 duration-300'>
            <div>
              <img src={bba} alt="BBA" className='rounded' />
            </div>
            <h3 className='text-xl font-semibold mb-2 text-white'>Bachelor of Business Administration (BBA)</h3>
            <p className='text-white'>
              A dynamic program that equips students with essential business knowledge and leadership skills for success in the corporate world.
            </p>
          </div>
        </div>
      </section>

      <section id='admissions' className='mt-15'>
        <div className='p-2 mt-10'>
          <h1 className='text-4xl font-bold text-center'>ADMISSIONS</h1>
          <h3 className='text-2xl font-semibold text-center mt-5 text-gray-700'>Join XYZ College Today!</h3>
        </div>
        <div className='bg-red-900 text-white p-3 m-5 rounded text-center'>
          <h3 className='text-2xl font-semibold mb-5'>Admissions are open for the academic year 2025-2026.</h3>
          <p className="text-lg mb-4">
            Apply now to be part of a vibrant learning community that fosters growth, innovation, and excellence.
          </p>
          <p className="text-lg mb-4">
            Visit our admissions page for detailed information on the application process, eligibility criteria, and important dates.
          </p>
          <a href="" className="inline-block text-red-800 rounded px-6 py-3 bg-white font-medium hover:text-red-300 hover:border hover:border-white">
            Apply Now</a>
        </div>
      </section>

      <section id="contact" className='mt-15'>
        <div className="text-center px-4">
          <h1 className="text-4xl font-bold text-red-900">CONTACT US</h1>
          <h3 className="text-2xl font-semibold mt-3 text-gray-700">We'd Love to Hear From You!</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10 px-6 sm:px-10 lg:px-20 items-center">
          <div className="text-center md:text-left">
            <p className="text-lg font-semibold mb-6 text-gray-700">
              For inquiries, admissions information, or campus visits, please reach out to us.
            </p>
            <img
              src={contact}
              alt="XYZ College"
              className="rounded shadow-lg w-full max-w-md mx-auto md:mx-0"
            />
          </div>
          <div className="bg-red-900 text-white p-6 sm:p-8 rounded shadow-md">
            <h3 className="text-2xl font-semibold mb-6 text-center">Contact Us</h3>
            <form>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full p-2 border bg-white rounded text-black placeholder-gray-600"
                />
              </div>
              <div className="mb-2">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-2 border bg-white rounded text-black placeholder-gray-600"
                />
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder="Phone Number"
                  className="w-full p-2 border bg-white rounded text-black placeholder-gray-600"
                />
              </div>
              <div className="mb-2">
                <textarea
                  rows="5"
                  placeholder="Message"
                  className="w-full p-2 border bg-white rounded text-black placeholder-gray-600"
                ></textarea>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-white text-red-900 px-6 py-2 rounded
                  hover:bg-gray-200"
                >Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Landing