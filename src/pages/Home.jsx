import React from 'react';
import { Link } from 'react-router-dom';


export default function Home() {
  const cards = [
    { title: "డిజిటల్ శిక్షణ", sub: "Digital Training", color: "bg-violet-600", icon: "📱", path: "/training" },
    { title: "విద్యార్థి మిత్ర", sub: "Student Portal", color: "bg-indigo-600", icon: "🎓", path: "/student" },
    { title: "రైతు మిత్ర", sub: "Farmer Services", color: "bg-blue-700", icon: "🌱", path: "/farmer" },
    { title: "ప్రభుత్వ సేవలు", sub: "Govt Services", color: "bg-violet-600", icon: "🏛️", path: "/services" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Top Header */}
      <header className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-4xl font-bold text-blue-900 font-teluguTitle">మన డిజిటల్ మిత్ర</h1>
        <button className="text-5xl text-white px-4 py-2 rounded-full font-bold animate-pulse">
            🌐
        </button>
      </header>

      {/* Main Grid */}
      <main className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {cards.map((card, index) => (
          
          <Link 
            to={card.path} 
            key={index} 
            className={`${card.color} text-white p-8 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center transition active:scale-95 hover:opacity-90`}
          >
            <span className="text-6xl mb-4">{card.icon}</span>
            <h2 className="text-3xl font-bold mb-1 font-teluguTitle">{card.title}</h2>
            <p className="text-lg opacity-90 font-teluguBody">{card.sub}</p>
          </Link>
        ))}
      </main>

      {/* Footer */}
      <footer className="mt-10 p-8 text-center text-gray-500 border-t font-teluguBody">
        <p>భారత ప్రభుత్వ డిజిటల్ ఇండియా చొరవతో...</p>
      </footer>
    </div>
  );
}