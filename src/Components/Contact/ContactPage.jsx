import React from 'react';
import Header from '../Common/Header';
import Footer from '../Common/Footer';
import {useTheme} from '../Theme/ThemeContext'


function ContactPage(){
    const {theme} = useTheme();

    return(
        <div className={theme === 'light' ? 'bg-white text-black min-h-screen' : 'bg-gray-900 text-white min-h-screen'}>
            <Header/>
            <h1 className='text-center text-3xl font-bold p-4'>Contact Form</h1>
            <form className='flex flex-col gap-4 m-2'>
                <input className='bg-white border-2 rounded-md p-1' placeholder="Name"></input>
                <input className='bg-white border-2 rounded-md p-1' placeholder="Email" type='email'></input>
                <textarea className=' bg-white border-2 rounded-md p-1' placeholder="Leave a message" rows='4'></textarea>
                <button className='bg-[#a94545] border-none rounded-md text-white p-2 hover:bg-red-800'>Submit</button>
            </form>
            <Footer/>
        </div>
    )
}

export default ContactPage;