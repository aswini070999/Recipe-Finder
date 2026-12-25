import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Profile() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    const [isEditing, setIsEditing] = useState(false);

    const [editName, setEditName] = useState('');
    const [editEmail, setEditEmail] = useState('');

    useEffect(() => {

        const savedUser = JSON.parse(
            localStorage.getItem('recipeUser') || 'null'
        );

        setUser(savedUser);

        if (savedUser) {
            setEditName(savedUser.name || '');
            setEditEmail(savedUser.email || '');
        }

    }, []);

    // Save Profile
    const handleSave = () => {

        if (!editName.trim() || !editEmail.trim()) {
            alert('Please fill all fields');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editEmail.trim())) {
            alert('Please enter a valid email address');
            return;
        }

        const updatedUser = {
            ...user,
            name: editName.trim(),
            email: editEmail.trim()
        };

        localStorage.setItem(
            'recipeUser',
            JSON.stringify(updatedUser)
        );

        localStorage.setItem('userName', editName.trim());

        setUser(updatedUser);
        setEditName(updatedUser.name);
        setEditEmail(updatedUser.email);

        setIsEditing(false);

        window.dispatchEvent(new Event('authChange'));

        alert('Profile updated successfully!');
        navigate('/');
    };

    // Cancel Editing
    const handleCancel = () => {

        setEditName(user.name);
        setEditEmail(user.email);

        setIsEditing(false);

    };

    if (!user) {
        return (
            <div className="min-h-screen bg-[#F0F7ED] flex items-center justify-center">
                <p className="text-gray-600">Profile not found.</p>
            </div>
        );
    }

    return (

        <div className="min-h-screen bg-[#F0F7ED] px-4 py-12">

            {/* Page Heading */}
            <h1 className="text-3xl font-bold text-[#315C36] text-center">
                My Profile
            </h1>

            <p className="text-center text-gray-500 mt-2">
                Manage your account information
            </p>

            {/* Profile Card */}
            <div className="bg-white w-full max-w-lg mx-auto mt-10 p-8 rounded-2xl shadow-lg">

                {/* Profile Image */}
                <div className="text-center mb-8">

                    <div className="w-24 h-24 bg-[#DCEBD5] rounded-full flex items-center justify-center mx-auto">

                        <span className="text-5xl">
                            👤
                        </span>

                    </div>

                    <h2 className="text-2xl font-bold text-[#315C36] mt-4">
                        {isEditing ? editName || 'Your Name' : user.name}
                    </h2>

                    <p className="text-gray-500 mt-1">
                        Recipe Finder User
                    </p>

                </div>

                {/* Name Field */}
                <div className="mb-5">

                    <label className="block text-gray-700 font-semibold mb-2">
                        Full Name
                    </label>

                    <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        disabled={!isEditing}
                        className={`w-full border rounded-lg px-4 py-3 outline-none transition
                            ${isEditing
                                ? 'border-green-500 bg-white focus:ring-2 focus:ring-green-200'
                                : 'border-gray-300 bg-gray-50'
                            }`}
                    />

                </div>

                {/* Email Field */}
                <div className="mb-6">

                    <label className="block text-gray-700 font-semibold mb-2">
                        Email Address
                    </label>

                    <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        disabled={!isEditing}
                        className={`w-full border rounded-lg px-4 py-3 outline-none transition
                            ${isEditing
                                ? 'border-green-500 bg-white focus:ring-2 focus:ring-green-200'
                                : 'border-gray-300 bg-gray-50'
                            }`}
                    />

                </div>

                {/* Buttons */}
                <div className="flex gap-3">

                    {isEditing ? (

                        <>

                            <button
                                type="button"
                                onClick={handleSave}
                                className="flex-1 bg-[#A8C99A] text-[#1F3B25] font-semibold py-3 rounded-lg hover:bg-[#91B981] transition duration-300"
                            >
                                Save Changes
                            </button>

                            <button
                                type="button"
                                onClick={handleCancel}
                                className="flex-1 bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-300 transition duration-300"
                            >
                                Cancel
                            </button>

                        </>

                    ) : (

                        <button
                            type="button"
                            onClick={() => setIsEditing(true)}
                            className="w-full bg-[#A8C99A] text-[#1F3B25] font-semibold py-3 rounded-lg hover:bg-[#91B981] transition duration-300"
                        >
                            Edit Profile
                        </button>

                    )}

                </div>

            </div>

        </div>

    );

}

export default Profile;