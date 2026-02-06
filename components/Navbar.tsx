import { Bot } from 'lucide-react'
import React from 'react'

const Navbar = () => {
    return (
        <div className='w-full bg-black/30 backdrop-blur-2xl text-white fixed top-0 left-0 z-50 border-b shadow-lg'>
            <div className='flex items-center justify-between max-w-7xl mx-auto px-6 py-4 '>
                {/* logo section */}
                <div className='flex items-center justify-center'>
                    <img
                        className='w-15 h-auto'
                        src="https://freebiemom.com/wp-content/uploads/2026/01/Untitled-design-9-300x225.png" alt="images" />
                </div>
                {/* cta section */}
                <div className='flex items-center justify-center'>
                    <button className='bg-white px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors duration-300 font-semibold text-blue-500'>Get start</button>
                </div>
            </div>
        </div>
    )
}

export default Navbar
