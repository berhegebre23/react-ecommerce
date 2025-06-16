import React from 'react'

import CirclePhone from '../assets/icons-phone.svg';
import CircleMail from '../assets/icons-mail.svg';

export const Contact = () => {
  return (
    <div className="w-full px-4 py-18 flex justify-center">
      <div className="w-full max-w-screen rounded-lg  overflow-hidden flex flex-col md:flex-row md:gap-x-4">
        
        <div className=" w-full md:w-1/3 p-6 border border-gray-200 rounded mb-12 md:mb-0">
          
          <div className="flex items-center space-x-4 mb-6">
           
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                <img src={CirclePhone} alt="Phone" className="w-10 h-10" />
            </div>

            <h2 className="text-base font-medium text-black">Call To Us</h2>
           </div>

          <p className="mb-4 text-sm font-normal">We are available 24/7, 7 days a week.</p>
          <p className="mb-0 text-sm font-normal">Phone: +8801611112222</p>

          
          
          <div className="my-10 h-[1px] bg-black w-full opacity-50" />

          
          
          <div className="flex items-center space-x-4 mb-6">
           
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                <img src={CircleMail} alt="Phone" className="w-10 h-10" />
            </div>

            <h2 className="text-base font-medium text-black">Write To US</h2>
           </div>

          <p className="mb-4 text-sm font-normal">Fill out our form and we will contact you within 24 hours.</p>
          <p className="mb-4 text-sm font-normal">Emails: customer@exclusive.com</p>
          <p className="mb-2 text-sm font-normal">Emails: support@exclusive.com</p>




        </div>


        <div className=" shrink-0 w-full md:w-2/3 p-6 border border-gray-200 rounded">
            <form  className="flex flex-col gap-4">
        
            <div className="flex flex-col md:flex-row md:gap-4">
               
               <input
                type="text"
                name="name"
                aria-label="Your name"
                placeholder="Your Name *"
                className="w-full mb-3 md:mb-0 md:flex-1 p-3  bg-gray-100  rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                />

                <input
                type="email"
                name="email"
                aria-label="Your Email"
                placeholder="Your Email *"
                className="w-full mb-3 md:mb-0 md:flex-1 p-3  bg-gray-100  rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                />

                <input
                type="tel"
                name="phone"
                aria-label="Your Phone"
                placeholder="Your Phone *"
                className="w-full md:flex-1 p-3  bg-gray-100  rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                />
                
            </div>

            <textarea
                name="message"
                rows="7"
                aria-label="Your Message"
                placeholder="Your Message"
                className="w-full my-6 p-2  bg-gray-100  rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            ></textarea>

            <div className="flex justify-center md:justify-end">
                   <button
                    type="submit"
                    aria-label="Send message"
                    className="bg-[#DB4444] text-[text-[#F1F1F1]] text-base px-10 py-3 rounded focus:ring-2 focus:ring-red-400">
                    Send Massage
                   </button>
             </div>

            </form>
        </div>
      
      </div>
    </div>
  )
}
