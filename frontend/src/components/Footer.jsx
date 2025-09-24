import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid-cols-[3fr_1_fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div >
            <img src={assets.sashel_logo} className='mb-5 w-32' alt="" />
            <p className='w-full md:w-2/3 text-gray-600'>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nostrum expedita laboriosam impedit amet animi voluptate labore delectus provident ex. Unde rem odio nihil adipisci fuga nam qui vitae repellat magnam.
            </p>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>
                COMPANY
            </p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+1-212-356-7856</li>
                <li>contact@sashel.com</li>
            </ul>
        </div>
      </div>
         <div>
                <hr />
                <p className='py-5 text-sm text-center'>Copyright 2025@sashel.in - All Right Reserved</p>
         </div>
    </div>
  )
}

export default Footer
