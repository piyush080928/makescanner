import React from "react";

function Faq() {
  return(
    <section className=" dark:bg-gray-900">
    <div className="container px-6 py-12 mx-auto">
        <h1 className="text-2xl font-semibold text-gray-800 lg:text-3xl dark:text-white">
            Frequently Asked Questions
        </h1>

        <div className="grid grid-cols-1 gap-8 mt-8 lg:mt-16 md:grid-cols-2 xl:grid-cols-3">

            {/* FAQ 1 */}
            <div>
                <div className="inline-block p-3 text-white bg-blue-600 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>

                <div>
                    <h1 className="text-xl font-semibold text-gray-700 dark:text-white">
                        Do I need an account to generate a QR code?
                    </h1>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-300">
                        You can preview QR codes without an account, but to save them, manage them, or access them later from your dashboard, you must log in or sign up first.
                    </p>
                </div>
            </div>

            {/* FAQ 2 */}
            <div>
                <div className="inline-block p-3 text-white bg-blue-600 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>

                <div>
                    <h1 className="text-xl font-semibold text-gray-700 dark:text-white">
                        Are my saved QR codes stored permanently?
                    </h1>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-300">
                        Yes, all QR codes saved to your account stay in the “My QRs” dashboard unless you manually delete them. You can access them anytime after logging in.
                    </p>
                </div>
            </div>

            {/* FAQ 3 */}
            <div>
                <div className="inline-block p-3 text-white bg-blue-600 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>

                <div>
                    <h1 className="text-xl font-semibold text-gray-700 dark:text-white">
                        Can I share my QR code directly?
                    </h1>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-300">
                        Absolutely. Every generated QR code comes with a share link option that lets you quickly share it through social media, email, or messaging apps.
                    </p>
                </div>
            </div>

            {/* FAQ 4 */}
            <div>
                <div className="inline-block p-3 text-white bg-blue-600 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>

                <div>
                    <h1 className="text-xl font-semibold text-gray-700 dark:text-white">
                        Can I edit my QR code after generating it?
                    </h1>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-300">
                        Once a QR code is generated, its design remains the same. However, you can always create a new updated version and save it again in your account.
                    </p>
                </div>
            </div>

            {/* FAQ 5 */}
            <div>
                <div className="inline-block p-3 text-white bg-blue-600 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>

                <div>
                    <h1 className="text-xl font-semibold text-gray-700 dark:text-white">
                        Is my data secure on this platform?
                    </h1>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-300">
                        Yes. All saved QR codes and account details are stored securely. Only you can access your generated codes through your account.
                    </p>
                </div>
            </div>

            {/* FAQ 6 */}
            <div>
                <div className="inline-block p-3 text-white bg-blue-600 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>

                <div>
                    <h1 className="text-xl font-semibold text-gray-700 dark:text-white">
                        What file formats can I download the QR in?
                    </h1>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-300">
                        You can download your QR code as PNG. We plan to add more formats like SVG and PDF in future updates.
                    </p>
                </div>
            </div>

        </div>
    </div>
    <h1 className="bg-sky-200 text-white h-[2vh] mt-[15px]">.</h1>
</section>

  )
}

export default Faq;