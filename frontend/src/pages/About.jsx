import React from 'react'
import Title from '../components/Title'
import {assets} from '../assets/assets'

const About = () => {
  return (
    <div>

       <div className='text-2xl text-center pt-8 border-t'>
      <Title text1 = {'ABOUT'} text2 = {'US'} />
    </div>

    <div className='my-10 flex flex-col md:flex-row gap-16'>
      <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
      <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
       <p className=''>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquam cupiditate inventore possimus! Officiis esse rem minus voluptas, quasi consequatur fugit quos numquam vel, dignissimos quibusdam odit! Nemo vero recusandae illo!</p>
       <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ex voluptate nihil nulla odio quisquam temporibus itaque tenetur! Sed odio debitis quo ad et optio maxime aliquam, blanditiis quod minima doloribus.</p>
       <b className=''>Our Mission</b>
       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque alias recusandae animi ipsa expedita laboriosam, aspernatur fugit explicabo delectus molestias! Explicabo at quas repudiandae eos distinctio totam odit doloremque! Molestias?</p>
      </div>
    </div>
       
       <div className='text-2xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
       </div>
       
       <div className='flex flex-col md:flex-row text-sm mb-20'>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi rem praesentium, magnam optio error, quod nam reiciendis laboriosam incidunt sapiente explicabo adipisci assumenda porro numquam repellendus officiis perferendis! Provident, reiciendis.</p>
        </div>

           <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi rem praesentium, magnam optio error, quod nam reiciendis laboriosam incidunt sapiente explicabo adipisci assumenda porro numquam repellendus officiis perferendis! Provident, reiciendis.</p>
        </div>

           <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional CCustomer Service::</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi rem praesentium, magnam optio error, quod nam reiciendis laboriosam incidunt sapiente explicabo adipisci assumenda porro numquam repellendus officiis perferendis! Provident, reiciendis.</p>
        </div>


       </div>
    </div>
   

    

  )
}

export default About
