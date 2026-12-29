
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import categoryImage from '../assets/Category_image.jpeg';

function Category() {

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
            .then(response => response.json())
            .then(data => {
                setCategories(data.categories || []);
                console.log("All Categories:", data.categories);
            })
            .catch(error => {
                console.log("Error fetching categories:", error);
            })
            .finally(() => {
                setLoading(false);
            });

    }, []);

    return (
        <section className="px-8 py-12">

            {/* Category Header Banner */}
            <section className="relative w-full h-48 md:h-56 rounded-2xl overflow-hidden mb-8">

                <img
                    src={categoryImage} alt="Fresh Salad"
                    className="absolute inset-0 w-full h-full object-cover"
                />


                <div className="absolute inset-0 bg-black/40"></div>

                <div className="relative z-10 flex flex-col items-center justify-center text-center h-full text-white px-4">

                    <h1 className="text-3xl md:text-4xl font-bold">
                        Discover Delicious Dishes
                    </h1>

                    <p className="mt-3 text-base md:text-lg">
                        Explore a collection of handpicked recipes
                        and find something delicious to cook today.
                    </p>

                </div>

            </section>

            {loading ? (

                <div className="flex flex-col items-center justify-center py-16">

                    <div className="w-14 h-14 border-4 border-green-200 border-t-green-700 rounded-full animate-spin"></div>

                    <p className="text-green-700 text-lg font-semibold mt-5">
                        Preparing Delicious Recipes...
                    </p>

                    <p className="text-gray-500 mt-2">
                        Please wait...
                    </p>

                </div>

            ) : (

                <div className="flex flex-wrap justify-center gap-6 mt-8">

                    {categories.map((category) => (

                        <Link
                            to={`/recipes/${category.strCategory}`}
                            key={category.idCategory}
                            className="bg-[#E2EEDC] text-[#25432B] w-full max-w-[260px] rounded-xl shadow-md p-4 text-center hover:bg-[#D4E5CD] hover:shadow-lg transition duration-300"
                        >
                            <img
                                src={category.strCategoryThumb}
                                alt={category.strCategory}
                                className="w-full h-40 object-cover rounded-lg"
                            />

                            <h3 className="text-xl font-bold text-green-800 mt-3">
                                {category.strCategory}
                            </h3>

                            {/* View Recipe Button */}
                            <span className="inline-block mt-4 w-full bg-gradient-to-r from-green-700 to-green-600 text-white px-5 py-2.5 rounded-full font-semibold shadow-md hover:from-green-800 hover:to-green-700 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
                                View Dishes <span className="ml-1">→</span>
                            </span>

                        </Link>

                    ))}

                </div>

            )}

        </section>
    );
}

export default Category;
