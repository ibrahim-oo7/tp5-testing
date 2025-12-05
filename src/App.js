import logo from './logo.svg';
import './App.css';


import { Route,Routes,BrowserRouter } from 'react-router-dom';


import Favorites from './TP5copie/Favorites';
import RecipeList from './TP5copie/RecipeList';
import SearchBar from './TP5copie/SearchBar';
import RecipeDetails from './TP5copie/RecipeDetails'

function App() {
  return (
    <div className="App">
      <BrowserRouter>
       <Routes>
        <Route path='/Favorites' element={<Favorites/>} />
        <Route path='/RecipeList' element={<RecipeList/>} />
        <Route path='/RecipeDetails' element={<RecipeDetails/>} />
        <Route path='/SearchBar' element={<SearchBar/>}/>
        <Route path="*" element={<RecipeList />} /> 
       </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
