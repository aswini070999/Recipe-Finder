
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Category from './pages/Category';
import CategoryRecipes from './pages/CategoryRecipes';
import RecipeDetails from './pages/RecipeDetails';
import Profile from './pages/Profile';
import About from './pages/About';

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route
                    path="/"
                    element={<Home />}
                />

                {/* All Recipe Categories */}
                <Route
                    path="/recipes"
                    element={<Category />}
                />

                {/* Recipes Based on Category */}
                <Route
                    path="/recipes/:category"
                    element={<CategoryRecipes />}
                />

                {/* Individual Recipe Details */}
                <Route
                    path="/recipes/:category/:id"
                    element={<RecipeDetails />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />

                <Route
                    path="/profile"
                    element={<Profile />}
                />
            </Routes>
        </>
    );
}

export default App;
