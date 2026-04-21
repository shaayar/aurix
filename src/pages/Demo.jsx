import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, Home, Search, User } from "lucide-react";

export default function Demo() {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    const navigate = useNavigate();
    const inputRef = useRef(null);

    // 🔥 Keyboard shortcut: press "/" to focus search
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "/" && document.activeElement !== inputRef.current) {
                e.preventDefault();
                inputRef.current?.focus();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <>
            {/* Header */}
            <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-onyx-50">
                <div className="grid grid-cols-3 items-center px-6 py-4">

                    {/* Left: Logo */}
                    <div
                        className="text-xl font-semibold tracking-wide cursor-pointer text-onyx-800"
                        onClick={() => navigate("/home")}
                    >
                        AURIX
                    </div>

                    {/* Center: Home + Search */}
                    <div className="hidden md:flex items-center justify-center gap-6">

                        {/* Home */}
                        <button
                            onClick={() => navigate("/home")}
                            className="text-onyx/80 hover:text-onyx transition"
                        >
                            <Home size={20} />
                        </button>

                        {/* 🔥 Expandable Search */}
                        <div
                            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300
                ${isSearchFocused
                                    ? "bg-onyx-100/20 ring-2 ring-onyx-300/50 w-64"
                                    : "bg-onyx-100/10 hover:bg-onyx-100/15 w-40"
                                }`}
                        >
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Search... ( / )"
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
                                className="bg-transparent text-onyx placeholder-onyx-500 outline-none text-sm w-full"
                            />
                            <Search size={16} className="text-onyx-600" />
                        </div>
                    </div>

                    {/* Right */}
                    <div className="flex items-center justify-end gap-4">

                        {/* Profile */}
                        <button
                            onClick={() => navigate("/account")}
                            className="hidden md:block text-onyx transition"
                        >
                            <User size={20} />
                        </button>

                        {/* Mobile menu */}
                        <button
                            className="md:hidden text-onyx"
                            onClick={() => setIsOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            <div
                className={`fixed top-0 right-0 h-full w-72 text-onyx-900 bg-white z-50 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex justify-end p-4">
                    <button onClick={() => setIsOpen(false)}>
                        <X size={24} />
                    </button>
                </div>

                <div className="flex flex-col gap-6 px-6 mt-6">

                    <button
                        onClick={() => {
                            navigate("/home");
                            setIsOpen(false);
                        }}
                        className="flex items-center gap-3 text-lg hover:text-primary transition"
                    >
                        <Home size={20} />
                        Home
                    </button>

                    <button
                        onClick={() => {
                            navigate("/browse");
                            setIsOpen(false);
                        }}
                        className="flex items-center gap-3 text-lg hover:text-primary transition"
                    >
                        <Search size={20} />
                        Browse
                    </button>

                    <button
                        onClick={() => {
                            navigate("/account");
                            setIsOpen(false);
                        }}
                        className="flex items-center gap-3 text-lg hover:text-primary transition"
                    >
                        <User size={20} />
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