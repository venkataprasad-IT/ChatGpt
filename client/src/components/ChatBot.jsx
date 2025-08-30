// // import React, { useEffect, useState } from "react";
// // import { useAppContext } from "../context/AppContext";
// // import { assets } from "../assets/assets"; // ✅ Added import
// // import Message from "./Message"; // ✅ Importing Message component

// // const ChatBot = () => {
// //   const { selectedChat, theme } = useAppContext();
// //   const [loading, setLoading] = useState(false);
// //   const [messages, setMessages] = useState([]);

// //   useEffect(() => {
// //     if (selectedChat) {
// //       setMessages(selectedChat.messages);
// //     }
// //   }, [selectedChat]);

// //   return (
// //     <div className="flex-1 flex flex-col justify-between m-5 md:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40">
      
// //       {/* Chat Messages */}
// //       <div className="flex-1 mb-5 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent">
// //         {messages.length === 0 && (
// //           <div className="h-full flex flex-col items-center justify-center gap-2 text-primary">
// //             <img
// //               src={theme === "dark" ? assets.logo_full_dark : assets.logo_full}
// //               alt="logo"
// //               className="w-full max-w-56 sm:max-w-68"
// //             />
// //             <p className="mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white">
// //               Ask me anything...
// //             </p>
// //           </div>
// //         )}

// //         {messages.map((message, index) => (
// //           <Message key={index} message={message} />
// //         ))}
// //       </div>

// //       {/* Prompt Input Box */}
// //       <form
// //         onSubmit={(e) => e.preventDefault()}
// //         className="flex items-center gap-2 border rounded-lg p-2 bg-white dark:bg-[#2a2a2a] shadow-md"
// //       >
// //         <input
// //           type="text"
// //           placeholder="Type your message..."
// //           className="flex-1 p-2 outline-none bg-transparent text-gray-800 dark:text-white"
// //         />
// //         <button
// //           type="submit"
// //           className="bg-primary text-white px-4 py-2 rounded-lg hover:opacity-80 transition-all"
// //         >
// //           Send
// //         </button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default ChatBot;


// import React, { useEffect, useState } from 'react';
// import { useAppContext } from '../context/AppContext';
// import { assets } from '../assets/assets';
// import Message from './Message';

// const ChatBot = () => {
//   const { selectedChat, theme } = useAppContext();
//   const [loading, setLoading] = useState(false);
//   const [messages, setMessages] = useState([]);

//   const [prompt , setPrompt] = useState('') 
//   const [mode, setMode] = useState('text')
//   const [isPublished, setIsMenuOpen] = useState(false);

//   const onSubmit = async (e) =>{
//     e.pre
//   }
//   useEffect(() => {
//     if (selectedChat) {
//       setMessages(selectedChat.messages);
//     }
//   }, [selectedChat]);

//   return (
//     <div className="flex-1 flex flex-col justify-between m-5 md:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40">
//       {/* Chat Messages */}
//       <div className="flex-1 mb-5 overflow-y-scroll">
//         {messages.length === 0 && (
//           <div className="h-full flex flex-col items-center justify-center gap-2 text-primary">
//             <img
//               src={theme === 'dark' ? assets.logo_full_dark : assets.logo_full}
//               alt=""
//               className="w-full max-w-56 sm:max-w-68"
//             />
//             <p className="mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white">
//               Ask me anything...
//             </p>
//           </div>
//         )}

//         {messages.map((message, index) => (
//           <Message key={index} message={message} />
//         ))}
//           {/** three Dot loading */}
//         {
//           loading && <div className="loader flex items-center gap-1.5">
//   <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
//   <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
//   <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
// </div>
//         }
//       </div>
//          {mode === 'image' && (
//   <label className="inline-flex items-center gap-2 mb-3 text-sm mx-auto">
//     <p className="text-xs">Publish Generated Image to Community</p>
//     <input type="checkbox" className="cursor-pointer" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
//   </label>
// )}
//       {/* Prompt Input Box */}
//  <form onSubmit={onSubmit} className="bg-primary/20 dark:bg-[#583C79]/30 border border-primary dark:border-[#80609F]/30 rounded-full w-full max-w-2xl p-3 pl-4 mx-auto flex gap-4 items-center">
//   <select onChange={(e) => setMode(e.target.value)} value={mode} className="text-sm pl-3 pr-2 outline-none">
//     <option className="dark:bg-purple-900" value="text">Text</option>
//     <option className="dark:bg-purple-900" value="image">Image</option>
//   </select>
//   <input onChange={(e) => setPrompt(e.target.value)} value={prompt} type="text" placeholder="Type your prompt here..." className="flex-1 w-full text-sm outline-none" required/>
//   <button disabled={loading}>
//     <img src={loading ? assets.stop_icon : assets.send_icon} className="w-8 cursor-pointer" alt="" />
//   </button>
// </form>
//     </div>
//   );
// };

