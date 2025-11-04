// @ts-nocheck
"use client";

import React, { useEffect, useState } from "react";

  const coins = [
    { name: "BTC", pair: "btcusdt" },
    { name: "ETH", pair: "ethusdt" },
    { name: "DOGE", pair: "dogeusdt" },
    { name: "SOL", pair: "solusdt" },
    { name: "XRP", pair: "xrpusdt" },
  ];

export default function Page() {
  // List of cryptocurrencies to track


  // Store current prices for each coin
  const [prices, setPrices] = useState({});
  
  // Store color for each coin (green for up, red for down)
  const [colors, setColors] = useState({});
  
  // Connection status message
  const [status, setStatus] = useState("Connecting...");

 
  
  useEffect(() => {
    const sockets = {};

    // Create a WebSocket connection for each coin
    coins.forEach((coin) => {
      const url = `wss://stream.binance.com:9443/ws/${coin.pair}@trade`;
      const ws = new WebSocket(url);

      ws.onopen = () => {
        setStatus("🟢 Connected");
      };

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        const newPrice = parseFloat(data.p);

        // Update price and color based on price change
        setPrices((prevPrices) => {
          const oldPrice = prevPrices[coin.name];
          
          // Determine color: green if price went up, red if down
          if (oldPrice !== undefined) {
            if (newPrice > oldPrice) {
              setColors((prev) => ({ ...prev, [coin.name]: "text-green-400" }));
            } else if (newPrice < oldPrice) {
              setColors((prev) => ({ ...prev, [coin.name]: "text-red-400" }));
            }
          }

          return { ...prevPrices, [coin.name]: newPrice };
        });
      };

      ws.onerror = () => setStatus("⚠️ Connection error");
      ws.onclose = () => setStatus("🔴 Disconnected");

      sockets[coin.name] = ws;
    });

    // Cleanup: close all WebSocket connections when component unmounts
    return () => {
      Object.values(sockets).forEach((socket) => socket.close());
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-5xl font-bold text-center mb-2 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
          Crypto Live Dashboard
        </h1>
        
        <p className="text-center text-gray-400 mb-8">{status}</p>

        {/* Coin Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coins.map((coin) => (
            <div
              key={coin.name}
              className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center hover:border-green-400 transition-colors"
            >
              <h2 className="text-xl font-semibold mb-3">
                {coin.name}/USDT
              </h2>

              <p className={`text-4xl font-bold ${colors[coin.name] || "text-white"}`}>
                {prices[coin.name] 
                  ? `$${prices[coin.name].toFixed(2)}`
                  : "Loading..."}
              </p>
            </div>
          ))}
        </div>

        {/* Reconnect Button */}
        <div className="text-center mt-8">
          <button
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-green-500 to-blue-500 px-6 py-3 rounded-lg font-medium text-black hover:shadow-lg transition-shadow"
          >
            🔄 Reconnect
          </button>
          
          <p className="text-xs text-gray-500 mt-4">
            Powered by Binance WebSocket API
          </p>
        </div>
      </div>
    </div>
  );
}