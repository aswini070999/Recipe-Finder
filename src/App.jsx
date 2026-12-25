import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Category from './pages/Category';
import CategoryRecipes from './pages/CategoryRecipes';
import RecipeDetails from './pages/RecipeDetails';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import Profile from './pages/Profile';
import About from './pages/About';

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" 
                    element={<Home />} />
                <Route path="/categories" 
                    element={<Category />} />
                <Route path="/recipes/:category" 
                    element={<CategoryRecipes />} />
                <Route path="/recipes/:category/:id" 
                    element={<RecipeDetails />} />
                <Route path="/about" 
                    element={<About />} />
                <Route path="/profile" 
                    element={<Profile />} />
            </Routes>
        </>
    );
}

export default App;