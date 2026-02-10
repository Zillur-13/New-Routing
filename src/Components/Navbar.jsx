import React from 'react'

const Navbar = () => {
  return (
    <nav className='py-6 md:py-8 bg-amber-50'>
        <div className='flex  justify-between items-center '>
            <div>
                <img src={'vite.svg'} alt="logo" />
            </div>
            <ul className='flex space-x-4 md:space-x-6'>
                <li>Home</li>
                <li>Menu</li>
                <li>Contact</li>
                <li>Service</li>
                <li>About</li>
            </ul>
            <button>Login</button>
        </div>
    </nav>
  )
}

export default Navbar