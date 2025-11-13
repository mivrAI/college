import React from 'react'
import Logo from '../assets/logo.png'
import { FaEnvelope, FaFacebook, FaInstagram, FaLinkedin, FaLocationDot, FaPhone, FaYoutube } from 'react-icons/fa6'

const Footer = () => {
  return (
    <>
      <div className='bg-red-900 text-white mt-10'>
        <div className='grid grid-cols-3 md:grid-cols-3 gap-5 p-5 px-10'>
          <div className='p-2'>
            <div className='flex'>
              <div>
                <img src={Logo} width={'90px'} alt="" />
              </div>
              <div className='mt-5'>
                <h1 className='font-bold text-3xl'>XYZ College</h1>
                <p className='font-bold'>of Education</p>
              </div>
            </div>
            <div className='mt-5 ms-2'>
              <p className='mb-2 text-white'><FaLocationDot />123 Lane, City, Country</p>
              <p className='mb-2 text-white'><FaPhone />123 456 7890</p>
              <p className='mb-2 text-white'><FaEnvelope />xyzeducation@gmail.com</p>
            </div>
          </div>
          <div className='p-2 mt-5'>
            <h3 className='text-xl font-semibold mb-2'>Quick Links</h3>
            <ul className='mt-5'>
                <li className='mb-2 text-white'>Home</li> 
                <li className='mb-2 text-white'>Courses</li>
                <li className='mb-2 text-white'>About</li> 
                <li className='mb-2 text-white'>Services</li> 
                <li className='mb-2 text-white'>Blog</li> 
                <li className='mb-2 text-white'>Contact</li>
            </ul>
          </div>
          <div className='p-2 mt-5'>
            <h3 className='text-xl font-semibold mb-2'>Socials</h3>
            <ul className='mt-5'>
                <li className='mb-5 text-white flex items-center'><FaFacebook className='mr-2 text-2xl'/>Facebook</li> 
                <li className='mb-5 text-white flex items-center'><FaInstagram className='mr-2 text-2xl'/>Instagram</li>
                <li className='mb-5 text-white flex items-center'><FaLinkedin className='mr-2 text-2xl'/>LinkedIn</li> 
                <li className='mb-5 text-white flex items-center'><FaYoutube className='mr-2 text-2xl'/>YouTube</li>
            </ul>
          </div>
          
            
        </div>
        <div className='text-center p-3'>
          <h4>© 2025 XYZ College of Education. All rights reserved.</h4>
        </div>
      </div>
    </>
  )
}

export default Footer