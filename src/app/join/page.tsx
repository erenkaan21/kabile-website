'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUserPlus } from 'react-icons/fa';

export default function JoinPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="min-h-screen relative flex items-center justify-center">
      {/* Ana Sayfaya Dön butonu */}
      <a href="/" className="fixed top-8 left-8 z-20">
        <button className="flex items-center gap-2 px-5 py-2 bg-white/80 text-orange-600 font-bold rounded-full shadow hover:bg-orange-100 transition-all border border-orange-200">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Ana Sayfaya Dön
        </button>
      </a>
      {/* Arkaplan görseli */}
      <div
        className="fixed inset-0 w-full h-full bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: `url('/arkaplan2.jpg')` }}
        aria-hidden="true"
      />
      <motion.div
        className="w-full max-w-2xl mx-auto bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 relative z-10 flex flex-col items-center justify-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-lg mb-4">
            <FaUserPlus className="text-white text-3xl" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-orange-600 mb-2 text-center">Kabile İş Başvuru Formu</h1>
          <p className="text-lg text-gray-700 text-center">Aşağıdaki formu doldurun. Size en kısa sürede dönüş yapacağız.</p>
        </div>
        {submitted ? (
          <div className="text-green-600 text-xl font-semibold text-center py-12">Başvurunuz alınmıştır, teşekkürler!</div>
        ) : (
          <form
            className="space-y-6 w-full"
            action="https://formspree.io/f/mkgzrwbr"
            method="POST"
            onSubmit={() => setSubmitted(true)}
          >
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Adınız Soyadınız *</label>
              <input type="text" name="adSoyad" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all duration-200 shadow-sm bg-white/90 text-black" />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Doğum Tarihiniz *</label>
              <input type="text" name="dogumTarihi" required placeholder="GG.AA.YYYY" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all duration-200 shadow-sm bg-white/90 text-black" />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Cep Telefonunuz *</label>
              <input type="tel" name="telefon" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all duration-200 shadow-sm bg-white/90 text-black" />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">E-Posta Adresiniz *</label>
              <input type="email" name="email" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all duration-200 shadow-sm bg-white/90 text-black" />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Askerlik Durumunuz *</label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center gap-2 text-black">
                  <input type="radio" name="askerlik" value="Kadınım" required className="accent-orange-500" />
                  <span>Kadınım</span>
                </label>
                <label className="flex items-center gap-2 text-black">
                  <input type="radio" name="askerlik" value="Yaptım" required className="accent-orange-500" />
                  <span>Yaptım</span>
                </label>
                <label className="flex items-center gap-2 text-black">
                  <input type="radio" name="askerlik" value="Yapmadım" required className="accent-orange-500" />
                  <span>Yapmadım</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Medeni Durumunuz *</label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center gap-2 text-black">
                  <input type="radio" name="medeniDurum" value="Evli" required className="accent-orange-500" />
                  <span>Evli</span>
                </label>
                <label className="flex items-center gap-2 text-black">
                  <input type="radio" name="medeniDurum" value="Bekar" required className="accent-orange-500" />
                  <span>Bekar</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Eğitim Durumunuz *</label>
              <div className="flex flex-wrap gap-4 mt-2">
                <label className="flex items-center gap-2 text-black">
                  <input type="radio" name="egitim" value="Hala Öğrenciyim" required className="accent-orange-500" />
                  <span>Hala Öğrenciyim</span>
                </label>
                <label className="flex items-center gap-2 text-black">
                  <input type="radio" name="egitim" value="Lisans Mezunu" required className="accent-orange-500" />
                  <span>Lisans Mezunu</span>
                </label>
                <label className="flex items-center gap-2 text-black">
                  <input type="radio" name="egitim" value="Ön Lisans Mezunu" required className="accent-orange-500" />
                  <span>Ön Lisans Mezunu</span>
                </label>
                <label className="flex items-center gap-2 text-black">
                  <input type="radio" name="egitim" value="Lise Mezunu" required className="accent-orange-500" />
                  <span>Lise Mezunu</span>
                </label>
                <label className="flex items-center gap-2 text-black">
                  <input type="radio" name="egitim" value="Ortaokul Mezunu" required className="accent-orange-500" />
                  <span>Ortaokul Mezunu</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Geçmiş iş deneyimleriniz lütfen yazınız... *</label>
              <textarea name="deneyim" required rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all duration-200 shadow-sm bg-white/90 text-black" />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">DAHA ÖNCE ZİYARET ETTİĞİN BİR İŞLETMEMİZ VAR MI? (BUKABİLE ÖZLÜCE / DELİ KANTİN GÖRÜKLE). GÖZLEMLERİNİZİ BİZİMLE PAYLAŞIR MISINIZ? *</label>
              <textarea name="ziyaretGozlem" required rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all duration-200 shadow-sm bg-white/90 text-black" />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Eklemek istedikleriniz... *</label>
              <textarea name="eklemekIstedikleriniz" required rows={2} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all duration-200 shadow-sm bg-white/90 text-black" />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white text-lg font-bold rounded-xl shadow-lg hover:from-orange-600 hover:to-red-700 transition-all duration-300"
            >
              Başvur
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
} 