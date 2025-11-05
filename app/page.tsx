"use client";
import React from "react";
import Link from "next/link";

export default function Page() {
	return (
			<div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white p-8">
				<h1 className="text-5xl font-extrabold mb-10 text-center bg-gradient-to-r from-green-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-lg">
					🚀 Websockets Demo
				</h1>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-3xl">
					<Link href="/CrytoBoard" legacyBehavior>
						<a className="group block bg-gradient-to-br from-green-700 via-green-500 to-cyan-500 border-2 border-green-400/40 hover:border-green-300 shadow-xl rounded-2xl p-8 transition-all duration-200 hover:scale-105">
							<div className="flex flex-col items-center justify-center">
								<span className="text-6xl mb-4">💹</span>
								<h2 className="text-2xl font-bold mb-2 text-white group-hover:text-black transition">CryptoBoard</h2>
								<p className="text-base text-white/80 group-hover:text-black/80 text-center">Live Crypto Prices with Binance WebSocket</p>
							</div>
						</a>
					</Link>
					<Link href="/Chats" legacyBehavior>
						<a className="group block bg-gradient-to-br from-blue-700 via-blue-500 to-green-400 border-2 border-blue-400/40 hover:border-blue-300 shadow-xl rounded-2xl p-8 transition-all duration-200 hover:scale-105">
							<div className="flex flex-col items-center justify-center">
								<span className="text-6xl mb-4">💬</span>
								<h2 className="text-2xl font-bold mb-2 text-white group-hover:text-black transition">WebSocket Playground</h2>
								<p className="text-base text-white/80 group-hover:text-black/80 text-center">Chat with Echo Server in Real-Time</p>
							</div>
						</a>
					</Link>
				</div>
				<footer className="mt-16 text-center text-xs text-gray-400">
					Built by Mohammed Sarfaraz Uddin Nasser • Powered by Next.js & WebSockets
				</footer>
			</div>
	);
}
