import React from 'react'
import { IoTriangle } from "react-icons/io5";
import { GoTriangleDown } from "react-icons/go";

const Aumcard = ({amount, rupees, percent}) => {
  return (
    <div className='py-4 px-4 flex flex-col gap-3 justify-center md:items-center items-start relative w-full shadow-xl rounded-md'>
        <h5 className='sm:text-2xl text-xl font-extralight dark:text-gray-200'>
            Current
        </h5>
        <div className='md:text-4xl sm:text-3xl text-2xl font-medium dark:text-gray-200 flex gap-1'>
             {amount} <span className='md:text-4xl sm:text-3xl text-2xl font-extralight dark:text-gray-200 text-gray-400'>{rupees}</span>
        </div>
        <div className='flex gap-1 items-center'>
         <IoTriangle className='text-green-500 sm:text-xl text-lg' /><span className='sm:text-xl text-lg dark:text-gray-200 font-extralight'>
            +{percent}%
         </span>
         <span className='sm:text-xl text-lg dark:text-gray-200 font-extralight'>MoM</span>
        </div>
        <div className='absolute h-full flex flex-col justify-between right-2 py-4 top-0'>
          <button className='border-2 border-red-600 cursor-pointer text-red-600 font-bold rounded-md sm:text-sm text-xs'>
            view Report
          </button>
           <button className='p-2 flex gap-1 cursor-pointer text-green-600 items-center sm:text-sm text-xs'>
            view Trend <GoTriangleDown />
          </button>
        </div>
    </div>
  )
}

export default Aumcard