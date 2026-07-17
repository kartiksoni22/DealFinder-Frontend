"use client";
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function ProductDeepDive() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // 1. Instant Data Extract
  const name = searchParams.get('name') || "Product Details";
  const price = searchParams.get('price') || "Price unavailable";
  const image = searchParams.get('image');
  const platform = searchParams.get('platform') || "Premium Retail";
  const snippet = searchParams.get('snippet') || ""; 
  
  const [data, setData] = useState(null);

  useEffect(() => {
    // Background mein AI analysis call kar rahe hain
    fetch(`http://localhost:8001/ai-analyze?name=${encodeURIComponent(name)}&price=${encodeURIComponent(price)}&platform=${encodeURIComponent(platform)}&snippet=${encodeURIComponent(snippet)}`)
      .then(res => res.json())
      .then(res => { if(res.status === 'success') setData(res.data); })
      .catch(err => console.error("AI fetch error"));
  }, [name, price, platform, snippet]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 font-sans">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <button onClick={() => router.back()} className="m-6 text-sm font-bold text-gray-500 hover:text-gray-900 flex items-center gap-2">← Back</button>

        {/* 🚀 INSTANT LOAD SECTION: Bina wait kiye photo aur naam dikhega */}
        <div className="px-8 pb-8 flex flex-col md:flex-row gap-10 items-start">
          <div className="w-full md:w-1/3 flex items-center justify-center p-6 bg-gray-50 rounded-3xl border border-gray-100">
            <img src={image} alt={name} className="max-h-80 object-contain mix-blend-multiply" />
          </div>
          
          <div className="w-full md:w-2/3">
            <span className="text-xs font-black text-white bg-blue-600 px-3 py-1 rounded-full uppercase tracking-widest">{platform}</span>
            <h1 className="text-3xl font-extrabold text-gray-900 mt-4">{name}</h1>
            <p className="text-4xl font-black text-orange-600 mt-4">{price}</p>
            
            {/* AI Data agar abhi nahi aaya toh simple skeleton ya loading text */}
            {!data ? (
              <div className="mt-8 animate-pulse text-gray-400">Loading deal analysis...</div>
            ) : (
              <div className="mt-6 border border-green-200 rounded-2xl p-5 shadow-sm">
                 <p className="text-sm"><b>🚚 Delivery:</b> {data.offers_and_delivery.delivery}</p>
                 <p className="text-sm mt-2"><b>💳 EMI:</b> {data.offers_and_delivery.emi_options}</p>
              </div>
            )}
          </div>
        </div>

        {/* 🚀 DATA SECTION: Jaise hi data aayega, ye sections fade-in ho jayenge */}
        {data && (
           <div className="p-8 border-t border-gray-100 animate-fade-in">
             <h2 className="text-2xl font-black text-gray-900 mb-6">🔍 Deep Dive Features</h2>
             <div className="grid md:grid-cols-2 gap-6">
                {data.feature_analysis.map((item, idx) => (
                  <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="font-bold text-gray-900">{item.feature}</h3>
                    <p className="text-sm text-gray-600">{item.benefit}</p>
                  </div>
                ))}
             </div>
           </div>
        )}
      </div>
    </div>
  );
}