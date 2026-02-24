import { useEffect, useState } from "react";
const URL = "https://api.spoonacular.com/recipes/complexSearch";
const API_KEY = "ad77617027ba40aeb0f3e7fda720afc1";
import styles from "./search.module.css";


export default function Search ({foodData, setFoodData}) {
    const [query, setQuery] = useState("Pizza");
    useEffect(() => {
        async function fetchFood () {
            const res = await fetch(`${URL}?query=${query}&apiKey=${API_KEY}`);
            const data = await res.json();
            console.log(data.results);
            setFoodData(data.results);
            
        }
        fetchFood();
    },[query]);

    return <div className={styles.searchContainer}>
        <input className={styles.input} onChange={(e) => setQuery(e.target.value)} value = {query} type="text"/>
    </div>
}