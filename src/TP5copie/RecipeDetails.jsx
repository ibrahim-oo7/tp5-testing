import { MdFavoriteBorder } from "react-icons/md";
import { MdFavorite } from "react-icons/md";
import { useLocation,useNavigate } from "react-router-dom"
export default function RecipeDetails(props){
const modalContainer = {
  position: "fixed",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "70%",
  height: "80%",
  backgroundColor: "#fff",
  borderRadius: "18px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
  padding: "30px",
  overflowY: "auto",
  zIndex: 999,
  display: "flex",
  flexDirection: "column",
  gap: "25px"
};

const header = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};

const topLeft = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
};

const recipeImage = {
  width: "90px",
  height: "90px",
  borderRadius: "12px",
  objectFit: "cover",
};

const categoryText = {
  color: "#555",
  fontSize: "15px",
};

const closeBtn = {
  backgroundColor: "#f1f5f9",
  border: "none",
  padding: "10px 18px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
  marginTop:"20px"
};

const favoriteBtn = {
  backgroundColor: "#f1f5f9",
  border: "none",
  padding: "10px 18px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
  marginRight: "10px",
};

const content = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "20px",
};

const sectionTitle = {
  fontSize: "20px",
  marginBottom: "10px",
  fontWeight: "700",
};

const listItem = {
  marginBottom: "8px",
  lineHeight: "1.5",
};

const videoLink = {
  color: "#e63946",
  textDecoration: "underline",
  fontWeight: "600",
};

const { state } = useLocation();
const navigate = useNavigate();
const itm = state.item;
const favs = state.favorites;

const isFavorite = favs.includes(itm.strMeal)

    return(
        <>
        <div style={modalContainer}>
      
        <div style={header}>
        <div style={topLeft}>
          <img src={itm.strMealThumb} alt="" style={recipeImage} />
          <div>
            <h2>{itm.strMeal}</h2>
            <p style={categoryText}>{itm.strCategory} • {itm.strArea}</p>
          </div>
        </div>

        <div>
          {/* <button style={favoriteBtn} onClick={props.favorite}>Favori {isFavorite ? <MdFavorite />: <MdFavoriteBorder />} </button> */}
          
          <button style={closeBtn} onClick={() => navigate("/RecipeList")}>Fermer</button>
        </div>
      </div>
      <div style={content}>
        
        <div>
          <h3 style={sectionTitle}>Instructions</h3>
          <p style={listItem}>{itm.strInstructions}</p>
        </div>

        <div>
          <h3 style={sectionTitle}>Ingrédients</h3>
              <ul>
                <li style={listItem}>   {itm.strIngredient1}-- {itm.strMeasure1}  </li>
                <li style={listItem}>   {itm.strIngredient2}-- {itm.strMeasure2}  </li>
                <li style={listItem}>   {itm.strIngredient3}-- {itm.strMeasure3}  </li>
                <li style={listItem}>   {itm.strIngredient4}-- {itm.strMeasure4}  </li>
                <li style={listItem}>   {itm.strIngredient5}-- {itm.strMeasure5}  </li>
                <li style={listItem}>   {itm.strIngredient6}-- {itm.strMeasure6}  </li>
                <li style={listItem}>   {itm.strIngredient7}-- {itm.strMeasure7}  </li>
                <li style={listItem}>   {itm.strIngredient8}-- {itm.strMeasure8}  </li>
                <li style={listItem}>   {itm.strIngredient9}-- {itm.strMeasure9}  </li>
              </ul>
        </div>
      </div>

    
      <h3 style={sectionTitle}>Vidéo</h3>
      <a href={itm.strYoutube} target="_blank" style={videoLink}>
        Regarder sur YouTube
      </a>

    </div>

        </>
    )
}