'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ContactPage() {
  return (
    <div className="min-h-screen relative">
      {/* Background Image - Same as homepage */}
      <div 
        className="fixed inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/arkaplan2.jpg')`
        }}
      />
      
      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
        <Link href="/">
          <button className="group flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-full shadow-lg hover:bg-white/20 transition-all duration-300 font-heading">
            <svg className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m7-7l-7 7 7 7" />
            </svg>
            Ana Sayfa
          </button>
        </Link>
        <Link href="/">
          <h1 className="text-2xl font-tribal font-bold text-orange-400 tracking-wider hover:text-orange-300 transition-colors">
            KABILE
          </h1>
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative py-16 px-8">        
        {/* Spacer for navigation */}
        <div className="h-8"></div>
        
        <motion.div
          className="relative z-10 text-center w-full"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-tribal font-bold text-white mb-8 drop-shadow-2xl">
            İletişim
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 drop-shadow-lg max-w-4xl mx-auto font-heading">
            Bizimle iletişime geçin ve unutulmaz bir deneyim yaşayın
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="relative z-10 px-4 pb-20">
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Address & Map */}
            <motion.div
              className="lg:col-span-2 bg-white/5 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
                              <h3 className="text-2xl font-bold text-white mb-8 flex items-center justify-center lg:justify-start font-heading">
                  <svg className="w-8 h-8 mr-3 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Adresimiz
                </h3>
                <p className="text-gray-300 text-lg mb-8 text-center lg:text-left font-heading">
                  29 Ekim, Ahmet Taner Kışlalı Blv No:43<br />
                  16285 Nilüfer/Bursa
                </p>
              
              {/* Google Maps Embed */}
              <div className="rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3048.5445274837373!2d29.023845315403842!3d40.22638887935467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14ca133a47f2c92d%3A0x4e0ef0d4e1f0d56c!2sAhmet%20Taner%20K%C4%B1%C5%9Flal%C4%B1%20Blv%20No%3A43%2C%2016285%20Nil%C3%BCfer%2FBursa!5e0!3m2!1str!2str!4v1621234567890!5m2!1str!2str"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="filter grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {/* Contact Methods */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-10 shadow-2xl border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-10 text-center font-heading">İletişim</h3>
                
                <div className="space-y-8">
                  {/* Phone */}
                  <motion.a 
                    href="tel:+905551234567" 
                    className="flex items-center p-8 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group border border-white/5"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mr-8 group-hover:scale-110 transition-transform shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div className="space-y-1">
                      <p className="text-white font-semibold text-xl font-heading">Telefon</p>
                      <p className="text-gray-400 text-lg font-heading">+90 555 123 45 67</p>
                    </div>
                  </motion.a>

                  {/* Email */}
                  <motion.a 
                    href="mailto:info@bukabile.com" 
                    className="flex items-center p-8 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group border border-white/5"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mr-8 group-hover:scale-110 transition-transform shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="space-y-1">
                      <p className="text-white font-semibold text-xl font-heading">E-posta</p>
                      <p className="text-gray-400 text-lg font-heading">info@bukabile.com</p>
                    </div>
                  </motion.a>

                  {/* WhatsApp */}
                  <motion.a 
                    href="https://wa.me/905551234567" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center p-8 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group border border-white/5"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mr-8 group-hover:scale-110 transition-transform shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                      </svg>
                    </div>
                    <div className="space-y-1">
                      <p className="text-white font-semibold text-xl font-heading">WhatsApp</p>
                      <p className="text-gray-400 text-lg font-heading">Hızlı mesaj</p>
                    </div>
                  </motion.a>
                </div>
              </div>

              {/* Working Hours */}
              <motion.div 
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-10 shadow-2xl border border-white/10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <h3 className="text-2xl font-bold text-white mb-10 flex items-center justify-center font-heading">
                  <svg className="w-8 h-8 mr-3 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Çalışma Saatleri
                </h3>
                <div className="space-y-6">
                  <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg border border-white/5">
                    <span className="text-gray-300 text-lg font-medium font-heading">Pazartesi - Perşembe</span>
                    <span className="text-orange-400 font-semibold text-xl font-heading">11:00 - 23:00</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg border border-white/5">
                    <span className="text-gray-300 text-lg font-medium font-heading">Cuma - Cumartesi</span>
                    <span className="text-orange-400 font-semibold text-xl font-heading">11:00 - 24:00</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg border border-white/5">
                    <span className="text-gray-300 text-lg font-medium font-heading">Pazar</span>
                    <span className="text-orange-400 font-semibold text-xl font-heading">12:00 - 22:00</span>
                  </div>
                </div>
              </motion.div>

              {/* Social Media - Only Instagram */}
              <motion.div 
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-10 shadow-2xl border border-white/10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <h3 className="text-2xl font-bold text-white mb-10 text-center font-heading">Sosyal Medya</h3>
                <div className="flex justify-center mb-6">
                  <motion.a 
                    href="https://www.instagram.com/bukabile/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white/10"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.40s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </motion.a>
                </div>
                <p className="text-center text-gray-400 text-xl font-medium font-heading">@bukabile</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
} 