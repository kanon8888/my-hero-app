import React from 'react';
import errorimage from '../../../assets/error-404.png'

const ErrorPage = () => {
    return (
        <div className='items-center text-center'>
            <div className='flex justify-center items-center'>
                <img className=' w-[500px] h-[500px]' src={errorimage} alt="" />
            </div>
            <h3 className='text-5xl font-bold mt-2'>Oops, page not found!</h3>
            <p className='font-normal mt-2'>The page you are looking for is not available.</p>
            <button className='mt-2 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white btn'>Go Back!</button>
        </div>
    );
};

export default ErrorPage;