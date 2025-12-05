import { useState,useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import RecipeItem from "./RecipeItem";
import SearchBar from "./SearchBar";
import { useNavigate } from "react-router-dom"

export default function RecipeList(){
     const btn = {
        border:"none",
        borderRadius:"10px",
        color:"white",
        backgroundColor:"#1E0F1C",
        padding:"10px",
        marginLeft:"20px",
        paddingRight:"30px",
        paddingLeft:"30px",
        cursor:"pointer"
    }

    const [data,setData] = useState([]);
    const [originData,setOrigindata] = useState([]);

    const [searchParams, setSearchParams] = useSearchParams();
    const showSearch = searchParams.get("search") === "1"; 

    // const getData = async () => {
    //     const response = await 
    //     fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=potato');
    //     const donnes = await response.json();
    //     return donnes;
    // }
    // useEffect(() => {
    //     getData().then((donnes) => setData(donnes));
    // },[])
    useEffect(() => { const getData = async () => {
            axios.get("https://www.themealdb.com/api/json/v1/1/search.php?s=potato").then((reponse) => {
                
                setData(reponse.data.meals)
                setOrigindata(reponse.data.meals)
            })   
        }
       getData()},[]);

        const handleRecherche = () => {
        if(inputValue.trim()){
            const resultat = originData.filter(item => item.strMeal.toLowerCase().includes(inputValue.toLowerCase()))
            setData(resultat) 
        }else{
            setData(originData);
        }
       }
       const [inputValue,setInputValue] = useState("");

    //    const [showdetails,setShowdetails] = useState(false)
    //    const handleDetais = () => {
    //         setShowdetails(true)
    //    }
       const [favorites,setFavorites] = useState([]);
       const handlefavorite = (index) => {
            const item = data[index];

            const exists = favorites.includes(item.strMeal);
            if (exists) {
                setFavorites(prev => prev.filter(meal => meal !== item.strMeal));
            } else {
                setFavorites(prev => [...prev, item.strMeal]);
            }
        }
        let navigate = useNavigate();
   
    return(
        <>
        <button onClick={() => setSearchParams({search : "1"})}>go to Search</button>
        {showSearch && (
             <SearchBar
            inputValue={inputValue}
            setInputValue={setInputValue}
            recherche={handleRecherche}
            favorite={favorites}
        />
        )}
       
         <button style={btn} onClick={() => navigate("/Favorites",{ state : { favorites: favorites}})} >Show favorites</button>
        <div style={{
            display:"flex",
            justifyContent:"space-between"
        }}>
             <p style={{
            marginLeft:"25px"
        }}>{data.length ? `${data.length} recette(s) trouvee(s)` : `Aucun resultat`}</p>
            
        </div>       
        <div style={{
            display:"flex",
            justifyContent:"space-between",
            flexWrap:"wrap"
        }}>
            {data.map((item,index) =>(
        <RecipeItem
        key={index}
        item={item}
        favorite={() =>handlefavorite(index)}
        // details={handleDetais}
        // showdetails={showdetails}
        // setShowdetails={setShowdetails}
        favorites={favorites}
         />
        ))}
        </div>
        </>
    )
}