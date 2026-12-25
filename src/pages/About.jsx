function About() {
    return (
        <div className="min-h-screen bg-[#F0F7ED]">

            {/* Header Section */}
            <section className="bg-[#DCEBD5] py-16 text-center px-4">
                <h1 className="text-4xl font-bold text-[#315C36]">
                    About Recipe Finder
                </h1>

                <p className="text-gray-600 mt-4 text-lg">
                    Discover, Explore and Enjoy Delicious Recipes
                </p>
            </section>

            {/* About Content */}
            <section className="max-w-5xl mx-auto px-6 py-16">

                <div className="bg-white rounded-2xl shadow-md p-8 md:p-12">
                    <h2 className="text-2xl font-bold text-[#315C36] mb-5">
                        Welcome to Recipe Finder!
                    </h2>

                    <p className="text-gray-600 leading-8">
                        Recipe Finder is a simple and user-friendly web
                        application that helps you discover delicious
                        recipes from different food categories.
                        Explore various dishes, view recipe details,
                        and find inspiration for your next meal.
                    </p>

                    <p className="text-gray-600 leading-8 mt-4">
                        Whether you are looking for a quick meal or
                        something new to try, Recipe Finder makes
                        exploring recipes easy and enjoyable.
                    </p>
                </div>

                {/* Features */}
                <div className="mt-12">
                    <h2 className="text-3xl font-bold text-[#315C36] text-center mb-8">
                        What You Can Do
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-4xl mb-4">🍽️</div>
                            <h3 className="text-xl font-bold text-[#315C36]">
                                Explore Categories
                            </h3>
                            <p className="text-gray-600 mt-3">
                                Discover recipes from different food categories.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-4xl mb-4">🔍</div>
                            <h3 className="text-xl font-bold text-[#315C36]">
                                Find Recipes
                            </h3>
                            <p className="text-gray-600 mt-3">
                                Browse different dishes and discover new meals.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-4xl mb-4">❤️</div>
                            <h3 className="text-xl font-bold text-[#315C36]">
                                Save Favorites
                            </h3>
                            <p className="text-gray-600 mt-3">
                                Keep your favorite recipes in one place.
                            </p>
                        </div>

                    </div>
                </div>

                {/* API Section */}
                <div className="bg-white rounded-2xl shadow-md p-8 mt-12 text-center">
                    <h2 className="text-2xl font-bold text-[#315C36] mb-4">
                        Powered by TheMealDB
                    </h2>

                    <p className="text-gray-600 leading-7">
                        Recipe Finder uses TheMealDB API to retrieve
                        recipe categories, meal information, and
                        cooking instructions.
                    </p>
                </div>

            </section>
        </div>
    );
}

export default About;
