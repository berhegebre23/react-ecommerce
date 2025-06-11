import React from 'react'
import { NavLink } from 'react-router-dom'
import { FiHeart, FiShoppingCart, FiSearch } from 'react-icons/fi'
import { SearchBar } from './SearchBar'

export const Navbar = () => {
  return (
    <header w-full>
      
      <div className="bg-black text-white text-sm h-13 md:h-11 flex items-center justify-center px-4">
        <p className=' text-sm text-center'>
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
            <a href='/'
             className="underline font-semibold hover:text-gray-300 transition ml-2">   
                Shopnow
            </a>
        </p>
      </div>

       {/* Main Navbar */}
      <div className='bg-white'>
        <div className='container mx-auto flex justify-between items-center h-20 px-4'>
           
           {/* Left Side */}
           <div className='flex items-center space-x-8 md:space-x-24'>
            <h1 className='text-xl font-bold text-black'> Ecommerce</h1>
            <nav className='flex items-center space-x-8'>
            {['/', '/contact'].map((path, i) => (
                <NavLink
                  key={i}
                  to={path}
                  className={({ isActive }) =>
                    `text-gray-700 hover:underline ${
                      isActive ? 'underline font-medium' : ''
                    }`
                  }
                >
                  {path === '/' ? 'Home' : path.replace('/', '').charAt(0).toUpperCase() + path.slice(2)}
                </NavLink>
              ))}
            </nav>
           </div>

             {/* Right side*/}
           <div className='flex items-center space-x-4'>
            <SearchBar/>
            <FiHeart className="text-gray-700 hover:text-black cursor-pointer" size={20} />
            <FiShoppingCart className="text-gray-700 hover:text-black cursor-pointer" size={20} />
         
           </div>

        </div>
        
        <div className="h-[1px] bg-black w-full" />
      </div>
    </header>
  )
}
