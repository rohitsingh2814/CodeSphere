import React from 'react'
import Navbar from '../components/Navbar'

const Home = () => {
  return (
    <div className='min-h-screen bg-[#f3f3f3] flex flex-col'>
    <Navbar/>
    <div className='flex-1 px-6 py-20'>
        <div className='flex justify-center mb-6'></div>
    </div>
    </div>
  )
}

export default Home