import React, { useState } from 'react'
import Logo from '../assets/logo.png'
import { FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className='fixed top-0 left-0 w-full z-20 bg-red-900 text-white shadow-md'>
      <div className='relative flex justify-between items-center'>        
        <div className='flex p-3'>
          <div>
            <img src={Logo} width={'90px'} alt="Logo" />
          </div>
          <div className='mt-5'>
            <h1 className='font-bold text-3xl'>XYZ College</h1>
            <p className='font-bold'>of Education</p>
          </div>        
        </div>

        <div className='p-5 mr-10'>
          <ul className='hidden md:flex'>
            <li className='inline p-3 font-bold cursor-pointer'>Home</li>
            <li className='inline p-3 font-bold cursor-pointer'>About</li>
            <li className='inline p-3 font-bold cursor-pointer'>Courses</li>
            <li className='inline p-3 font-bold cursor-pointer'>Admissions</li>
            <li className='inline p-3 font-bold cursor-pointer'>Contact</li>
          </ul>
        </div>

        <button
          className="md:hidden me-5" 
          onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes size={25} /> : <FaBars size={25} />}
        </button>

        {isOpen && (
          <ul className='md:hidden absolute top-full left-0 w-full bg-red-900 text-center py-4'>
            <li className='block p-3 font-bold cursor-pointer'>Home</li>
            <li className='block p-3 font-bold cursor-pointer'>About</li>
            <li className='block p-3 font-bold cursor-pointer'>Courses</li>
            <li className='block p-3 font-bold cursor-pointer'>Admissions</li>
            <li className='block p-3 font-bold cursor-pointer'>Contact</li>
          </ul>
        )}
      </div>
    </div>
  )
}

export default Header
