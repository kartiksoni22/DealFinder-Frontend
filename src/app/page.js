"use client";
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const chatEndRef = useRef(null);
  
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hey I am Kartik. Tell me what you're looking for." }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/search-results?q=${encodeURIComponent(search.trim())}`);
    }
  };

  // 🚀 SINGLE-CLICK NAVIGATOR
  const navigateToProduct = (prod) => {
    // Ye line seedha product page pe le jayegi
    router.push(`/product?name=${encodeURIComponent(prod.name)}&price=${encodeURIComponent(prod.price)}&image=${encodeURIComponent(prod.img)}&platform=Premium%20Retail&snippet=Trending%20Deal`);
  };

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const userMsg = chatInput.trim();
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setChatInput("");
    setIsTyping(true);

    try {
      const res = await fetch(`http://localhost:8001/chat?message=${encodeURIComponent(userMsg)}`);
      const data = await res.json();
      setMessages(prev => [...prev, { role: "ai", text: data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "ai", text: "Sorry, I couldn't connect to the AI engine." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const categories = [
    { name: "Mobiles", icon: "📱", query: "smartphones 5g latest" },
    { name: "Laptops", icon: "💻", query: "laptops gaming macbook" },
    { name: "Audio", icon: "🎧", query: "tws earbuds headphones" },
    { name: "Smartwatches", icon: "⌚", query: "smartwatches fitness band" },
    { name: "Fashion", icon: "👕", query: "trending clothing fashion" },
    { name: "Footwear", icon: "👟", query: "sneakers running shoes" },
    { name: "TVs & Appliances", icon: "📺", query: "smart tv refrigerators" },
    { name: "Gaming", icon: "🎮", query: "playstation xbox gaming consoles" }
  ];

  const trendingProducts = [
    { name: "Apple iPhone 15 Pro", price: "₹1,34,900", img: "https://raw.githubusercontent.com/bradtraversy/proshop_mern/master/frontend/public/images/phone.jpg" },
    { name: "Sony PlayStation 5 Console", price: "₹44,990", img: "https://raw.githubusercontent.com/bradtraversy/proshop_mern/master/frontend/public/images/playstation.jpg" },
    { name: "Sony Alpha DSLR Camera", price: "₹84,990", img: "https://raw.githubusercontent.com/bradtraversy/proshop_mern/master/frontend/public/images/camera.jpg" },
    { name: "Apple AirPods Pro", price: "₹24,900", img: "https://raw.githubusercontent.com/bradtraversy/proshop_mern/master/frontend/public/images/airpods.jpg" },
    { name: "Logitech Gaming Mouse", price: "₹4,999", img: "https://raw.githubusercontent.com/bradtraversy/proshop_mern/master/frontend/public/images/mouse.jpg" },
    { name: "Amazon Echo Dot", price: "₹3,499", img: "https://raw.githubusercontent.com/bradtraversy/proshop_mern/master/frontend/public/images/alexa.jpg" },
    { name: "Premium Floral Shirt", price: "₹1,499", img: "https://raw.githubusercontent.com/tech2etc/Build-and-Deploy-Ecommerce-Website/main/img/products/f1.jpg" },
    { name: "Vintage Printed Shirt", price: "₹1,299", img: "https://raw.githubusercontent.com/tech2etc/Build-and-Deploy-Ecommerce-Website/main/img/products/f2.jpg" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      <nav className="bg-gray-900 p-4 shadow-md flex items-center justify-between sticky top-0 z-50">
        <div className="text-2xl font-black text-white cursor-pointer" onClick={() => router.push('/')}>
          DealFinder<span className="text-orange-500">Pro</span>
        </div>
        <form onSubmit={handleSearch} className="flex flex-grow max-w-2xl mx-4">
          <input 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products, brands and categories..."
            className="w-full px-4 py-2 rounded-l-md bg-gray-800 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:border-gray-500 transition-colors"
          />
          <button type="submit" className="bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-r-md text-white font-bold transition-colors">
            Search
          </button>
        </form>
      </nav>

      <div className="bg-white shadow-sm overflow-x-auto whitespace-nowrap py-4 px-4 flex justify-start md:justify-center gap-8 border-b border-gray-200 hide-scrollbar">
        {categories.map((cat, idx) => (
          <div key={idx} onClick={() => router.push(`/search-results?q=${cat.query}`)} className="flex flex-col items-center cursor-pointer group hover:-translate-y-1 transition-transform min-w-[70px]">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl mb-2 group-hover:bg-blue-100 group-hover:shadow-inner transition-all">
              {cat.icon}
            </div>
            <span className="text-sm font-bold text-gray-700 group-hover:text-blue-600">{cat.name}</span>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-6">
        <div className="bg-gradient-to-r from-blue-900 to-indigo-800 rounded-2xl p-10 flex flex-col justify-center items-start text-white shadow-lg relative overflow-hidden h-64 cursor-pointer hover:shadow-2xl transition-shadow" onClick={() => router.push('/search-results?q=laptops')}>
          <h2 className="text-4xl font-black mb-2 z-10">The Grand Tech Sale is Live!</h2>
          <p className="text-lg text-blue-200 mb-6 z-10">Up to 40% Off on Premium Laptops & Accessories + Bank Offers.</p>
          <button className="bg-orange-500 px-8 py-3 rounded-lg font-bold z-10 shadow-md hover:bg-orange-600">Explore Now</button>
          <div className="absolute right-0 bottom-0 opacity-20 text-[200px] leading-none transform translate-y-10 translate-x-10">💻</div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-10">
        <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">🔥 Trending Deals Recommended For You</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {trendingProducts.map((prod, idx) => (
            // 🚀 WRAPPER CLICK ONLY (Single Click Logic)
            <div key={idx} onClick={() => navigateToProduct(prod)} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl hover:-translate-y-2 transition-all cursor-pointer flex flex-col items-center text-center group">
              <div className="h-48 w-full flex items-center justify-center mb-4 p-2 bg-white rounded-xl overflow-hidden">
                <img 
                  src={`${prod.img}?v=${idx}`} 
                  alt={prod.name} 
                  className="max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform" 
                />
              </div>
              <h3 className="font-bold text-gray-800 text-sm line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">{prod.name}</h3>
              <p className="text-xl font-black text-orange-600">{prod.price}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Kartik Chatbot remains the same */}
      <div className="fixed bottom-6 right-6 z-50">
        {chatOpen ? (
          <div className="bg-white w-96 rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col animate-fade-in-up h-[450px]">
            <div className="bg-gray-900 text-white p-4 flex justify-between items-center shadow-md z-10">
              <span className="font-bold flex items-center gap-2">🤖 Chat with Kartik</span>
              <button onClick={() => setChatOpen(false)} className="text-gray-400 hover:text-white transition-colors text-xl">✖</button>
            </div>
            <div className="flex-grow p-4 bg-gray-50 overflow-y-auto flex flex-col gap-3">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`p-3 rounded-xl max-w-[85%] text-sm shadow-sm whitespace-pre-wrap ${msg.role === "user" ? "bg-orange-500 text-white rounded-tr-none" : "bg-white border border-gray-200 text-gray-800 rounded-tl-none"}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-3 bg-white border border-gray-200 rounded-xl rounded-tl-none shadow-sm flex gap-1 items-center">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            <form onSubmit={handleChatSubmit} className="p-3 bg-white border-t border-gray-100 flex gap-2">
              <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Type your message..." className="flex-grow bg-gray-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200" disabled={isTyping} />
              <button type="submit" disabled={isTyping} className="bg-orange-500 text-white p-2 px-3 rounded-lg hover:bg-orange-600 transition-colors disabled:bg-gray-400">➤</button>
            </form>
          </div>
        ) : (
          <button onClick={() => setChatOpen(true)} className="bg-gray-900 hover:bg-gray-800 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-3xl transition-transform hover:scale-110 border-4 border-white">🤖</button>
        )}
      </div>
    </div>
  );
}