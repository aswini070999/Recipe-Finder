import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

import categoryRecipeImage from '../assets/CategoryRecipe_image.webp';

function CategoryRecipes() {

    const { category } = useParams();

    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {

        const controller = new AbortController();

        setLoading(true);
        setError('');

        fetch(
            `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`,
            { signal: controller.signal }
        )
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch recipes');
                }
                return response.json();
            })
            .then(data => {
                setRecipes(data.meals || []);
            })
            .catch(error => {
                if (error.name !== 'AbortError') {
                    setError('Unable to load recipes. Please try again.');
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => {
            controller.abort();
        };

    }, [category]);

    return (
        <main className="min-h-screen bg-green-50 px-8 py-12">


            {/* Category Recipes Header */}
            <section className="relative w-full h-48 md:h-56 rounded-2xl overflow-hidden mb-8">

                {/* Background Image */}
                <img
                    src={categoryRecipeImage}
                    alt="Food Collection"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/50"></div>

                {/* Center Content */}
                <div className="relative z-10 flex flex-col items-center justify-center text-center h-full text-white px-4">

                    <h1 className="text-3xl md:text-4xl font-bold">
                        A World of Flavours
                    </h1>

                    <p className="mt-3 text-base md:text-lg">
                        Find your next favourite dish and bring delicious moments to your table.
                    </p>

                </div>

            </section>


            {loading && (

                <div className="flex flex-col items-center justify-center py-16">

                    <div className="w-14 h-14 border-4 border-green-200 border-t-green-700 rounded-full animate-spin"></div>
                    <p className="text-center text-green-700 mt-10">
                        Preparing recipes...
                    </p>

                </div>
            )}

            {error && (
                <p className="text-center text-red-600 mt-10">
                    {error}
                </p>
            )}

            {!loading && !error && (
                <div className="flex flex-wrap justify-center gap-6 mt-10">
                    {recipes.map(recipe => (

                        <Link
                            to={`/recipes/${category}/${recipe.idMeal}`}
                            key={recipe.idMeal}
                            className="bg-[#E2EEDC] text-[#25432B] w-full max-w-[260px] rounded-xl shadow-md p-4 text-center hover:bg-[#D4E5CD] hover:shadow-lg transition duration-300"                        >

                            <img
                                src={recipe.strMealThumb}
                                alt={recipe.strMeal}
                                className="w-full h-48 object-cover rounded-lg"
                            />

                            <h3 className="text-lg font-bold text-green-800 mt-3">
                                {recipe.strMeal}
                            </h3>
                            {/* View Recipe Button */}
                            <span className="inline-block mt-4 w-full bg-gradient-to-r from-green-700 to-green-600 text-white px-5 py-2.5 rounded-full font-semibold shadow-md hover:from-green-800 hover:to-green-700 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
                                Recipe Details <span className="ml-1">→</span>
                            </span>

                        </Link>

                    ))}

                </div>
            )}

            {!loading && !error && recipes.length === 0 && (
                <p className="text-center mt-10 text-gray-600">
                    No recipes found.
                </p>
            )}

        </main>
    );
}

export default CategoryRecipes;