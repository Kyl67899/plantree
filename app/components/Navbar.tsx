"use client"
import React, { useState } from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping, faMagnifyingGlass, faUserTie, faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import Link from "next/link"

export default function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav className="bg-[#1e1e1e] text-white px-4 py-3 flex items-center justify-between border-b-2 border-gray-400">
            {/* Logo */}
            <div className="flex items-center gap-3">
                <img 
                    className="w-[50px] h-[50px]" 
                    src="/logo.png" 
                    alt="logo" 
                />
                <h3 className="pacifico-regular text-[30px]">Plantree</h3>
            </div>

            {/* Desktop Menu */}
            <ul className="hidden md:flex gap-6 text-[18px] items-center">
                <li>
                    <Link className="hover:underline hover:text-green-400 underline-offset-4" href="/">Home</Link>
                </li>
                <li>
                    <Link className="hover:underline hover:text-green-400 underline-offset-4" href="/plants">Plants</Link>
                </li>
                <li>
                    <Link className="hover:underline hover:text-green-400 underline-offset-4" href="/CardGuide">Card Guide</Link>
                </li>
            </ul>

            {/* Icons */}
            <div className="hidden md:flex gap-5 items-center">
                <FontAwesomeIcon className="text-[20px]" icon={faMagnifyingGlass} />
                <FontAwesomeIcon className="text-[20px]" icon={faCartShopping} />
                <FontAwesomeIcon className="text-[20px]" icon={faUserTie} />
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden text-[24px]" onClick={() => setMenuOpen(!menuOpen)}>
                <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
            </button>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="absolute top-[70px] left-0 w-full bg-[#1e1e1e] text-white flex flex-col items-center gap-4 py-4 z-50 md:hidden">
                    <Link className="hover:text-green-400 text-[18px]" href="/home" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link className="hover:text-green-400 text-[18px]" href="/plants" onClick={() => setMenuOpen(false)}>Plants</Link>
                    <Link className="hover:text-green-400 text-[18px]" href="/CardGuide" onClick={() => setMenuOpen(false)}>Card Guide</Link>
                    <div className="flex gap-5 pt-2">
                        <FontAwesomeIcon className="text-[20px]" icon={faMagnifyingGlass} />
                        <FontAwesomeIcon className="text-[20px]" icon={faCartShopping} />
                        <FontAwesomeIcon className="text-[20px]" icon={faUserTie} />
                    </div>
                </div>
            )}
        </nav>
    )
}
