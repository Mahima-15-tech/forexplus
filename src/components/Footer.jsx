import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";
import { FiPhone, FiMail, FiClock } from "react-icons/fi";
import { IoMdCall } from "react-icons/io";
import { MdOutlineAccessTime } from "react-icons/md";
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <footer className="bg-[#0F1018]">
      {/* Top Border with Center Shine */}
      <div className="h-px w-full bg-linear-to-r from-transparent via-gray-700 to-transparent"></div>

      <div className="max-w-8xl mx-auto px-8 py-12 text-gray-400">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo & Company Info */}
          <div>
              <div className="flex items-center space-x-1">
         <img src="/images/logo.png" alt="" className="w-40 h-26" />
        </div>
            <p className="text-sm text-white/80 mb-6">
              Welcome to India's largest SEBI registered trading & investing
              platform. We offer education, advisory & research services.
            </p>

            {/* SEBI Registered Box */}
            

            {/* Company Details Box */}
            <div className="bg-[#161823] rounded-lg p-4 text-sm space-y-1">
                <p className="mb-2">
                <span className="font-medium text-white">Company Details:</span>
              </p>
              <p >
                <span className="font-medium ">Company Name: </span> 
                <p className="text-white">InvestEdge Solutions
                </p>
              </p>
             
              <p>
                <span className="font-medium">Compliance Officer:</span>
                <p className="text-white">Prakash Yadav</p>
              </p>
              <p>
                <span className="font-medium">Contact Number:</span>
                <p className="text-white">+91 9243661125</p>
              </p>
              <p>
                <span className="font-medium ">Email:</span>
               <p className="text-white text-[13px]">support@investedgesolution.com</p>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
  <h3 className="text-white text-lg mt-10 md:ml-10 font-semibold mb-6">
    Quick Links
  </h3>
  <ul className="space-y-8 md:ml-10 text-md">
    {[
      { name: "About Us", href: "/features" },
      // { name: "Membership", href: "/membership" },
      // { name: "Features", href: "/features" },
      { name: "FAQs", href: "/faq" },
      { name: "Contact Us", href: "/contact" },
      { name: "Investor Charter", href: "/investor" },
      { name: "Complaints", href: "/complaints" },
      // { name: "SEBI Audit Report", href: "/sebi-audit" },
    ].map((link, idx) => (
      <li key={idx}>
        <a
          href={link.href}
          className="cursor-pointer hover:text-white transition-colors"
        >
          {link.name}
        </a>
      </li>
    ))}
  </ul>
</div>


          {/* Company */}
          <div>
            <h3 className="text-white text-lg mt-10 font-semibold mb-6">Company</h3>
           <ul className="space-y-8 text-md">
  {[
    { name: "Disclaimer", href: "/disclaimer" },
    { name: "Disclosure", href: "/disclosure" },
    // { name: "Grievance Policy", href: "/grievance-policy" },
    // { name: "SEBI Scores", href: "/sebi-scores" },
    // { name: "Terms & Conditions", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" }, // 👈
    { name: "Refund Policy", href: "/refund" },
    { name: "AML Policy", href: "/aml" },
  ].map((link, idx) => (
    <li key={idx} className="cursor-pointer hover:text-white transition-colors">
      <Link to={link.href}>{link.name}</Link>
    </li>
  ))}
</ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-white text-lg mt-10 font-semibold mb-6">Contact Us</h3>

            {/* Call Us */}
            <p className="text-md mb-1">Call Us:</p>
            <div className="flex items-center gap-3 mb-3">
              <IoMdCall className="text-lg text-cyan-400" />
              <span className="text-md text-white">
                 &nbsp; +91-9243661125
              </span>
            </div>
            <div className="h-px mt-6 w-10 bg-gray-700 mb-6"></div>

            {/* Working Hours */}
            <p className="text-md mb-1">Working Hours:</p>
            <div className="flex items-center gap-2 mb-3">
              <MdOutlineAccessTime className="text-lg text-orange-400" />
              <span className="text-md text-white">
                9:00 am to 6:00 pm &nbsp; (Mon - Sat)
              </span>
            </div>
            <div className="h-px mt-6 w-10 bg-gray-700 mb-3"></div>

            {/* WhatsApp */}
            <p className="text-md mb-1">Whatsapp Us:</p>
            <div className="flex items-center gap-2 mb-2">
              <FaWhatsapp className="text-lg text-green-500" />
              <span className="text-md text-white">+91-9243661125</span>
            </div>
            
            <div className="h-px mt-6 w-10 bg-gray-700 mb-3"></div>

            {/* Email */}
            <p className="text-md mb-1">Email Us:</p>
            <div className="flex items-center gap-2">
              <FiMail className="text-xl text-yellow-400" />
              <span className="text-sm text-white">support@investedgesolution.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Border with Center Shine */}
      <div className="h-px w-full bg-linear-to-r from-transparent via-gray-700 to-transparent"></div>

      {/* Bottom Bar */}
      <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>Copyright ©2025 InvestEdgeSolution. All rights reserved.</p>
        <div className="flex gap-3 mt-3 md:mt-0">
  {[
    { icon: FaFacebookF, href: "https://www.facebook.com/share/19vHfsbsY5/" },
    { icon: FaLinkedinIn, href: "https://www.linkedin.com/in/prakashinvestedge?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
    { icon: FaInstagram, href: "https://www.instagram.com/investedgesolutionra?utm_source=qr&igsh=dXp5YXJmY3l0NTVw" },
    { icon: FaYoutube, href: "https://www.youtube.com/@investedgesolution" },
    { icon: FaWhatsapp, href: "https://wa.me/919243661125" },
    { icon: FaTimes, href: "https://x.com/investedgesoln?s=21" },
  ].map(({ icon: Icon, href }, idx) => (
    <a
      key={idx}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-600 text-white hover:bg-white hover:text-black transition-colors"
    >
      <Icon size={14} />
    </a>
  ))}
</div>

      </div>
    </footer>
  );
};

export default Footer;
