import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function RecipeDetails() {

    const { id } = useParams();

    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {

        const controller = new AbortController();

        setLoading(true);
        setError('');

        fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
            { signal: controller.signal }
        )
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch recipe');
                }

                return response.json();
            })
            .then(data => {
                console.log(data);
                setRecipe(data.meals ? data.meals[0] : null);
            })
            .catch(error => {
                if (error.name !== 'AbortError') {
                    setError('Unable to load recipe details');
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();

    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F1F7EC] flex flex-col items-center justify-center px-4 text-center">

                <div className="relative w-20 h-20">
                    <div className="absolute inset-0 border-4 border-[#DCEBD3] rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-transparent border-t-[#234B2C] rounded-full animate-spin"></div>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-[#234B2C] mt-6">
                    Preparing Your Recipe......
                </h2>

                <p className="text-gray-500 mt-2 text-sm">
                    Please wait while we fetch the delicious details...
                </p>

                <div className="flex gap-2 mt-5">
                    <span className="w-2 h-2 bg-green-700 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-green-700 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 bg-green-700 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>

            </div>
        );
    }

    if (error) {
        return (
            <p className="text-center text-red-600 px-4 py-10">
                {error}
            </p>
        );
    }

    if (!recipe) {
        return (
            <p className="text-center mt-10 px-4">
                Recipe not found.
            </p>
        );
    }

    return (
        <main className="min-h-screen bg-[#F1F7EC] px-3 sm:px-5 md:px-8 py-6 sm:py-10">

            <div className="max-w-6xl mx-auto">

                {/* Recipe Header */}
                <div className="text-center mb-6 sm:mb-8">

                    <p className="text-green-700 font-semibold tracking-widest uppercase text-xs sm:text-sm mb-2">
                        Delicious Recipe
                    </p>

                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#234B2C] mb-4 break-words">
                        {recipe.strMeal}
                    </h1>

                    <div className="flex justify-center gap-2 sm:gap-3 flex-wrap">

                        {recipe.strCategory?.trim() && (
                            <span className="bg-[#DCEBD3] text-green-800 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold">
                                {recipe.strCategory}
                            </span>
                        )}

                        {recipe.strArea?.trim() && (
                            <span className="bg-[#DCEBD3] text-green-800 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold">
                                {recipe.strArea}
                            </span>
                        )}

                    </div>

                </div>

                {/* Main Recipe Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 md:gap-8 items-start">

                    {/* Left - Image */}
                    <div className="bg-white p-2 sm:p-3 rounded-2xl shadow-lg min-w-0">

                        <img
                            src={recipe.strMealThumb}
                            alt={recipe.strMeal}
                            className="w-full h-56 sm:h-72 md:h-80 lg:h-[450px] object-cover rounded-xl"
                        />

                        <div className="p-3 sm:p-4">

                            <h2 className="text-lg sm:text-xl font-bold text-[#234B2C]">
                                About This Recipe
                            </h2>

                            <p className="text-gray-600 mt-2 leading-7 text-sm sm:text-base">
                                Discover the taste of {recipe.strMeal}.
                                Follow the ingredients and instructions
                                to prepare this delicious dish.
                            </p>

                            {recipe.strYoutube && (
                                <a
                                    href={recipe.strYoutube}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-block mt-4 bg-red-600 text-white px-4 sm:px-5 py-2 rounded-full text-sm sm:text-base font-semibold hover:bg-red-700 transition"
                                >
                                    ▶ Watch Video
                                </a>
                            )}

                        </div>

                    </div>

                    {/* Right - Ingredients */}
                    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg min-w-0">

                        <div className="flex flex-wrap justify-between items-center gap-2 mb-5 sm:mb-6">

                            <h2 className="text-xl sm:text-2xl font-bold text-[#234B2C]">
                                Ingredients
                            </h2>

                            <span className="bg-green-100 text-green-800 text-xs sm:text-sm px-3 py-1 rounded-full">
                                {Array.from({ length: 20 }, (_, index) =>
                                    recipe[`strIngredient${index + 1}`]?.trim()
                                ).filter(Boolean).length} Items
                            </span>

                        </div>

                        <div className="space-y-2 sm:space-y-3">

                            {Array.from({ length: 20 }, (_, index) => {

                                const ingredient = recipe[`strIngredient${index + 1}`];
                                const measure = recipe[`strMeasure${index + 1}`];

                                if (!ingredient || !ingredient.trim()) return null;

                                return (
                                    <div
                                        key={index}
                                        className="flex items-start sm:items-center justify-between gap-2 sm:gap-3 bg-[#F3F8EF] hover:bg-[#E5F0DE] p-2 sm:p-3 rounded-xl transition min-w-0"
                                    >

                                        <div className="flex items-start sm:items-center gap-2 sm:gap-3 min-w-0">

                                            <span className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 flex items-center justify-center rounded-full bg-green-700 text-white text-xs sm:text-sm">
                                                ✓
                                            </span>

                                            <span className="text-gray-700 font-medium text-sm sm:text-base break-words">
                                                {ingredient}
                                            </span>

                                        </div>

                                        <span className="text-green-800 font-semibold text-xs sm:text-sm text-right shrink-0 max-w-[40%] break-words">
                                            {measure}
                                        </span>

                                    </div>
                                );

                            })}

                        </div>

                    </div>

                </div>

                {/* Instructions Section */}
                <div className="bg-white p-4 sm:p-6 md:p-9 rounded-2xl shadow-lg mt-5 sm:mt-8">

                    <div className="mb-5 sm:mb-6">

                        <p className="text-green-700 text-xs sm:text-sm font-semibold uppercase tracking-widest">
                            Cooking Guide
                        </p>

                        <h2 className="text-2xl sm:text-3xl font-bold text-[#234B2C] mt-2">
                            Instructions
                        </h2>

                        <p className="text-gray-500 mt-2 text-sm sm:text-base">
                            Follow these steps to prepare your recipe.
                        </p>

                    </div>

                    <div className="bg-[#F3F8EF] p-3 sm:p-5 md:p-7 rounded-xl">

                        <p className="text-gray-700 leading-7 sm:leading-8 text-sm sm:text-base whitespace-pre-line break-words">
                            {recipe.strInstructions}
                        </p>

                    </div>

                </div>

            </div>

        </main>
    );
}

export default RecipeDetails;