// import React from "react";
// import { assets } from "../assets/assets";

// const Message = ({ message }) => {
//   return (
//     <div>
//       {message.role === "user" ? (
//         <div className="flex items-start justify-end my-4 gap-2">
//           <div className="flex flex-col gap-2 p-2 px-4 bg-slate-50 dark:bg-[#57317C]/30 border border-[#8069FF]/30 rounded-md max-w-2xl">
//             <p className="text-sm dark:text-primary">{message.content}</p>
//             <span className="text-xs text-gray-400 dark:text-[#B1A6C0]">
//               {message.timestamp}
//             </span>
//           </div>
//           <img src={assets.user_icon} alt="user" className="w-8 rounded-full" />
//         </div>
//       ) : (
//         <div className="flex items-start gap-2 my-4">
//           <img
//             src={assets.bot_icon}
//             alt="bot"
//             className="w-8 rounded-full hidden sm:block"
//           />
//           <div className="inline-flex flex-col gap-2 p-2 px-4 max-w-2xl bg-primary/20 dark:bg-[#57317C]/30 border border-[#8069FF]/30 rounded-md">
//             {message.isImage ? (
//               <img
//                 src={message.content}
//                 alt="Generated"
//                 className="w-full max-w-md mt-2 rounded-md"
//               />
//             ) : (
//               <div className="text-sm dark:text-primary reset-tw">
//                 {message.content}
//               </div>
//             )}
//             <span className="text-xs text-gray-400 dark:text-[#B1A6C0]">
//               {message.timestamp}
//             </span>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Message;


import React, { useEffect } from 'react';
import moment from 'moment';
import { assets } from '../assets/assets';
import Markdown from 'react-markdown';
import Prism from 'prismjs';


const Message = ({ message }) => {
  useEffect(() => {
    Prism.highlightAll();
  }, [message.content]);
  return (
    <div>
      {message.role === "user" ? (
        <div className="flex items-start justify-end my-4 gap-2">
          <div className="flex flex-col gap-2 p-2 px-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg max-w-2xl shadow-sm">
            <p className="text-sm text-gray-800 dark:text-gray-200">{message.content}</p>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {moment(message.timestamp).format('hh:mm A')}
            </span>
          </div>
          <img src={assets.user_icon} alt="User" className="w-8 h-8 rounded-full shadow-sm" />
        </div>
      ) : (
        <div className="flex items-start gap-2 my-4">
          <img
            src={assets.bot_icon || assets.user_icon}
            alt="Bot"
            className="w-8 h-8 rounded-full shadow-sm"
          />
          <div className="flex flex-col gap-2 p-2 px-4 max-w-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm">
            {message.isImage ? (
              <img
                src={message.content}
                alt="Bot response"
                className="w-full max-w-md mt-2 rounded-lg shadow-md"
              />
            ) : (
              <div className="text-sm text-gray-800 dark:text-gray-200 reset-tw">
               <Markdown>{message.content}</Markdown> 
              </div>
            )}
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {moment(message.timestamp).format('hh:mm A')}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Message;
