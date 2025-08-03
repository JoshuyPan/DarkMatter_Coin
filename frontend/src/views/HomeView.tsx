import { useState } from "react";

const HomeView = () => {
  const [copied, setCopied] = useState(false);
  
  const contractAddress = "0x046e5c56f9ce89e50081def46babac24ce98654870bc257fc0259abcd3eb308a";
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white overflow-x-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?ixlib=rb-4.0.3')] bg-cover opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black opacity-90"></div>
        
        {/* Stars */}
        {[...Array(100)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3}px`,
              height: `${Math.random() * 3}px`,
              opacity: Math.random() * 0.8 + 0.2
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        
        
       {/* Hero Section */}
        <section id="home" className="py-20 md:py-32 flex flex-col items-center text-center">
          <div className="relative mb-8">
            <div className="absolute -inset-4 bg-gradient-to-r from-yellow-500 to-transparent rounded-full opacity-50 blur-xl"></div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 blur-sm opacity-10"></div>
            <div className="relative w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden">
              <img 
                src="/darkMatter.jpg" 
                alt="DarkMatter Coin"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 rounded-full border-2 border-yellow-500/50"></div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-500 to-yellow-300 bg-clip-text text-transparent">
            DarkMatter
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-10 text-gray-300">
            The cosmic currency powering the notorious game Chibs. 
            DarkMatter isn't just a token - it's the gravitational force holding the crypto galaxy together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-gradient-to-r from-yellow-600 to-yellow-800 hover:from-yellow-500 hover:to-yellow-700 text-black font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
              Explore Chibs
            </button>
            <button className="border-2 border-yellow-600 hover:bg-yellow-600/10 text-yellow-400 font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
              White Paper
            </button>
          </div>
        </section>
        
        {/* Tokenomics */}
        <section id="tokenomics" className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-500 to-yellow-300 bg-clip-text text-transparent">
              Tokenomics
            </h2>
            <p className="text-xl max-w-2xl mx-auto text-gray-400">
              The gravitational distribution of DarkMatter across the crypto universe
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-900/50 backdrop-blur-sm border border-yellow-800/30 rounded-xl p-6 shadow-lg">
              <h3 className="text-2xl font-semibold mb-4 text-yellow-400">Distribution</h3>
              <div className="space-y-4">
                {[
                  { name: "Liquidity Pool", percent: 60, color: "from-yellow-500 to-yellow-700" },
                  { name: "Community Rewards", percent: 20, color: "from-yellow-600 to-yellow-800" },
                  { name: "Team & Development", percent: 10, color: "from-yellow-700 to-yellow-900" },
                  { name: "Marketing", percent: 5, color: "from-yellow-800 to-yellow-900" },
                  { name: "Burn", percent: 5, color: "from-gray-700 to-gray-900" },
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-300">{item.name}</span>
                      <span className="text-yellow-400">{item.percent}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2.5">
                      <div 
                        className={`h-2.5 rounded-full bg-gradient-to-r ${item.color}`}
                        style={{ width: `${item.percent}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-900/50 backdrop-blur-sm border border-yellow-800/30 rounded-xl p-6 shadow-lg">
              <h3 className="text-2xl font-semibold mb-4 text-yellow-400">Token Details</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg text-gray-400 mb-2">Total Supply</h4>
                  <p className="text-2xl text-yellow-300">10,000,000,000 DM</p>
                </div>
                <div>
                  <h4 className="text-lg text-gray-400 mb-2">Contract Address</h4>
                  <div className="flex items-center">
                    <code className="bg-gray-800 p-2 rounded-lg text-sm truncate mr-2">
                      {contractAddress}
                    </code>
                    <button 
                      onClick={copyToClipboard}
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${
                        copied 
                          ? 'bg-green-600 text-white' 
                          : 'bg-yellow-600 hover:bg-yellow-700 text-black'
                      } transition-colors`}
                    >
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg text-gray-400 mb-2">Blockchain</h4>
                  <p className="text-xl text-yellow-300">Sui Testnet</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Roadmap */}
        <section id="roadmap" className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-500 to-yellow-300 bg-clip-text text-transparent">
              Cosmic Roadmap
            </h2>
            <p className="text-xl max-w-2xl mx-auto text-gray-400">
              Our journey through the stars to dominate the meme coin universe
            </p>
          </div>
          
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-yellow-500 via-yellow-700 to-transparent"></div>
            
            {/* Timeline items */}
            <div className="space-y-16">
              {[
                { 
                  phase: "Phase 1: Launch", 
                  date: "Q3 2023", 
                  items: ["Token Creation", "Website Launch", "Initial Liquidity Pool", "Community Building"],
                  position: "left"
                },
                { 
                  phase: "Phase 2: Expansion", 
                  date: "Q4 2023", 
                  items: ["CEX Listings", "Marketing Campaign", "Staking Platform", "Community Events"],
                  position: "right"
                },
                { 
                  phase: "Phase 3: Ecosystem", 
                  date: "Q1 2024", 
                  items: ["DarkMatter NFT Collection", "Game Integration", "Merchandise Store", "Charity Partnerships"],
                  position: "left"
                },
                { 
                  phase: "Phase 4: Universe", 
                  date: "Q2 2024", 
                  items: ["Mobile Wallet", "Cross-chain Integration", "DAO Implementation", "Cosmic Metaverse"],
                  position: "right"
                }
              ].map((phase, index) => (
                <div 
                  key={index} 
                  className={`flex ${phase.position === 'left' ? 'flex-row' : 'flex-row-reverse'} items-center`}
                >
                  <div className="w-1/2 px-4">
                    <div className="bg-gray-900/50 backdrop-blur-sm border border-yellow-800/30 rounded-xl p-6 shadow-lg relative">
                      <div className="absolute top-6 -left-2 w-4 h-4 bg-yellow-500 rounded-full"></div>
                      <div className="text-yellow-400 font-semibold mb-1">{phase.date}</div>
                      <h3 className="text-xl font-bold mb-3">{phase.phase}</h3>
                      <ul className="space-y-2">
                        {phase.items.map((item, i) => (
                          <li key={i} className="flex items-start">
                            <div className="text-yellow-500 mr-2">✦</div>
                            <span className="text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Team */}
        <section id="team" className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-500 to-yellow-300 bg-clip-text text-transparent">
              Cosmic Council
            </h2>
            <p className="text-xl max-w-2xl mx-auto text-gray-400">
              The brilliant minds navigating our journey through the crypto cosmos
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Orion Nebula", role: "Founder" },
              { name: "Andromeda Galaxy", role: "Lead Developer" },
              { name: "Sirius Blackhole", role: "Marketing Director" },
              { name: "Polaris Star", role: "Community Manager" },
            ].map((member, index) => (
              <div 
                key={index} 
                className="bg-gray-900/50 backdrop-blur-sm border border-yellow-800/30 rounded-xl p-6 text-center hover:border-yellow-600 transition-colors duration-300"
              >
                <div className="mx-auto mb-4 w-24 h-24 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center">
                  <div className="bg-black w-20 h-20 rounded-full"></div>
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-yellow-400">{member.role}</p>
                <div className="flex justify-center space-x-3 mt-4">
                  {['twitter', 'telegram', 'discord', 'github'].map((social) => (
                    <button 
                      key={social}
                      className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-yellow-600 hover:text-black transition-colors"
                    >
                      <span className="sr-only">{social}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Footer */}
        <footer className="py-12 border-t border-yellow-900/50 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="bg-yellow-500 w-8 h-8 rounded-full flex items-center justify-center mr-2">
                  <div className="bg-black w-6 h-6 rounded-full"></div>
                </div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-yellow-500 to-yellow-300 bg-clip-text text-transparent">
                  DarkMatter
                </h3>
              </div>
              <p className="text-gray-400">
                The cosmic currency powering the universe's most mysterious economy.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-yellow-400">Navigation</h4>
              <ul className="space-y-2">
                {['Home', 'Tokenomics', 'Roadmap', 'Team', 'Whitepaper'].map(item => (
                  <li key={item}>
                    <a 
                      href={`#${item.toLowerCase()}`} 
                      className="text-gray-400 hover:text-yellow-400 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-yellow-400">Resources</h4>
              <ul className="space-y-2">
                {['Whitepaper', 'Audit Report', 'GitHub', 'FAQ'].map(item => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-yellow-400">Join Our Community</h4>
              <div className="flex space-x-4 mb-6">
                {['twitter', 'telegram', 'discord', 'reddit'].map((social) => (
                  <button 
                    key={social}
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-yellow-600 hover:text-black transition-colors"
                  >
                    <span className="sr-only">{social}</span>
                  </button>
                ))}
              </div>
              <p className="text-gray-400">
                © 2023 DarkMatter. All rights reserved across the cosmos.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default HomeView;