// export default ChatBot;
 

import React, { useEffect, useState, useRef } from 'react';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import Message from './Message';

const ChatBot = () => {
  const containerRef = useRef(null); // ✅ FIXED useRef import
  const { selectedChat, theme } = useAppContext();

  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState('text');
  const [isPublished, setIsPublished] = useState(false);

  // Handle form submission
  const onSubmit = async (e) => {
    e.preventDefault();

    if (!prompt.trim()) return;

    const newMessage = {
      role: 'user',
      content: prompt,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setPrompt('');
    setLoading(true);

    try {
      // Simulate bot response
      setTimeout(() => {
        const botReply = {
          role: 'bot',
          content:
            mode === 'text'
              ? `🤖 Bot says: "${newMessage.content}"`
              : 'https://via.placeholder.com/300', // Placeholder image in image mode
          isImage: mode === 'image',
          timestamp: new Date().toLocaleTimeString(),
        };

        setMessages((prev) => [...prev, botReply]);
        setLoading(false);
      }, 1500);
    } catch (err) {
      console.error('Error fetching bot response:', err);
      setLoading(false);
    }
  };

  // Update messages when selected chat changes
  useEffect(() => {
    if (selectedChat) {
      setMessages(selectedChat.messages);
    }
  }, [selectedChat]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'smooth', // ✅ FIXED typo from "behaviour"
      });
    }
  }, [messages]);

  return (
    <div className="flex-1 flex flex-col justify-between m-5 md:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40">
      
      {/* Chat Messages */}
      <div ref={containerRef} className="flex-1 mb-5 overflow-y-scroll">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-primary">
            <img
              src={theme === 'dark' ? assets.logo_full_dark : assets.logo_full}
              alt="Logo"
              className="w-full max-w-56 sm:max-w-68"
            />
            <p className="mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white">
              Ask me anything...
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <Message key={index} message={message} />
        ))}

        {/* Loader animation */}
        {loading && (
          <div className="loader flex items-center gap-1.5 my-4 ml-4">
            <div className="w-2 h-2 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
            <div className="w-2 h-2 rounded-full bg-gray-500 dark:bg-white animate-bounce [animation-delay:0.2s]"></div>
            <div className="w-2 h-2 rounded-full bg-gray-500 dark:bg-white animate-bounce [animation-delay:0.4s]"></div>
          </div>
        )}
      </div>

      {/* Publish Option (only visible in image mode) */}
      {mode === 'image' && (
        <label className="inline-flex items-center gap-2 mb-3 text-sm mx-auto">
          <p className="text-xs">Publish Generated Image to Community</p>
          <input
            type="checkbox"
            className="cursor-pointer"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
          />
        </label>
      )}

      {/* Prompt Input Box */}
      <form
        onSubmit={onSubmit}
        className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-600 rounded-full w-full max-w-2xl p-3 pl-4 mx-auto flex gap-4 items-center shadow-lg backdrop-blur-sm"
      >
        {/* Mode selection */}
        <select
          onChange={(e) => setMode(e.target.value)}
          value={mode}
          className="text-sm pl-3 pr-2 outline-none rounded-lg bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
        >
          <option className="dark:bg-gray-700" value="text">
            Text
          </option>
          <option className="dark:bg-gray-700" value="image">
            Image
          </option>
        </select>

        {/* Input field */}
        <input
          onChange={(e) => setPrompt(e.target.value)}
          value={prompt}
          type="text"
          placeholder="Type your prompt here..."
          className="flex-1 w-full text-sm outline-none bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          required
        />

        {/* Send / Stop Button */}
        <button 
          disabled={loading} 
          type="submit"
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
        >
          <img
            src={loading ? assets.stop_icon : assets.send_icon}
            className="w-6 h-6 cursor-pointer"
            alt="Send"
          />
        </button>
      </form>
    </div>
  );
};

export default ChatBot;
