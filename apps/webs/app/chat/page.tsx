'use client';

import React, { useState } from 'react';
import { 
  Search, 
  MoreVertical, 
  Phone, 
  Video, 
  Paperclip, 
  Send, 
  Smile, 
  ArrowLeft 
} from 'lucide-react';

export default function ChatHomepage() {
  // State to handle mobile view toggling
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);

  // Mock data for the UI
  const contacts = [
    { id: 1, name: 'Alice Freeman', lastMessage: 'See you tomorrow!', time: '10:42 AM', unread: 2, avatar: 'AF' },
    { id: 2, name: 'Bob Smith', lastMessage: 'Did you check the PR?', time: '9:15 AM', unread: 0, avatar: 'BS' },
    { id: 3, name: 'Design Team', lastMessage: 'New mockups are ready.', time: 'Yesterday', unread: 5, avatar: 'DT' },
  ];

  const messages = [
    { id: 1, sender: 'Alice Freeman', text: 'Hey! Are we still on for the meeting later?', time: '10:30 AM', isMe: false },
    { id: 2, sender: 'Me', text: 'Yes, definitely. I just need to finish up this Next.js UI first.', time: '10:35 AM', isMe: true },
    { id: 3, sender: 'Alice Freeman', text: 'Sounds good! See you tomorrow!', time: '10:42 AM', isMe: false },
  ];

  return (
    <div className="flex h-screen bg-white text-gray-800 font-sans overflow-hidden">
      
      {/* Sidebar - Contacts List */}
      {/* Hidden on mobile if chat is open, always visible on md+ screens */}
      <aside 
        className={`w-full md:w-80 lg:w-96 border-r border-gray-200 flex-col bg-gray-50 shrink-0 ${
          isMobileChatOpen ? 'hidden md:flex' : 'flex'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
              Me
            </div>
            <h1 className="font-semibold text-lg">Chats</h1>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full transition">
            <MoreVertical size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search messages..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-100 border-transparent rounded-lg focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
            />
          </div>
        </div>

        {/* Contacts */}
        <div className="flex-1 overflow-y-auto">
          {contacts.map((contact) => (
            <div 
              key={contact.id}
              onClick={() => setIsMobileChatOpen(true)}
              className="flex items-center gap-3 p-4 hover:bg-gray-100 cursor-pointer transition border-b border-gray-100"
            >
              <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold shrink-0">
                {contact.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-medium truncate">{contact.name}</h3>
                  <span className="text-xs text-gray-500 shrink-0 ml-2">{contact.time}</span>
                </div>
                <p className="text-sm text-gray-500 truncate">{contact.lastMessage}</p>
              </div>
              {contact.unread > 0 && (
                <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-medium shrink-0">
                  {contact.unread}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* Main Chat Area */}
      {/* Visible on mobile ONLY if chat is open, always visible on md+ screens */}
      <main 
        className={`flex-1 flex-col bg-white min-w-0 ${
          isMobileChatOpen ? 'flex' : 'hidden md:flex'
        }`}
      >
        {/* Chat Header */}
        <header className="p-4 border-b border-gray-200 flex justify-between items-center shadow-sm z-10 bg-white">
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile Back Button */}
            <button 
              onClick={() => setIsMobileChatOpen(false)}
              className="md:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full transition"
            >
              <ArrowLeft size={20} />
            </button>
            
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold shrink-0">
              AF
            </div>
            <div className="min-w-0">
              <h2 className="font-semibold truncate">Alice Freeman</h2>
              <p className="text-xs text-green-500 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500 shrink-0"></span> Online
              </p>
            </div>
          </div>
          
          <div className="flex gap-1 sm:gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-full transition text-gray-600 hidden sm:block">
              <Phone size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition text-gray-600">
              <Video size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition text-gray-600">
              <MoreVertical size={20} />
            </button>
          </div>
        </header>

        {/* Message Feed */}
        <div className="flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col gap-4">
          <div className="text-center my-4">
            <span className="text-xs text-gray-400 font-medium px-2 py-1 bg-gray-200 rounded-full">Today</span>
          </div>
          
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] sm:max-w-[70%] rounded-2xl px-4 py-2 shadow-sm ${
                msg.isMe 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
              }`}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <span className={`text-[10px] mt-1 block ${msg.isMe ? 'text-indigo-200' : 'text-gray-400'}`}>
                  {msg.time}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-3 sm:p-4 bg-white border-t border-gray-200">
          <div className="flex items-center gap-2 bg-gray-100 rounded-full px-3 sm:px-4 py-2">
            <button className="text-gray-500 hover:text-gray-700 transition hidden sm:block">
              <Smile size={20} />
            </button>
            <button className="text-gray-500 hover:text-gray-700 transition">
              <Paperclip size={20} />
            </button>
            <input 
              type="text" 
              placeholder="Message..." 
              className="flex-1 bg-transparent outline-none px-2 text-sm w-full min-w-0"
            />
            <button className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 transition shrink-0">
              <Send size={18} className="ml-0.5" />
            </button>
          </div>
        </div>
      </main>

    </div>
  );
}