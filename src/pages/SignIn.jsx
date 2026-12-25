
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function SignIn() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    
    const navigate = useNavigate();


    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email || !password) {
            alert('Please fill all fields');
            return;
        }

        // Get registered user
        const savedUser = JSON.parse(
            localStorage.getItem('recipeUser') || 'null'
        );

        if (!savedUser) {
            alert('Please create an account first!');
            return;
        }

        // Check email and password
        if (
            savedUser.email === email &&
            savedUser.password === password
        ) {
            // Save login status
            localStorage.setItem('isLoggedIn', 'true');

            localStorage.setItem('userName', savedUser.name);

            window.dispatchEvent(new Event('authChange'));


            alert('Login Successful!');

            navigate('/');
        } else {
            alert('Invalid email or password!');
        }
    };


    return (
        <div className="min-h-screen bg-[#F0F7ED] flex items-center justify-center px-4 py-10">

            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-[#315C36]">
                        🍽️ Recipe Finder
                    </h1>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6">
                        Welcome Back!
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Sign in to discover delicious recipes.
                    </p>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="mb-5">

                        <label className="block text-gray-700 font-medium mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
                        />

                    </div>

                    <div className="mb-6">

                        <label className="block text-gray-700 font-medium mb-2">
                            Password
                        </label>

                        <div className="relative">

                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-20 outline-none focus:border-green-600"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3 text-green-700 text-sm font-medium"
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#A8C99A] text-[#1F3B25] font-semibold py-3 rounded-lg hover:bg-[#91B981] transition duration-300"
                    >
                        Sign In
                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Don't have an account?
                    <Link to="/signup" className="text-green-700 font-semibold ml-1">
                        Sign Up
                    </Link>
                </p>

                <div className="text-center mt-4">
                    <Link to="/" className="text-sm text-gray-500 hover:text-green-700">
                        ← Back to Home
                    </Link>
                </div>

            </div>

        </div>
    );
}

export default SignIn;
