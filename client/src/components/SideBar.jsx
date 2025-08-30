import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets.js";
import moment from "moment/moment";

const SideBar = ({ isMenuOpen, setIsMenuOpen }) => {
  const { chats, setSelectedChat, theme, setTheme, user, logout } = useAppContext();
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  return (
    <>
      {/* ===== Overlay for mobile ===== */}
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* ===== Sidebar ===== */}
      <div
        className={`flex flex-col h-screen min-w-72 p-5 dark:bg-gradient-to-b 
        from-[#242124]/30 to-[#000000]/30 border-r border-[#80609F]/30 backdrop-blur-3xl 
        transition-transform duration-500 fixed top-0 left-0 z-50
        ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 md:static`}
      >
        {/* -------- TOP SECTION -------- */}
        <div>
          {/* Logo */}
          <img
            src={theme === "dark" ? assets.logo_full : assets.logo_full_dark}
            alt="Logo"
            className="w-full max-w-48"
          />

          {/* New Chat Button */}
          <button className="flex justify-center items-center w-full py-2 mt-10 text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] text-sm rounded-md cursor-pointer transition-all duration-300 hover:scale-[1.02]">
            <span className="mr-2 text-xl">+</span> New Chat
          </button>

          {/* Search Conversations */}
          <div className="flex items-center gap-2 p-3 mt-4 border border-gray-400 dark:border-white/20 rounded-md">
            <img src={assets.search_icon} className="w-4 not-dark:invert" alt="Search" />
            <input
              onChange={(e) => setSearch(e.target.value)}
              value={search}
              type="text"
              placeholder="Search conversations"
              className="text-xs placeholder:text-gray-400 outline-none bg-transparent w-full"
            />
          </div>

          {/* Recent Chats */}
          {chats && chats.length > 0 && (
            <>
              <p className="mt-4 text-sm">Recent Chats</p>
              <div className="flex-1 overflow-y-auto mt-3 text-sm space-y-3 max-h-[300px]">
                {chats
                  .filter((chat) =>
                    chat.messages && chat.messages[0]
                      ? chat.messages[0]?.content
                          .toLowerCase()
                          .includes(search.toLowerCase())
                      : chat.name.toLowerCase().includes(search.toLowerCase())
                  )
                  .map((chat) => (
                    <div
                      key={chat._id}
                      onClick={() => {
                        navigate("/");
                        setSelectedChat(chat);
                        setIsMenuOpen(false);
                      }}
                      className="group p-2 px-4 dark:bg-[#57317C]/10 border border-gray-300 dark:border-[#80609F]/15 rounded-md cursor-pointer flex justify-between items-center hover:bg-[#f5f5f5] dark:hover:bg-[#57317C]/20 transition-all duration-300"
                    >
                      <div>
                        <p className="truncate w-full">
                          {chat.messages && chat.messages.length > 0
                            ? chat.messages[0].content.slice(0, 32)
                            : chat.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-[#B1A6C0]">
                          {moment(chat.updatedAt).fromNow()}
                        </p>
                      </div>
                      <img
                        src={assets.bin_icon}
                        alt="Delete"
                        className="opacity-0 group-hover:opacity-100 w-5 cursor-pointer transition-all duration-300 brightness-150 dark:brightness-200 hover:scale-110 hover:drop-shadow-[0_0_6px_#A456F7] hover:invert-[20%] hover:sepia hover:saturate-[500%] hover:hue-rotate-[310deg]"
                      />
                    </div>
                  ))}
              </div>
            </>
          )}
        </div>

        {/* -------- BOTTOM SECTION -------- */}
        <div className="pb-2 space-y-4">
          {/* Community Images */}
          <div
            onClick={() => {
              navigate("/community");
              setIsMenuOpen(false);
            }}
            className="flex justify-center items-center gap-2 w-full py-2 text-white bg-gradient-to-r from-[#3D81F6] to-[#A456F7] text-sm rounded-md cursor-pointer transition-all duration-300 hover:scale-[1.02]"
          >
            <img src={assets.gallery_icon} alt="Gallery" className="w-5 h-5 object-contain" />
            <span>Community</span>
          </div>

          {/* Credit Purchases */}
          <div
            onClick={() => {
              navigate("/credits");
              setIsMenuOpen(false);
            }}
            className="flex items-center gap-2 p-3 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-[1.03] transition-all"
          >
            <img src={assets.diamond_icon} className="w-5 dark:invert" alt="Credits" />
            <div className="flex flex-col text-sm">
              <p>Credits : {user?.credits ?? 0}</p>
              <p className="text-xs text-gray-400">Purchase credits to use QuickGPT</p>
            </div>
          </div>

          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between gap-2 p-3 border border-gray-300 dark:border-white/15 rounded-md">
            <div className="flex items-center gap-2 text-sm">
              <img src={assets.theme_icon} className="w-4 not-dark:invert" alt="Theme" />
              <p>Dark Mode</p>
            </div>
            <label className="relative inline-flex cursor-pointer">
              <input
                onChange={() => setTheme(theme === "dark" ? "light" : "dark")}
                type="checkbox"
                className="sr-only peer"
                checked={theme === "dark"}
              />
              <div className="w-9 h-5 bg-gray-400 rounded-full peer-checked:bg-purple-600 transition-all"></div>
              <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4"></span>
            </label>
          </div>

          {/* User Account */}
          <div className="flex items-center gap-3 p-3 mt-4 border border-gray-300 dark:border-gray-600 rounded-md cursor-pointer group hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-200">
            <img src={assets.user_icon} className="w-7 rounded-full" alt="User" />
            <p className="flex-1 text-sm text-gray-700 dark:text-gray-200 truncate">
              {user ? user.name : "Login your account"}
            </p>
            {user && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  logout();
                }}
                className="flex items-center gap-2 px-3 py-1.5 text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md hover:bg-red-100 dark:hover:bg-red-900/30 transition-all duration-200 opacity-0 group-hover:opacity-100"
              >
                <img
                  src={assets.logout_icon}
                  className="h-4 w-4"
                  alt="Logout"
                />
                Logout
              </button>
            )}
          </div>
        </div>

        {/* Close Button on Mobile */}
        <img
          onClick={() => setIsMenuOpen(false)}
          src={assets.close_icon}
          className="absolute top-3 right-3 w-5 h-5 cursor-pointer md:hidden not-dark:invert"
          alt="Close"
        />
      </div>
    </>
  );
};

export default SideBar;
