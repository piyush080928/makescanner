import React from "react";
import ContactForm from "../Contact/ContactForm";
import Faq from '../Contact/Faq'
import Footer from '../Footer/Footer'

function Contact() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-r from-slate-50 to-sky-300">

      {/* contact form */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-6">
        <ContactForm />
      </div>

      {/* FAQ */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 mt-6">
        <Faq />
      </div>

      {/* Footer */}
      <div className="w-full mt-10">
        <Footer />
      </div>

    </div>
  );
}

export default Contact;
