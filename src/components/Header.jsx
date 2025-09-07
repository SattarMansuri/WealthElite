'use client'
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import { ImCross } from 'react-icons/im';
import logo from '../../public/wealth-elite-logo.png'
import { BsLightbulb } from "react-icons/bs";
import { IoSettingsOutline } from "react-icons/io5";
import { BsBell } from "react-icons/bs";
import { FaRegStar } from "react-icons/fa";
import { MdOutlinePerson } from "react-icons/md";
import { FaSearchLocation } from "react-icons/fa";
import { MdPersonAddAlt1 } from "react-icons/md";
import { GrLock } from "react-icons/gr";
import { RiGraduationCapLine } from "react-icons/ri";
import { PiVideoBold } from "react-icons/pi";
import { AiOutlineLogout } from "react-icons/ai";
import { IoSearch } from "react-icons/io5";

const iconLogos = [
  { id: 1, name: "Ideas", Icon: BsLightbulb },
  { id: 2, name: "Settings", Icon: IoSettingsOutline },
  { id: 3, name: "Notifications", Icon: BsBell },
  { id: 4, name: "Favorites", Icon: FaRegStar },
  { id: 5, name: "Profile", Icon: MdOutlinePerson },
  { id: 6, name: "Search Location", Icon: FaSearchLocation },
  { id: 7, name: "Add Person", Icon: MdPersonAddAlt1 },
  { id: 8, name: "Lock", Icon: GrLock },
  { id: 9, name: "Education", Icon: RiGraduationCapLine },
  { id: 10, name: "Videos", Icon: PiVideoBold },
]

const navLinks = [
    {id:1, link: 'HOME'},
    {id:2, link: 'CRM'},
    {id:3, link: 'UTILITIES'},
    {id:4, link: 'INSURANCE'},
    {id:5, link: 'ASSETS'},
    {id:6, link: 'MUTUAL'},
    {id:7, link: 'RESEARCH'},
    {id:8, link: 'TRANSACT ONLINE'},
    {id:9, link: 'GOAL GPS'},
    {id:10, link: 'FINANCIAL PLANNING'},
    {id:11, link: 'WEALTH REPORT'},
    {id:12, link: 'OTHER'},
]

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  return (
    <header className='py-4 border-b-2 border-gray-200 dark:bg-dark'>
   <div className='flex flex-col gap-5'>
      <div className='flex gap-10 items-center justify-between lg:px-14 md:px-8 px-4'>
        <Link href='/' className='xl:text-3xl md:text-2xl text-xl font-Poppins font-bold text-blue-400'>
       <Image src={logo} alt='Wealth-elite-logo' className='h-15 min-w-29 max-w-29' />
     </Link>
     <div className='lg:block hidden max-w-130 w-full relative h-10 border-2 border-gray-400 dark:border-gray-200'>
        <input type="text" name="" id="" className='h-full w-full outline-0 rounded-md pl-2 pr-11' />
        <div className='absolute h-full w-10 bg-gray-400 flex justify-center items-center top-0 right-0 cursor-pointer'>
         <IoSearch className='text-3xl text-gray-600'/>
        </div>
     </div>
     <div className='lg:flex hidden items-center gap-3'>
     {iconLogos.map(({ id, Icon, name }) => (
       <Icon key={id} title={name} className="text-3xl text-gray-400 dark:text-gray-200 hover:text-blue-500 cursor-pointer" />
       ))}
     </div>
     <div className='flex gap-2 items-center cursor-pointer text-3xl text-gray-400 dark:text-gray-200'>
      <AiOutlineLogout /> <span className='lg:block hidden'>Logout</span>
     </div>
      </div>
     <nav className='lg:flex justify-between hidden gap-2 bg-red-600 xl:px-12 px-2'>
      {
        navLinks.map(({id, link})=>(
          <Link href='/' key={id} className='text-white font-medium xl:text-base text-[13px]'>
            {link}
          </Link>
        ))
      }
     </nav>
    <div className='flex justify-between items-center md:px-8 px-4 gap-3'>
        <div className='lg:hidden block max-w-130 w-full relative md:h-10 h-8 border-2 border-gray-400 dark:border-gray-200'>
        <input type="text" name="" id="" className='h-full w-full outline-0 rounded-md pl-2 pr-11' />
        <div className='absolute h-full md:w-10 w-8 bg-gray-400 flex justify-center items-center top-0 right-0 cursor-pointer'>
         <IoSearch className='md:text-3xl sm:text-2xl text-xl text-gray-600'/>
        </div>
     </div>
      <div onClick={() => setMenuOpen(true)} className='lg:hidden flex sm:h-10 h-8 sm:min-w-10 min-w-8 rounded-full bg-blue-400 justify-center items-center cursor-pointer'>
      <GiHamburgerMenu className='sm:text-2xl text-xl text-gray-200' />
     </div>
    </div>
     
   </div>
    {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300"
        />
      )}

      {/* Side Drawer Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white z-[999] p-5 transform transition-transform duration-300 ease-in-out ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center mb-6">
       <div onClick={() => setMenuOpen(false)} className='lg:hidden flex h-12 min-w-12 rounded-full bg-blue-400 justify-center items-center cursor-pointer'>
          <ImCross className='text-2xl text-gray-200' />
        </div>
        </div>
        <div className="flex flex-col gap-5">
                {
        navLinks.map(({id, link})=>(
          <Link href='/' key={id} className='text-xl font-medium'>
            {link}
          </Link>
        ))
      }
        </div>
      </div>
    </header>
  )
}

export default Header