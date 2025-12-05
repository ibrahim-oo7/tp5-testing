import { MdFavoriteBorder } from "react-icons/md";
import { MdFavorite } from "react-icons/md";
import { useNavigate } from "react-router-dom"
export default function RecipeItem(props){
    const immg = {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "12px",
  };
const carde = {
    width: "400px",
    padding: "20px",
    margin: "20px auto",
    borderRadius: "15px",
    background: "white",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.4)",
    fontFamily: "Arial",
  };
  const btn = {
padding: "10px 15px",
borderRadius: "8px",
border: "none",
cursor: "pointer",
fontWeight: "bold",
background: "#1fc22c7a",
transition: "0.3s",
marginRight: "10px",
textDecoration:"none"
};
const a = {
  textDecoration:"none"
}
  const btnn= {
padding: "10px 15px",
borderRadius: "8px",
border: "none",
cursor: "pointer",
fontWeight: "bold",
background: "#c93b927c",
transition: "0.3s",
marginRight: "10px",
};

    const isFavorite = props.favorites.includes(props.item.strMeal)
    let navigate = useNavigate();
    return(
        <>
        <div style={carde}>
            <img src={props.item.strMealThumb} style={immg} alt="" />
            <button onClick={props.favorite} style={btn}>{isFavorite ?  <MdFavorite /> : <MdFavoriteBorder /> }  </button>
           
            
            <h2>{props.item.strMeal}</h2>
            <p>{props.item.strCategory}</p>
            <div>
                <button onClick={() => navigate("/RecipeDetails",{ state : {
                  item: props.item,
                  favorites:props.favorites
            
                }})}
                  style={btnn}>Voir details</button>
                <button style={btn}><a style={a} href={props.item.strSource} target="_blank">Source</a></button>
            </div>
           
        </div>
        </>
    )
}