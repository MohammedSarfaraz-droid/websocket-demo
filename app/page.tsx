// code runs on browser- not on server
"use client";
// Import necessary hooks from React
import { useEffect, useState, useRef } from "react";

export default function Home() {
  // State variables for price, connection status, and color indication
  const [price, setPrice] = useState<string | null>(null);
  const [status, setStatus] = useState("Connecting...");
  const prevRef = useRef<number | null>(null);
  const [color, setColor] = useState("white");

  // Effect hook to manage WebSocket connection
  useEffect(() => {
    //websocket connection to binance for live btc/usdt trades
    const socket = new WebSocket(
      "wss://stream.binance.com:9443/ws/btcusdt@trade"
    );

    // WebSocket event handlers
    socket.onopen = () => {
      setStatus("🟢 Connected");
      console.log("Connected to Binance WebSocket");
    };
    // Listen for messages
    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const newPrice = parseFloat(data.p);
      const prev = prevRef.current;
      if (prev !== null) setColor(newPrice > prev ? "lime" : "red");
      prevRef.current = newPrice;
      setPrice(newPrice.toFixed(2));
    };

    // Handle connection close and errors
    socket.onclose = () => setStatus("🔴 Disconnected");
    socket.onerror = () => setStatus("⚠️ Error");

    //  Cleanup on unmount
    return () => socket.close();
  }, []);

  // Render the component/UI
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-950 text-white">
      <h1 className="text-3xl font-bold mb-4">💹 Live BTC/USDT Price</h1>
      {/* Display connection status and price */}
      <p className="text-lg mb-2">{status}</p>
      <h2 className="text-5xl font-bold" style={{ color }}>{`$${price}`}</h2>
      {/* Button to reload the page and reconnect */}
      <button
        onClick={() => window.location.reload()}
        className="mt-4 bg-blue-600 px-4 py-2 rounded"
      >
        Reconnect
      </button>
    </div>
  );
}
