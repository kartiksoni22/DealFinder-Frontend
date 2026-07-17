import Link from 'next/link';

export default function DealCard({ deal }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col relative group">
      
      {/* Discount Badge */}
      {deal.discount_badge && (
        <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-black px-3 py-1.5 rounded-full z-10 shadow-sm flex items-center gap-1 animate-pulse">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 stroke-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
          {deal.discount_badge}
        </div>
      )}

      {/* Product Image */}
      <div className="h-60 w-full bg-white relative p-4 flex justify-center items-center overflow-hidden">
         <img 
            src={deal.image} 
            alt={deal.product_name} 
            className="max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" 
         />
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-grow bg-gray-50 border-t border-gray-100">
         <div className="text-[10px] text-gray-500 mb-1 font-bold tracking-widest uppercase">{deal.platform}</div>
         <h3 className="text-gray-900 font-bold text-sm line-clamp-2 mb-2 h-10" title={deal.product_name}>
            {deal.product_name}
         </h3>
         
         <div className="flex items-center gap-1 mb-3">
           <span className="text-amber-500 text-sm">⭐ {deal.rating}</span>
           <span className="text-xs text-gray-400 font-medium">({deal.reviews_count} reviews)</span>
         </div>
         
         <div className="mt-auto">
           {/* Price Section */}
           <div className="flex items-baseline gap-2">
             <span className="text-3xl font-black text-gray-900">{deal.price}</span>
             {deal.original_price && (
               <span className="text-sm text-gray-400 line-through font-medium">{deal.original_price}</span>
             )}
           </div>
           
           {/* Savings Tag */}
           {deal.savings_tag && (
             <div className="text-emerald-600 text-sm font-extrabold mt-1 flex items-center gap-1 bg-emerald-50 w-fit px-2 py-0.5 rounded">
               💰 {deal.savings_tag}
             </div>
           )}

           {/* --- 🧠 THE DATA PIPELINE LINK (REAL OFFERS & EMI) --- */}
           <div className="mt-3 text-[11px] font-bold text-gray-500 flex flex-col gap-1.5 border-t border-gray-200 pt-3">
             
             {/* Bank Offer from Backend */}
             <span className="flex items-center gap-1.5 text-blue-700">
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
               {deal.bank_offer || "Check platform for active bank offers"}
             </span>

             {/* EMI Info from Backend */}
             {deal.emi_info && (
                 <span className="flex items-center gap-1.5 text-gray-600">
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                   {deal.emi_info}
                 </span>
             )}
           </div>
         </div>
         
         {/* 🚀 NEW TAB LINK (E-Commerce Standard) */}
         <Link 
            href={`/product?name=${encodeURIComponent(deal.product_name)}&price=${encodeURIComponent(deal.price)}&image=${encodeURIComponent(deal.image)}&link=${encodeURIComponent(deal.link)}&platform=${encodeURIComponent(deal.platform)}`} 
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 w-full bg-gradient-to-r from-orange-400 to-amber-500 hover:from-orange-500 hover:to-amber-600 text-white font-bold py-3 rounded-xl text-center shadow-lg hover:shadow-orange-500/30 transition-all block"
          >
           View Deep Details ⚡
         </Link>
      </div>
    </div>
  );
}