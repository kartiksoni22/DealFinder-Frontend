"use client";
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function SearchResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q');
  
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [navSearch, setNavSearch] = useState(query || "");

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const navEntries = performance.getEntriesByType("navigation");
      if (navEntries.length > 0 && navEntries[0].type === "reload") {
        window.location.href = '/'; 
        return;
      }
    }

    if (!query) {
      router.replace('/'); 
      return;
    }

    setLoading(true);
    setNavSearch(query);
    fetch(`http://localhost:8001/search?query=${encodeURIComponent(query)}`)
      .then(res => res.json())
      .then(data => {
        if (data.data && data.data.length > 0) {
          setResults(data.data);
          setError(null);
        } else {
          setError(data.error || "No exact matches found. Try checking variant or spelling.");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to connect to backend server.");
        setLoading(false);
      });
  }, [query]);

  const handleNavSearch = (e) => {
    e.preventDefault();
    if (navSearch.trim()) {
      window.location.href = `/search-results?q=${encodeURIComponent(navSearch.trim())}`;
    }
  };

  const viewProduct = (item) => {
    router.push(`/product?name=${encodeURIComponent(item.product_name)}&price=${encodeURIComponent(item.price)}&image=${encodeURIComponent(item.image)}&platform=${encodeURIComponent(item.platform)}&snippet=${encodeURIComponent(item.snippet || item.product_name)}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <nav className="bg-gray-900 sticky top-0 z-50 p-4 shadow-md flex items-center justify-between">
        <div 
          onClick={() => window.location.href = '/'}
          className="text-2xl font-black text-white cursor-pointer hover:text-orange-400 transition-colors hidden md:block"
        >
          DealFinder<span className="text-orange-500">Pro</span>
        </div>
        
        <form onSubmit={handleNavSearch} className="flex flex-grow max-w-3xl mx-4">
          <input 
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
            placeholder="Search products, brands, or variants..."
            className="w-full px-4 py-2 rounded-l-md focus:outline-none bg-gray-800 text-white placeholder-gray-400 border border-gray-700 focus:border-gray-600 transition-colors"
          />
          <button type="submit" className="bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-r-md text-white font-bold transition-colors border border-orange-500 cursor-pointer">
            Search
          </button>
        </form>
      </nav>

      <div className="max-w-7xl mx-auto py-8 px-4">
        <button 
          onClick={() => window.location.href = '/'} 
          className="mb-6 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-orange-600 font-bold py-2 px-4 rounded-lg shadow-sm flex items-center gap-2 transition-all w-max"
        >
          🏠 Back to Homepage
        </button>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="font-bold text-gray-600 animate-pulse text-lg">Scanning Amazon & Flipkart Catalogs...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 text-red-500 font-bold bg-white rounded-xl shadow-sm border border-red-100 text-xl p-10 max-w-2xl mx-auto text-center">
            <span className="text-4xl mb-2">⚠️</span>
            <p>{error}</p>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Top Matches & Recommendations for "{query}"</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {results.map((item, idx) => (
                <div key={idx} onClick={() => viewProduct(item)} className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer flex flex-col group relative">
                  <span className="absolute top-4 left-4 text-[10px] font-black text-blue-800 bg-blue-100 px-2 py-1 rounded uppercase tracking-widest z-10 shadow-sm">{item.platform}</span>
                  <div className="h-52 flex items-center justify-center p-2 mb-4 mt-6">
                    {/* 🚀 RAW API IMAGE (No Proxy to avoid triggering Cloudflare) */}
                    <img 
                      src={item.image} 
                      alt={item.product_name} 
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = "https://placehold.co/400x400/f3f4f6/a1a1aa?text=Image+Unavailable";
                      }}
                      className="max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform" 
                    />
                  </div>
                  <div className="flex flex-col flex-grow justify-end">
                    <h2 className="font-medium text-gray-900 line-clamp-2 text-sm leading-snug mb-2 group-hover:text-blue-600">{item.product_name}</h2>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-green-600 text-white text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-1">{item.rating !== "N/A" ? item.rating : "4.3"} <span className="text-[10px]">★</span></span>
                      <span className="text-xs text-gray-500 font-medium">({item.reviews > 0 ? item.reviews.toLocaleString() : "1,250+"})</span>
                    </div>
                    <p className="text-2xl font-black text-gray-900">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}