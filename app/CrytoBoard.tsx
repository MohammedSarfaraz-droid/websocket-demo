// @ts-nocheck
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  SiBitcoin,
  SiEthereum,
  SiDogecoin,
  SiSolana,
  SiRipple,
} from "react-icons/si";

// Define our coins OUTSIDE the component so it doesn't cause React warnings
const coins = [
  { name: "BTC", pair: "btcusdt", icon: SiBitcoin, color: "text-amber-400" },
  { name: "ETH", pair: "ethusdt", icon: SiEthereum, color: "text-cyan-400" },
  { name: "DOGE", pair: "dogeusdt", icon: SiDogecoin, color: "text-yellow-300" },
  { name: "SOL", pair: "solusdt", icon: SiSolana, color: "text-purple-400" },
  { name: "XRP", pair: "xrpusdt", icon: SiRipple, color: "text-blue-400" },
];

export default function CrytoBoard() {
  // State: stores the current price for each coin
  const [prices, setPrices] = useState({});
  
  // State: stores the color (green/red) for each coin based on price movement
  const [priceColors, setPriceColors] = useState({});
  
  // State: shows if we're connected to the server
  const [connectionStatus, setConnectionStatus] = useState("Connecting...");
  
  // State: stores the last time we received an update
  const [lastUpdateTime, setLastUpdateTime] = useState("");

  // This runs ONCE when the page loads
  useEffect(() => {
    // Object to store all our WebSocket connections
    const websockets = {};

    // Create a WebSocket connection for each coin
    coins.forEach((coin) => {
      // Step 1: Create WebSocket URL for this coin
      const websocketUrl = `wss://stream.binance.com:9443/ws/${coin.pair}@trade`;
      
      // Step 2: Open a new WebSocket connection
      const ws = new WebSocket(websocketUrl);

      // Step 3: What happens when connection opens?
      ws.onopen = () => {
        setConnectionStatus("🟢 Connected to Binance");
      };

      // Step 4: What happens when we receive new price data?
      ws.onmessage = (event) => {
        // Parse the JSON data we received
        const data = JSON.parse(event.data);
        
        // Extract the price from the data (data.p contains the price)
        const newPrice = parseFloat(data.p);

        // Update the prices state
        setPrices((oldPrices) => {
          const previousPrice = oldPrices[coin.name];
          
          // Determine color: green if up, red if down
          if (previousPrice !== undefined) {
            if (newPrice > previousPrice) {
              setPriceColors((prev) => ({ 
                ...prev, 
                [coin.name]: "text-green-400" 
              }));
            } else if (newPrice < previousPrice) {
              setPriceColors((prev) => ({ 
                ...prev, 
                [coin.name]: "text-red-400" 
              }));
            }
          }

          // Return updated prices object
          return { ...oldPrices, [coin.name]: newPrice };
        });

        // Update the time
        setLastUpdateTime(new Date().toLocaleTimeString());
      };

      // Step 5: What happens if connection closes?
      ws.onclose = () => {
        setConnectionStatus("🔴 Disconnected");
      };

      // Step 6: What happens if there's an error?
      ws.onerror = () => {
        setConnectionStatus("⚠️ Connection Error");
      };

      // Save this WebSocket so we can close it later
      websockets[coin.name] = ws;
    });

    // CLEANUP: Close all connections when user leaves the page
    return () => {
      Object.values(websockets).forEach((socket) => {
        socket.close();
      });
    };
  }, []); // Empty array = run only once when page loads

  // Function to reconnect (just reload the page)
  const handleReconnect = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">
      {/* Back Arrow Button */}
      <div className="w-full flex items-center px-6 pt-6">
        <Link href="/" legacyBehavior>
          <a className="flex items-center gap-2 text-green-400 hover:text-green-300 font-semibold text-lg transition">
            <span className="text-2xl">&larr;</span> <span>Back Home</span>
          </a>
        </Link>
      </div>
      
      {/* Top Header */}
      <header className="w-full flex items-center justify-between px-6 py-4 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <span className="text-3xl">💹</span>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-400">
            CryptoBoard
          </h1>
        </div>
        <p className="text-sm text-gray-400">{connectionStatus}</p>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center p-6">
        
        {/* Grid of Crypto Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-10 w-full max-w-7xl">
          {coins.map((coin) => {
            const IconComponent = coin.icon;
            
            return (
              <div
                key={coin.name}
                className="flex flex-col items-center bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-green-400 transition-colors"
              >
                {/* Coin Icon */}
                <IconComponent className={`text-5xl mb-3 ${coin.color}`} />
                
                {/* Coin Name */}
                <h2 className="text-xl font-semibold mb-2">
                  {coin.name}/USDT
                </h2>
                
                {/* Price (with color based on movement) */}
                <p className={`text-3xl font-bold ${priceColors[coin.name] || "text-white"}`}>
                  {prices[coin.name] 
                    ? `$${prices[coin.name].toFixed(4)}`
                    : "Loading..."}
                </p>
                
                {/* Last Update Time */}
                <p className="text-xs mt-2 text-gray-500">
                  {lastUpdateTime ? `Updated: ${lastUpdateTime}` : "Waiting..."}
                </p>
              </div>
            );
          })}
        </div>

        {/* Reconnect Button */}
        <button
          onClick={handleReconnect}
          className="mt-10 bg-gradient-to-r from-green-500 to-blue-500 px-6 py-3 rounded-lg font-medium text-black hover:shadow-lg transition-shadow"
        >
          🔄 Reconnect
        </button>
        
        <p className="text-xs text-gray-500 mt-4">
          Live data from Binance WebSocket API
        </p>
      </main>

      {/* About Section */}
      <section className="mt-20 text-center text-sm text-gray-400 px-4 max-w-3xl mx-auto">
        <h3 className="font-semibold text-lg mb-2 text-green-400">
          About CryptoBoard
        </h3>
        <p>
          CryptoBoard streams real-time cryptocurrency prices using WebSockets. 
          When you open this page, it connects to Binance and receives live price 
          updates every time someone trades these coins. No page refresh needed!
        </p>
        <p className="mt-3">
          Built by{" "}
          <span className="font-semibold text-blue-400">
            Mohammed Sarfaraz Uddin Nasser
          </span>
        </p>
      </section>

      {/* Footer */}
      <footer className="mt-10 py-4 text-center text-xs text-gray-500 border-t border-gray-800">
        © {new Date().getFullYear()} CryptoBoard • Built with Next.js & WebSockets
      </footer>
    </div>
  );
}