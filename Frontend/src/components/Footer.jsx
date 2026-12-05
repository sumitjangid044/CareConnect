
import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <footer className='w-full mt-10'>

            <div className='max-w-7xl mx-auto px-4 md:px-8'>

                {/* Top Border */}
                <div className='border-t border-gray-300'></div>

                {/* Footer Content */}
                <div className='grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr] gap-10 md:gap-14 py-8 text-sm'>

                    {/* Left Section */}
                    <div>
                        <img
                            className='mb-5 w-40'
                            src={assets.logo}
                            alt="CareConnect"
                        />

                        <p className='w-full md:w-2/3 text-gray-600 leading-6'>
                            Lorem Ipsum is simply dummy text of the printing
                            and typesetting industry. Lorem ipsum has been
                            the industry's standard dummy text ever the
                            1500s, when on unknown printer took a gallery
                            of type and scrambled it to make a type
                            specimen book.
                        </p>
                    </div>

                    {/* Center Section */}
                    <div>
                        <p className='text-xl font-medium mb-5'>
                            COMPANY
                        </p>

                        <ul className='flex flex-col gap-3 text-gray-600'>
                            <li>Home</li>
                            <li>About us</li>
                            <li>Contact us</li>
                            <li>Privacy policy</li>
                        </ul>
                    </div>

                    {/* Right Section */}
                    <div>
                        <p className='text-xl font-medium mb-5'>
                            GET IN TOUCH
                        </p>

                        <ul className='flex flex-col gap-3 text-gray-600'>
                            <li>+1-223-333-1800</li>
                            <li>support@careconnect.com</li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Border & Copyright */}
                <div className='border-t border-gray-300'>
                    <p className='py-5 text-sm text-center text-gray-700'>
                        Copyright 2024@ CareConnect - All Right Reserved.
                    </p>
                </div>

            </div>

        </footer>
    )
}

export default Footer
