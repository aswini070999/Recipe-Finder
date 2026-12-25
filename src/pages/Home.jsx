import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

import homeImage from '../assets/Home_image.jpg';


function Home() {

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
            .then((response) => response.json())
            .then((data) => {
                setCategories(data.categories.slice(0, 6) || []);
            })
            .catch((error) => {
                console.log('Error fetching categories:', error);
            })
            .finally(() => {
                setLoading(false);
            });

    }, []);

    return (
        <main className="min-h-screen bg-green-50">

            {/* Hero Section */}
            <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16">

                <div className="md:w-1/2">

                    <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
                        Discover Delicious Recipes
                    </h1>

                    <p className="text-gray-600 text-lg mb-6">
                        Find your favorite food recipes and learn
                        how to prepare delicious meals at home.
                    </p>

                    <div className="mt-8">
                        <p className="text-green-800 text-lg font-semibold tracking-wide">
                            Fresh Ideas. Delicious Moments. Happy Cooking!
                        </p>
                        <p className="text-gray-500 text-sm mt-2">
                            Making every meal a memorable experience.
                        </p>
                    </div>

                </div>

                <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">

                    <img src={homeImage} alt="Delicious food"
                        className="w-full max-w-md rounded-2xl shadow-lg"
                    />

                </div>

            </section>

            {/* Explore Categories Section */}

            <section className="px-8 py-16 bg-white">

                <h2 className="text-3xl md:text-4xl font-extrabold text-green-800 text-center">
                    Explore Categories
                </h2>

                <div className="w-20 h-1 bg-green-600 rounded-full mx-auto mt-3"></div>

                <p className="text-gray-600 text-center mt-5">
                    Discover delicious dishes from different food categories.
                </p>

                {loading ? (
                    <p className="text-center mt-10 text-gray-600">
                        Loading Categories...
                    </p>
                ) : (

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-10 max-w-full mx-auto">

                        {categories.map((category) => (

                            <div
                                key={category.idCategory}
                                className="bg-[#E2EEDC] rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer"
                            >

                                <img
                                    src={category.strCategoryThumb}
                                    alt={category.strCategory}
                                    className="w-full h-52 object-contain p-4"
                                />

                                <div className="text-center p-5">

                                    <h3 className="text-xl font-bold text-green-800">
                                        {category.strCategory}
                                    </h3>

                                </div>

                            </div>

                        ))}

                    </div>
                )}

                {/* View All Categories */}
                <div className="text-center mt-10">

                    <Link
                        to="/categories"
                        className="inline-flex items-center gap-3 text-green-800 font-bold text-lg hover:text-green-600 transition"
                    >
                        View All Categories
                        <span className="text-3xl">→</span>
                    </Link>

                </div>

            </section>


            {/* Footer Section */}

            <footer className="bg-[#244B2C] text-white px-8 py-12">

                <div className="max-w-5xl mx-auto text-center">

                    <h2 className="text-3xl font-bold mb-4">
                        🍽️ Recipe Finder
                    </h2>

                    <p className="text-green-100 text-base leading-7 max-w-2xl mx-auto">
                        Welcome to Recipe Finder! Discover a variety of
                        delicious recipes, explore different food categories
                        and find inspiration for your everyday cooking.
                    </p>

                    <div className="w-16 h-1 bg-[#A8C99A] rounded-full mx-auto my-6"></div>

                    <p className="text-green-200 text-sm">
                        Bringing delicious ideas to your kitchen.
                    </p>

                    <p className="text-green-100 text-sm mt-6">
                        © 2026 Recipe Finder. All Rights Reserved.
                    </p>

                </div>

            </footer>

        </main>
    );
}

export default Home;