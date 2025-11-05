import React, { useEffect, useRef, useState } from "react";

import Link from "next/link";

export default function WebSocketPlayground() {
  // Track if we're connected or not
  const [isConnected, setIsConnected] = useState(false);
  
  // Store all chat messages
  const [messages, setMessages] = useState([]);
  
  // Store what user is typing
  const [input, setInput] = useState("");

  // Store the WebSocket connection (persists between renders)
  const websocketRef = useRef(null);

  // Function to create and connect to WebSocket
  function connect() {
    // Create connection to echo server (it sends back whatever you send)
    const ws = new WebSocket("wss://ws.postman-echo.com/raw");
    websocketRef.current = ws;

    // When connection opens successfully
    ws.onopen = () => {
      console.log("Connected!");
      setIsConnected(true);
      setMessages((prev) => [...prev, "🟢 Connected to server"]);
    };

    // When we receive a message from server
    ws.onmessage = (event) => {
      console.log("Received:", event.data);
      setMessages((prev) => [...prev, `Server: ${event.data}`]);
    };

    // When connection closes
    ws.onclose = () => {
      console.log("Disconnected");
      setIsConnected(false);
      setMessages((prev) => [...prev, "🔴 Disconnected from server"]);
      
      // Auto-reconnect after 2 seconds
      setTimeout(() => {
        console.log("Reconnecting...");
        connect();
      }, 2000);
    };

    // If there's an error
    ws.onerror = () => {
      console.log("Connection error");
      setMessages((prev) => [...prev, "⚠️ Connection error"]);
    };
  }

  // Connect when page loads
  useEffect(() => {
    connect();

    // Cleanup: close connection when user leaves page
    return () => {
      if (websocketRef.current) {
        websocketRef.current.close();
      }
    };
  }, []);

  // Function to send a message
  function sendMessage() {
    const ws = websocketRef.current;
    
    // Check if connected before sending
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(input);
      setMessages((prev) => [...prev, `You: ${input}`]);
      setInput(""); // Clear input box
    } else {
      alert("Not connected! Wait a moment and try again.");
    }
  }

  // Handle Enter key press
  function handleKeyPress(e) {
    if (e.key === "Enter") {
      sendMessage();
    }
  }

  // Manual reconnect button
  function reconnect() {
    if (websocketRef.current) {
      websocketRef.current.close();
    }
    connect();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white p-4 sm:p-6">
      {/* Back Arrow Button */}
      <div className="w-full flex items-center px-2 pt-2">
        <Link href="/" legacyBehavior>
          <a className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold text-lg transition">
            <span className="text-2xl">&larr;</span> <span>Back Home</span>
          </a>
        </Link>
      </div>
      <div className="w-full max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            💬 WebSocket Playground
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm">
            Send messages in real-time using WebSockets
          </p>
        </div>

        {/* Connection Status Badge */}
        <div className="flex justify-center mb-6">
          <div className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium ${
            isConnected 
              ? "bg-green-500/20 text-green-400 border border-green-500/50" 
              : "bg-red-500/20 text-red-400 border border-red-500/50"
          }`}>
            {isConnected ? "🟢 Connected" : "🔴 Disconnected"}
          </div>
        </div>

        {/* Messages Box */}
  <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-3 sm:p-6 h-80 sm:h-96 overflow-y-auto mb-6 backdrop-blur-sm">
          {messages.length === 0 ? (
            <p className="text-gray-500 text-center mt-20">
              No messages yet. Type something below to start!
            </p>
          ) : (
            messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-3 p-3 rounded-lg max-w-md ${
                  msg.startsWith("You:") 
                    ? "bg-blue-600/30 ml-auto text-right" 
                    : msg.startsWith("Server:") 
                    ? "bg-gray-700/50" 
                    : "bg-gray-800/50 text-center text-sm text-gray-400"
                }`}
              >
                {msg}
              </div>
            ))
          )}
        </div>

        {/* Input Area */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            className="flex-1 px-3 py-2 sm:px-4 sm:py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-green-400 transition-colors text-sm sm:text-base"
          />
          <button
            onClick={sendMessage}
            disabled={!isConnected}
            className="bg-gradient-to-r from-green-500 to-blue-500 text-black font-semibold px-4 py-2 sm:px-6 sm:py-3 rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm sm:text-base"
          >
            Send
          </button>
          <button
            onClick={reconnect}
            className="bg-gray-700 text-white font-semibold px-4 py-2 sm:px-6 sm:py-3 rounded-lg hover:bg-gray-600 transition-colors text-sm sm:text-base"
          >
            🔄
          </button>
        </div>

        {/* Info Box */}
  <div className="mt-8 bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 sm:p-4">
          <p className="text-sm text-blue-300">
            <strong>💡 How it works:</strong> This uses an echo server that sends back 
            whatever you send to it. Try typing a message and hitting Send!
          </p>
        </div>

        {/* How WebSockets Work Section */}
  <div className="mt-8 bg-gray-900/50 border border-gray-800 rounded-xl p-3 sm:p-6">
          <h2 className="text-xl font-semibold mb-4 text-green-400">
            📚 Understanding WebSockets
          </h2>
          <div className="space-y-3 text-sm text-gray-300">
            <div className="flex gap-3">
              <span className="text-2xl">1️⃣</span>
              <div>
                <strong className="text-white">Connect:</strong> Opens a persistent connection 
                to the server (like opening a phone line)
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">2️⃣</span>
              <div>
                <strong className="text-white">Send:</strong> You can send messages anytime 
                without waiting for a response
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">3️⃣</span>
              <div>
                <strong className="text-white">Receive:</strong> Server can send you messages 
                anytime (instant updates!)
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">4️⃣</span>
              <div>
                <strong className="text-white">Disconnect:</strong> Connection closes when you 
                leave or server stops
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}