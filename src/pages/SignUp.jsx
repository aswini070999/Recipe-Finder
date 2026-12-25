
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function SignUp() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const navigate = useNavigate();

    useEffect(() => {

        const savedUser = localStorage.getItem('recipeUser');
        const isLoggedIn = localStorage.getItem('isLoggedIn');

        if (isLoggedIn === 'true') {
            navigate('/');
        }
        else if (savedUser) {
            navigate('/login');
        }

    }, [navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !email || !password || !confirmPassword) {
            alert('Please fill all fields');
            return;
        }

        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        // Check existing user
        const existingUser = JSON.parse(
            localStorage.getItem('recipeUser') || 'null'
        );

        if (existingUser && existingUser.email === email) {
            alert('Email already registered!');
            return;
        }

        // Save user details
        const userData = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem('recipeUser', JSON.stringify(userData));

        alert('Account created successfully!');

        navigate('/login');
    };


    return (
        <div className="min-h-screen bg-[#F0F7ED] flex items-center justify-center px-4 py-10">

            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

                <div className="text-center mb-7">

                    <h1 className="text-3xl font-bold text-[#315C36]">
                        🍽️ Recipe Finder
                    </h1>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-5">
                        Create Account
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Join us and explore delicious recipes.
                    </p>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
                        />
                    </div>

                    <div className="mb-4">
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

                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Create password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-gray-700 font-medium mb-2">
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            placeholder="Confirm password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#A8C99A] text-[#1F3B25] font-semibold py-3 rounded-lg hover:bg-[#91B981] transition duration-300"
                    >
                        Create Account
                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Already have an account?
                    <Link to="/login" className="text-green-700 font-semibold ml-1">
                        Sign In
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

export default SignUp;
