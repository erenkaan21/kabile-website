'use client';

import React from 'react';

export default function EventsPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-50 to-red-100 py-16 px-4">
      <div className="w-full max-w-2xl bg-white/80 rounded-2xl shadow-2xl p-8 flex flex-col items-center">
        <h1 className="text-4xl font-bold text-orange-600 mb-6 text-center">Bu Haftanın Etkinliği</h1>
        <img src="/nanaka1.webp" alt="Etkinlik görseli" className="w-full max-w-md rounded-xl shadow-lg mb-6 object-cover" />
        <p className="text-lg text-gray-700 text-center">Her hafta güncellenen etkinliklerimiz için bizi takip edin! Bu haftanın etkinliği: Nanaka Sushi Workshop.</p>
      </div>
    </div>
  );
} 