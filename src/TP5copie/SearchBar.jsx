import { useNavigate } from "react-router-dom"
export default function SearchBar(props){
    const input = {
        width:"70%",
        padding:"10px",
        borderRadius:"10px",
        margin:"20px"
    }
    const btn = {
        border:"none",
        borderRadius:"10px",
        color:"white",
        backgroundColor:"#1E0F1C",
        padding:"10px",
        margin:"20px",
        paddingRight:"30px",
        paddingLeft:"30px",
        cursor:"pointer"
    }

     
    const navigate = useNavigate();
    return(
        <>
        <div >
            <input placeholder="recherher..." style={input} type="text" onChange={(e) => props.setInputValue(e.target.value)} />
            <button style={btn} onClick={() => props.recherche(props.inputValue)}>Search</button>
            <button style={btn} onClick={() => navigate('/RecherchBar')}>back to RecipeList</button>

        </div>
        </>
    )
}