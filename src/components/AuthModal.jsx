import { useState } from 'react';

function AuthModal({ onClose, onLogin }) {

    const [activeTab, setActiveTab] = useState('signup');

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [showPassword, setShowPassword] = useState(false);

    const handleSignUp = (e) => {
        e.preventDefault();

        if (!name || !email || !password) {
            alert('Please fill all fields');
            return;
        }

        if (password.length < 8) {
            alert('Password must contain at least 8 characters');
            return;
        }

        const existingUser = JSON.parse(
            localStorage.getItem('recipeUser') || 'null'
        );

        if (existingUser && existingUser.email === email) {
            alert('Email already registered!');
            return;
        }

        const userData = {
            name,
            email,
            password
        };

        // Save account details
        localStorage.setItem('recipeUser', JSON.stringify(userData));

        // Automatically login after signup
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', name);

        // Update Navbar
        window.dispatchEvent(new Event('authChange'));

        alert('Account created successfully!');

        // Close popup and enter website
        onLogin();
    };

    const handleSignIn = (e) => {
        e.preventDefault();

        if (!email || !password) {
            alert('Please fill all fields');
            return;
        }

        const savedUser = JSON.parse(
            localStorage.getItem('recipeUser') || 'null'
        );

        if (!savedUser) {
            alert('Please create an account first!');
            setActiveTab('signup');
            return;
        }

        if (
            savedUser.email === email &&
            savedUser.password === password
        ) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userName', savedUser.name);

            window.dispatchEvent(new Event('authChange'));

            alert('Login Successful!');

            onLogin();
        } else {
            alert('Invalid email or password!');
        }
    };

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-md px-4 py-6"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-[560px] max-h-[90vh] overflow-y-auto rounded-[24px] shadow-2xl"
            >

                {/* Header */}
                <div className="relative bg-[#193F2D] px-10 py-9 text-white">

                    <button
                        onClick={onClose}
                        className="absolute right-6 top-5 text-3xl text-white/70 hover:text-white"
                    >
                        ×
                    </button>

                    <p className="text-xs tracking-[4px] text-[#D5C58F]">
                        RECIPE FINDER
                    </p>

                    <h2 className="mt-4 text-4xl font-normal">
                        {activeTab === 'signup'
                            ? 'Join the table'
                            : 'Welcome back'}
                    </h2>

                    <p className="mt-2 text-white/70">
                        {activeTab === 'signup'
                            ? 'Create your account for a smoother experience.'
                            : 'Sign in and discover delicious recipes.'}
                    </p>

                </div>

                {/* Form Section */}
                <div className="bg-[#F8F1E4] px-10 py-8">

                    {/* Tabs */}
                    <div className="mb-8 grid grid-cols-2 gap-3">

                        <button
                            onClick={() => setActiveTab('signin')}
                            className={`rounded-md py-3 font-semibold tracking-widest transition ${activeTab === 'signin'
                                    ? 'bg-[#193F2D] text-white shadow-md'
                                    : 'text-[#665A46] hover:bg-[#EDE5D5]'
                                }`}
                        >
                            SIGN IN
                        </button>

                        <button
                            onClick={() => setActiveTab('signup')}
                            className={`rounded-md py-3 font-semibold tracking-widest transition ${activeTab === 'signup'
                                    ? 'bg-[#193F2D] text-white shadow-md'
                                    : 'text-[#665A46] hover:bg-[#EDE5D5]'
                                }`}
                        >
                            SIGN UP
                        </button>

                    </div>

                    <form onSubmit={
                        activeTab === 'signup'
                            ? handleSignUp
                            : handleSignIn
                    }>

                        {/* Name - Sign Up only */}
                        {activeTab === 'signup' && (
                            <div className="mb-6">
                                <label className="mb-2 block text-sm tracking-[2px] text-[#665A46]">
                                    FULL NAME
                                </label>

                                <input
                                    type="text"
                                    placeholder="Your full name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full border border-[#C9BE9D] bg-[#FBF7ED] px-5 py-4 outline-none focus:border-[#193F2D]"
                                />
                            </div>
                        )}

                        {/* Email */}
                        <div className="mb-6">
                            <label className="mb-2 block text-sm tracking-[2px] text-[#665A46]">
                                EMAIL ADDRESS
                            </label>

                            <input
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border border-[#C9BE9D] bg-[#FBF7ED] px-5 py-4 outline-none focus:border-[#193F2D]"
                            />
                        </div>

                        {/* Password */}
                        <div className="mb-6">
                            <label className="mb-2 block text-sm tracking-[2px] text-[#665A46]">
                                PASSWORD
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder={
                                        activeTab === 'signup'
                                            ? 'Minimum 8 characters'
                                            : 'Enter your password'
                                    }
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full border border-[#C9BE9D] bg-[#FBF7ED] px-5 py-4 pr-20 outline-none focus:border-[#193F2D]"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[#665A46]"
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full rounded-lg bg-[#193F2D] py-4 font-semibold tracking-[2px] text-white transition hover:bg-[#24543D]"
                        >
                            {activeTab === 'signup'
                                ? 'CREATE ACCOUNT'
                                : 'SIGN IN'}
                        </button>

                    </form>

                    {/* Bottom Text */}
                    <p className="mt-6 text-center text-[#93866F]">
                        {activeTab === 'signup'
                            ? 'Already have an account?'
                            : "Don't have an account?"}

                        <button
                            onClick={() => {
                                setActiveTab(
                                    activeTab === 'signup'
                                        ? 'signin'
                                        : 'signup'
                                );
                                setPassword('');
                            }}
                            className="ml-1 font-semibold text-[#193F2D] hover:underline"
                        >
                            {activeTab === 'signup'
                                ? 'Sign in'
                                : 'Sign up'}
                        </button>
                    </p>

                </div>
            </div>
        </div>
    );
}

export default AuthModal;