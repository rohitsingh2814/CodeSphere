import React from 'react';
import AcodeIcon from '../AcodeIcon';

function Footer(){
    return(
        <div className='bg-[#f3f3f3] flex justify-center px-4 pb-10 py-4 pt-10'>
            <div className='w-full max-w-6xl bg-white rounded-[24px] shadow-sm border border-gray-200 py-8 text-center gap-3 mb-3'>
                <div className='flex justify-center items-center gap-3 mb-3'>
                    <div className='bg-black text-white p-2 rounded-lg'><AcodeIcon size={18}/></div>
                    <h2 className='font-semibold'>CodeSphere</h2>
                </div>
                <p className='text-gray-500 text-sm max-w-xl mx-auto'>
                    AI-Powered interview preparation platform designed to improve communication skills , technical depth and professional confidence and prepare well for interviews.
                </p>
            </div>

        </div>
    )
}

export default Footer;