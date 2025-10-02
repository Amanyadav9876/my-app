import React from 'react'
import Logo from '../assets/logo.png'
import { IoLogIn } from "react-icons/io5";
import { BiSolidParty } from "react-icons/bi";
import { IoIosHome } from "react-icons/io";




const Navbar = () => {
    return (
        <header className="w-full  shadow-2xl">
            <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center" aria-label="Main navigation">
                {/* left: logo */}
                <div className="flex items-center">
                    <a href="#/">
                        <img src={Logo} alt="logo" className="h-[150px]  w-auto object-contain" />
                    </a>
                </div>

                {/* spacer + right: menu */}
                <div className="flex-1 flex justify-end">
                    <ul className="flex items-center gap-6 font-bold">
                        <li className='cursor-pointer flex items-center gap-2'><a href="#/" className="flex items-center gap-2"><IoIosHome /> Home</a></li>
                        <li className="cursor-pointer flex items-center gap-2"><a href="#/login" className="flex items-center gap-2"><IoLogIn /> Login</a></li>
                        <li className="cursor-pointer">Sign Up</li>
                        <li className="cursor-pointer flex items-center gap-2"><a href="#/kittyparty" className="flex items-center gap-2"><BiSolidParty /> KittyParty</a></li>
                    </ul>
                </div>
            </nav>
        </header>
    )
}

export default Navbar
