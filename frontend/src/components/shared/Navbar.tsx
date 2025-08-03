import React from "react";
import { ConnectButton } from "@mysten/dapp-kit";

const NavBar: React.FC = () => {

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <nav className="flex justify-between items-center py-8">
          <div className="flex items-center">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-yellow-300 rounded-full blur-md opacity-30"></div>
              <img 
                src="/darkMatter.jpg" 
                alt="DarkMatter Coin"
                className="relative w-10 h-10 rounded-full object-cover z-10 border border-yellow-500/50"
              />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-500 to-yellow-300 bg-clip-text text-transparent ml-3">
              DarkMatter
            </h1>
          </div>
          <div className="hidden md:flex space-x-8">
            {['Home', 'Tokenomics', 'Roadmap', 'Team', 'Whitepaper'].map(item => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-yellow-400 transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
          <button className="bg-gradient-to-r from-yellow-600 to-yellow-800 hover:from-yellow-500 hover:to-yellow-700 text-black font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105">
            Buy Now
          </button>
          <ConnectButton />
        </nav>
        </div>
  );
};

export default NavBar;
