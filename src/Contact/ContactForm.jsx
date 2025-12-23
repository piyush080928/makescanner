import React from "react";
import wall from '../assets/Frame 16.png'

function ContactForm() {
  return(
    <div>
        <section className="relative min-h-screen">
   
    <img 
        src={wall}
        className="absolute inset-0 w-full h-full object-cover"
        alt="Background"
    />

   
    <div className="absolute inset-0 bg-black/60"></div>

  
    <div className="relative z-10 flex flex-col min-h-screen">
        <div className="container flex flex-col flex-1 px-6 py-12 mx-auto">
            <div className="flex-1 lg:flex lg:items-center lg:-mx-6">

               
                <div className="text-white lg:w-1/2 lg:mx-6">
                    <h1 className="text-2xl font-semibold capitalize lg:text-3xl">
                        Ultimate design solution
                    </h1>

                    <p className="max-w-xl mt-6">
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                        Voluptatem quo aliquid molestiae hic incidunt beatae placeat accusantium!
                    </p>

                    <button
                        className="px-8 py-3 mt-6 text-sm font-medium tracking-wide text-black capitalize bg-white cursor-pointer ease-in-out shadow-md shadow-black/60 hover:shadow-lg hover:underline rounded-md hover:bg-white/100 transition duration-300"
                    >
                        get in touch
                    </button>

                    <div className="mt-6 md:mt-8">
                        <h3 className="text-gray-300">Follow us</h3>

                        <div className="flex mt-4 -mx-1.5">

                            <a className="mx-1.5 text-white hover:text-sky-200 transition-all duration-300 cursor-pointer ease-in-out">
                                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.6668 6.67334C18.0002 7.00001 17.3468 7.13268 16.6668 7.33334C15.9195 6.49001 14.8115 6.44334 13.7468 6.84201C12.6822 7.24068 11.9848 8.21534 12.0002 9.33334V10C9.83683 10.0553 7.91016 9.07001 6.66683 7.33334C6.66683 7.33334 3.87883 12.2887 9.3335 14.6667C8.0855 15.498 6.84083 16.0587 5.3335 16C7.53883 17.202 9.94216 17.6153 12.0228 17.0113C14.4095 16.318 16.3708 14.5293 17.1235 11.85C17.348 11.0351 17.4595 10.1932 17.4548 9.34801C17.4535 9.18201 18.4615 7.50001 18.6668 6.67268V6.67334Z" />
                                </svg>
                            </a>

                            <a className="mx-1.5  text-white hover:text-sky-200 transition-all duration-300 cursor-pointer ease-in-out">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M15.2 8.80005C16.4731 8.80005 17.694 9.30576 18.5941 10.2059C19.4943 11.1061 20 12.327 20 13.6V19.2H16.8V13.6C16.8 13.1757 16.6315 12.7687 16.3314 12.4687C16.0313 12.1686 15.6244 12 15.2 12C14.7757 12 14.3687 12.1686 14.0687 12.4687C13.7686 12.7687 13.6 13.1757 13.6 13.6V19.2H10.4V13.6C10.4 12.327 10.9057 11.1061 11.8059 10.2059C12.7061 9.30576 13.927 8.80005 15.2 8.80005Z" />
                                    <path d="M7.2 9.6001H4V19.2001H7.2V9.6001Z" />
                                    <path d="M5.6 7.2C6.48366 7.2 7.2 6.48366 7.2 5.6C7.2 4.71634 6.48366 4 5.6 4C4.71634 4 4 4.71634 4 5.6C4 6.48366 4.71634 7.2 5.6 7.2Z" />
                                </svg>
                            </a>

                            <a className="mx-1.5 text-white hover:text-sky-200 transition-all duration-300 cursor-pointer ease-in-out">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M7 10.2222V13.7778H9.66667V20H13.2222V13.7778H15.8889L16.7778 10.2222H13.2222V8.44444C13.2222 8.2087 13.3159 7.9826 13.4826 7.81591C13.6493 7.64921 13.8754 7.55556 14.1111 7.55556H16.7778V4H14.1111C12.9324 4 11.8019 4.46825 10.9684 5.30175C10.1349 6.13524 9.66667 7.2657 9.66667 8.44444V10.2222H7Z" />
                                </svg>
                            </a>

                            <a className="mx-1.5  text-white hover:text-sky-200 transition-all duration-300 cursor-pointer ease-in-out">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M11.9294 7.72275C9.65868 7.72275 7.82715 9.55428 7.82715 11.825C7.82715 14.0956 9.65868 15.9271 11.9294 15.9271C14.2 15.9271 16.0316 14.0956 16.0316 11.825C16.0316 9.55428 14.2 7.72275 11.9294 7.72275Z" />
                                    <path d="M17.1562 7.55495C17.1562 8.08692 16.7277 8.51178 16.1994 8.51178C15.6674 8.51178 15.2425 8.08335 15.2425 7.55495C15.2425 7.02656 15.671 6.59813 16.1994 6.59813C16.7277 6.59813 17.1562 7.02656 17.1562 7.55495Z" />
                                    <path d="M19.8731 8.52606C19.8124 7.24434 19.5197 6.10901 18.5807 5.17361C17.6453 4.23821 16.51 3.94545 15.2282 3.88118C13.9073 3.80621 9.94787 3.80621 8.62689 3.88118C7.34874 3.94188 6.21341 4.23464 5.27444 5.17004C4.33547 6.10544 4.04628 7.24077 3.98201 8.52249C3.90704 9.84347 3.90704 13.8029 3.98201 15.1238C4.04271 16.4056 4.33547 17.5409 5.27444 18.4763C6.21341 19.4117 7.34517 19.7045 8.62689 19.7687C9.94787 19.8437 13.9073 19.8437 15.2282 19.7687C16.51 19.708 17.6453 19.4153 18.5807 18.4763C19.5161 17.5409 19.8089 16.4056 19.8731 15.1238Z" />
                                </svg>
                            </a>

                        </div>
                    </div>
                </div>

                
                <div className="mt-8 lg:w-1/2 lg:mx-6">
                    <div className="w-full px-8 py-10 mx-auto overflow-hidden shadow-lg shadow-white/60 bg-sky-300 opacity-90 rounded-xl ">

                        <h1 className="text-xl font-medium text-gray-700">Contact form</h1>
                        <p className="mt-2 text-gray-500">
                            Ask us anything — we’d love to hear from you
                        </p>

                        <form className="mt-6 space-y-6">

                            <div>
                                <label className="block mb-2 text-sm text-white">Full Name</label>
                                <input type="text" placeholder="John Doe"
                                    className="w-full placeholder:text-white px-5 py-3 border border-white rounded-md focus:ring focus:ring-blue-300 focus:border-blue-500 outline-none" />
                            </div>

                            <div>
                                <label className="block mb-2 text-sm text-white">Email address</label>
                                <input type="email" placeholder="johndoe@example.com" 
                                    className="w-full placeholder:text-white px-5 py-3 border border-white rounded-md focus:ring focus:ring-blue-300 focus:border-blue-500 outline-none" />
                            </div>

                            <div>
                                <label className="block mb-2 text-sm text-white">Message</label>
                                <textarea placeholder="Message"
                                    className="w-full h-32 md:h-48 placeholder:text-white px-5 py-3 border border-white rounded-md resize-none focus:ring focus:ring-blue-300 focus:border-blue-500 outline-none"></textarea>
                            </div>

                            <button
                                className="w-full px-6 py-3 text-sm font-medium tracking-wide text-black bg-white cursor-pointer ease-in-out shadow-md shadow-black/60 hover:shadow-lg hover:underline rounded-md hover:bg-white/100 transition duration-300">
                                get in touch
                            </button>

                        </form>
                    </div>
                </div>

            </div>
        </div>
    </div>
</section>

    </div>
  )
}

export default ContactForm;