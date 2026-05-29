"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Calendar } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission logic here
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="w-full bg-[#002259] py-16 lg:py-24 relative overflow-hidden">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('https://storage.googleapis.com/msgsndr/DWO79D5iczhTKL6AxRzY/media/68b9119b32a23036a8a8f68b.jpeg')"
        }}
      />
      <div className="absolute inset-0 bg-[#002259]/80" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-white text-lg mb-2">Request Pickup</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Safeguard Your Environment: Expert Asbestos Removal Services at Your Doorstep!
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Please complete the form to request a quote, and we'll get in touch with you. Alternatively, you can call us, and our specialists will be happy to assist you!
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Left Column - Features */}
          <div className="lg:w-1/2 space-y-6">
            
            {/* Trusted Survey Specialists */}
            <div className="flex items-start gap-4">
              <div className="bg-[#257830] rounded-full p-3 flex-shrink-0">
                <Calendar size={24} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Trusted Survey Specialists
                </h3>
                <p className="text-gray-300">
                  Trusted experts delivering safe asbestos surveys and removal services.
                </p>
              </div>
            </div>

            {/* Safe Asbestos Removal */}
            <div className="flex items-start gap-4">
              <div className="bg-[#257830] rounded-full p-3 flex-shrink-0">
                <Phone size={24} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Safe Asbestos Removal
                </h3>
                <p className="text-gray-300">
                  Reliable asbestos inspection, surveying, and safe removal services.
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="mt-8 pt-8 border-t border-white/20">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-[#257830] rounded-full p-3 flex-shrink-0">
                  <MapPin size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white">Address</p>
                  <p className="text-gray-300 text-sm">153B Princess Rd, Manchester M14 4RE, United Kingdom</p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-4">
                <div className="bg-[#257830] rounded-full p-3 flex-shrink-0">
                  <Phone size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <p className="text-gray-300 text-sm">+44 161 524 4765</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#257830] rounded-full p-3 flex-shrink-0">
                  <Mail size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p className="text-gray-300 text-sm">info@axelasbestos.co.uk</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-xl p-6 lg:p-8 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e09109] focus:border-transparent transition duration-300"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e09109] focus:border-transparent transition duration-300"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e09109] focus:border-transparent transition duration-300"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                    Service Required *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e09109] focus:border-transparent transition duration-300"
                  >
                    <option value="">Select a service</option>
                    <option value="testing">Asbestos Testing and Survey</option>
                    <option value="roof">Asbestos Roof Removal</option>
                    <option value="garage">Asbestos Garage Removal</option>
                    <option value="industrial">Industrial Asbestos Removal</option>
                    <option value="commercial">Commercial Asbestos Removal</option>
                    <option value="domestic">Domestic Asbestos Removal</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e09109] focus:border-transparent transition duration-300 resize-none"
                    placeholder="Tell us about your asbestos removal needs..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#e09109] hover:bg-[#c97f07] text-white font-bold py-4 rounded-full transition duration-300 text-lg"
                >
                  Make An Appointment
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
