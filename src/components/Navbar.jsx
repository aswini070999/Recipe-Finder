import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';

import homeLogo from '../assets/Home_logo.png';
import recipeFinder from '../assets/RecipeFinder_logo.png';
import recipeLogo from '../assets/Recipe_logo.jpg';
import aboutLogo from '../assets/About_logo.png';
import profileLogo from '../assets/Profile_logo.png';
import signOutLogo from '../assets/SignOut_logo.png';
import AuthModal from './AuthModal';

function Navbar() {

    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem('isLoggedIn') === 'true'
    );

    const [userName, setUserName] = useState(
        localStorage.getItem('userName') || ''
    );

    const [showDropdown, setShowDropdown] = useState(false);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Dropdown reference
    const desktopDropdownRef = useRef(null);
    const mobileDropdownRef = useRef(null);

    // Login status update
    useEffect(() => {

        const updateStatus = () => {

            setIsLoggedIn(
                localStorage.getItem('isLoggedIn') === 'true'
            );

            setUserName(
                localStorage.getItem('userName') || ''
            );

        };

        window.addEventListener('authChange', updateStatus);

        return () => {
            window.removeEventListener('authChange', updateStatus);
        };

    }, []);

    // Outside click close dropdown
    useEffect(() => {

        const handleClickOutside = (event) => {

            const clickedOutsideDesktop =
                !desktopDropdownRef.current?.contains(event.target);

            const clickedOutsideMobile =
                !mobileDropdownRef.current?.contains(event.target);

            if (clickedOutsideDesktop && clickedOutsideMobile) {
                setShowDropdown(false);
            }

        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };

    }, []);

    // Logout function
    const handleLogout = () => {

        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userName');

        setShowDropdown(false);

        window.dispatchEvent(new Event('authChange'));

        setIsLoggedIn(false);

        alert('Logged out successfully!');

    };

    return (
        <>
            <nav className="px-5 md:px-12 py-3 bg-white shadow-md">

                {/* Main Navbar */}
                <div className="flex justify-between items-center">

                    {/* Logo */}
                    <div className="flex items-center gap-1">
                        <img
                            src={recipeFinder}
                            alt="Recipe Finder Logo"
                            className="w-8 h-8 object-contain"
                        />

                        <h2 className="text-xl md:text-2xl font-bold text-green-800">
                            Recipe Finder
                        </h2>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8 font-semibold">

                        {/* Home */}
                        <Link
                            to="/"
                            className="flex items-center gap-1 text-gray-800 hover:text-green-700"
                        >
                            <img src={homeLogo} alt="Home" className="w-4 h-4 object-contain" />
                            Home
                        </Link>

                        {/* Recipes */}
                        <Link
                            to="/categories"
                            className="flex items-center gap-1 text-gray-800 hover:text-green-700 transition duration-300"
                        >
                            <img src={recipeLogo} alt="Recipes" className="w-5 h-5 object-contain" />
                            Recipes
                        </Link>

                        {/* About */}
                        <Link
                            to="/about"
                            className="flex items-center gap-1 text-gray-800 hover:text-green-700 transition duration-300"
                        >
                            <img src={aboutLogo} alt="About" className="w-5 h-5 object-contain" />
                            About
                        </Link>

                        {/* Login / Account */}
                        {isLoggedIn ? (

                            <div className="relative" ref={mobileDropdownRef}>
                                <button
                                    onClick={() => setShowDropdown(!showDropdown)}
                                    className="flex items-center gap-1 text-green-800 font-semibold cursor-pointer"
                                >
                                    <img src={profileLogo} alt="Profile" className="w-5 h-5 object-contain" />
                                    {userName}
                                    <span className="text-xs">
                                        {showDropdown ? '⌃' : '⌄'}
                                    </span>
                                </button>

                                {showDropdown && (
                                    <div className="absolute right-0 top-full mt-2 w-36 bg-white shadow-lg rounded-lg z-50 py-1">

                                        <Link
                                            to="/profile"
                                            onClick={() => setShowDropdown(false)}
                                            className="block px-4 py-2 hover:bg-green-50 text-gray-700"
                                        >
                                            Profile
                                        </Link>

                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 font-semibold"
                                        >
                                            <img src={signOutLogo} alt="Sign Out" className="w-4 h-4 object-contain" />
                                            Sign Out
                                        </button>

                                    </div>
                                )}

                            </div>

                        ) : (

                            <button
                                onClick={() => setShowAuthModal(true)}
                                className="flex items-center gap-1 bg-white border-2 border-[#193F2D] text-[#193F2D] px-5 py-2 rounded-full hover:bg-[#193F2D] hover:text-white transition duration-300"
                            >
                                <img src={profileLogo} alt="Login" className="w-5 h-5 object-contain" />
                                Login
                                <span className="text-lg">→</span>
                            </button>

                        )}

                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-green-800 text-3xl font-bold"
                        aria-label="Toggle navigation menu"
                    >
                        {isMobileMenuOpen ? '×' : '☰'}
                    </button>

                </div>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <div className="md:hidden flex flex-col gap-4 mt-4 pt-4 pb-2 border-t border-green-100 font-semibold">

                        <Link
                            to="/"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-2 text-gray-800 hover:text-green-700"
                        >
                            <img src={homeLogo} alt="Home" className="w-4 h-4 object-contain" />
                            Home
                        </Link>

                        <Link
                            to="/categories"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-2 text-gray-800 hover:text-green-700"
                        >
                            <img src={recipeLogo} alt="Recipes" className="w-5 h-5 object-contain" />
                            Recipes
                        </Link>

                        <Link
                            to="/about"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-2 text-gray-800 hover:text-green-700"
                        >
                            <img src={aboutLogo} alt="About" className="w-5 h-5 object-contain" />
                            About
                        </Link>

                        {/* Mobile Login / Profile */}
                        {isLoggedIn ? (

                            <div className="relative" ref={desktopDropdownRef}>
                                <button
                                    onClick={() => setShowDropdown(!showDropdown)}
                                    className="flex items-center gap-2 text-green-800 font-semibold"
                                >
                                    <img src={profileLogo} alt="Profile" className="w-5 h-5 object-contain" />
                                    {userName}
                                    <span>{showDropdown ? '⌃' : '⌄'}</span>
                                </button>

                                {showDropdown && (
                                    <div className="mt-2 ml-6 w-36 bg-white shadow-lg rounded-lg py-1">

                                        <Link
                                            to="/profile"
                                            onClick={() => {
                                                setShowDropdown(false);
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className="block px-4 py-2 hover:bg-green-50 text-gray-700"
                                        >
                                            Profile
                                        </Link>

                                        <button
                                            onClick={() => {
                                                handleLogout();
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 font-semibold"
                                        >
                                            <img src={signOutLogo} alt="Sign Out" className="w-4 h-4 object-contain" />
                                            Sign Out
                                        </button>

                                    </div>
                                )}

                            </div>

                        ) : (

                            <button
                                onClick={() => {
                                    setShowAuthModal(true);
                                    setIsMobileMenuOpen(false);
                                }}
                                className="flex items-center gap-2 w-fit bg-white border-2 border-[#193F2D] text-[#193F2D] px-5 py-2 rounded-full hover:bg-[#193F2D] hover:text-white transition duration-300"
                            >
                                <img src={profileLogo} alt="Login" className="w-5 h-5 object-contain" />
                                Login →
                            </button>

                        )}

                    </div>

                )}

            </nav>

            {/* Authentication Popup */}
            {showAuthModal && (
                <AuthModal
                    onClose={() => setShowAuthModal(false)}
                    onLogin={() => setShowAuthModal(false)}
                />
            )}
        </>
    );

}

export default Navbar;