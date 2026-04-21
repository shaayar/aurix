import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, Home, Search, User } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-onyx-900">
        <div className="flex justify-between md:grid md:grid-cols-3 items-center px-6 py-3">

          {/* Left: Logo */}
          <div
            className="text-xl font-semibold tracking-wide cursor-pointer text-white"
            onClick={() => navigate("/home")}
          >
            <img src="/Logo.png" alt="Logo" className="h-10 w-auto" />
          </div>

          {/* Center: Home + Search */}
          <div className="hidden md:flex items-center justify-center gap-6">

            {/* Home */}
            <button
              onClick={() => navigate("/home")}
              className="text-white transition rounded-full bg-onyx-100/10 p-1.5"
            >
              <Home size={28} />
            </button>

            {/* Search */}
            <div
              className={`flex items-center gap-2 px-4 py-3 rounded-full bg-onyx-100/10 transition-all duration-200 border  ${isSearchFocused
                ? "bg-onyx-100/20 ring-2 ring-onyx-300/50"
                : "hover:bg-onyx-100/15"
                }`}
            >
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchQuery.trim()) {
                    navigate(
                      `/browse?q=${encodeURIComponent(searchQuery.trim())}`
                    );
                    setSearchQuery("");
                  }
                }}
                className="bg-transparent text-onyx placeholder-onyx-500 outline-none text-sm w-32 md:w-40 lg:w-48"
              />
              <Search size={20} className="text-white" />
            </div>
          </div>

          {/* Right: Profile / Mobile Menu */}
          <div className="flex items-center justify-end gap-4">

            {/* Profile (desktop only) */}
            <button
              onClick={() => navigate("/account")}
              className="hidden md:block text-white bg-onyx-100/10 rounded-full p-1.5"
            >
              <User size={28} />
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Off-Canvas Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-onyx-900 z-50 transform transition-transform duration-300 text-white ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Close */}
        <div className="flex justify-end p-4">
          <button onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col gap-6 px-6 mt-6">
          <button
            onClick={() => {
              navigate("/home");
              setIsOpen(false);
            }}
            className="flex items-center gap-3 text-lg hover:text-primary transition"
          >
            <Home size={22} />
            Home
          </button>

          <button
            onClick={() => {
              navigate("/browse");
              setIsOpen(false);
            }}
            className="flex items-center gap-3 text-lg hover:text-primary transition"
          >
            <Search size={22} />
            Browse
          </button>

          <button
            onClick={() => {
              navigate("/account");
              setIsOpen(false);
            }}
            className="flex items-center gap-3 text-lg hover:text-primary transition"
          >
            <User size={22} />
            Profile
          </button>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-onyx-900/50 backdrop-blur-sm z-40"
        />
      )}
    </>
  );
}