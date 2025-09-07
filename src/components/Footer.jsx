import Image from 'next/image'
import React from 'react'
import logo from '../../public/wealth-elite-logo.png'
import { TiSocialLinkedinCircular } from "react-icons/ti";
import { LiaFacebook } from "react-icons/lia";
import { PiYoutubeLogoBold } from "react-icons/pi";
import { FaInstagram } from "react-icons/fa";


const Footer = () => {
  return (
   <footer className='xl:pt-24 lg:pt-20 md:pt-16 pt-14 bg-dark'>
   <div className='flex md:flex-row flex-col-reverse gap-10 justify-between lg:px-40 md:px-20 sm:px-10 px-4'>
    <div className='flex items-center md:gap-32 sm:gap-20 gap-10 pb-10 md:border-b-[1px] border-gray-300 md:w-1/2'>
     <div className='flex flex-col gap-8'>
      <h4 className='text-2xl font-semibold text-white'>QUICK</h4>
      <ul className='flex flex-col gap-5'>
        <li className='text-white font-extralight cursor-pointer hover:text-green-600 hover:underline'>Home</li>
        <li className='text-white font-extralight cursor-pointer hover:text-green-600 hover:underline'>Features</li>
        <li className='text-white font-extralight cursor-pointer hover:text-green-600 hover:underline'>Contact Us</li>
      </ul>
     </div>
       <div className='flex flex-col gap-8'>
      <h4 className='text-2xl font-semibold text-white'>Other</h4>
      <ul className='flex flex-col gap-5'>
        <li className='text-white font-extralight cursor-pointer hover:text-green-600 hover:underline'>About elite</li>
        <li className='text-white font-extralight cursor-pointer hover:text-green-600 hover:underline'>Provacy Policy</li>
        <li className='text-white font-extralight cursor-pointer hover:text-green-600 hover:underline'>Refund Policy</li>
      </ul>
     </div>
    </div>
    <div className='flex flex-col gap-5'>
    <Image src={logo} alt='Wealth-elite-logo' className='h-20 w-40' />
    <div className='flex flex-col'>
     <h4 className='text-white font-bold text-sm'>
      REDVision Global Technologies Pvt Ltv.
     </h4>
     <span className='text-gray-400 font-extralight text-xs'>
      (An ISO 9001:2008 Certified Company)
     </span>
    </div>
    </div>
   </div>
   <div className='flex md:flex-row flex-col-reverse justify-between lg:px-40 md:px-20 sm:px-10 px-4 mt-5 pb-10'>
    <div className='flex flex-col gap-3'>
     <h4 className='text-2xl font-semibold text-white'>Social</h4>
     <div className='flex items-center gap-3'>
      <TiSocialLinkedinCircular className='text-3xl text-blue-600 hover:text-blue-400'/>
      <LiaFacebook className='text-3xl text-blue-500 hover:text-blue-400'/>
      <PiYoutubeLogoBold className='text-3xl text-red-600 hover:text-blue-400'/>
      <FaInstagram className='text-3xl text-red-400 hover:text-blue-40' />
     </div>
    </div>
    <div className='flex flex-col md:-mt-20'>
      <strong className='text-white font-bold text-sm hover:text-green-600'>
        201, 45 Hare Krishna Vihar, <br />
        Behind Advanced Academy School <br />
        Nipania, Indore, 452010 MP
      </strong>
      <strong className='text-white font-bold text-sm hover:text-green-600'><span className='text-gray-400 font-extralight text-xs'>Email:</span>query@redvisionglobal.com</strong>
      <strong className='text-white font-bold text-sm hover:text-green-600'><span className='text-gray-400 font-extralight text-xs'>Call(Sales):</span>+91-90398220000</strong>
    </div>
   </div>
   <div className='border-t-[1px] border-gray-400 text-center text-gray-400 font-extralight text-xs py-4'>
  © Copyright 2019 REDVision Global Technologies Pvt Ltd, Inc. All rights reserved. Various trademarks held by their respective owners.


   </div>
   </footer>
  )
}

export default Footer