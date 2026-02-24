import { use, useEffect, useState } from "react";
import styles from "./foodDetails.module.css";
export default function FoodDetails ({foodId}) {


    const [food, setFood] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const URL = `https://api.spoonacular.com/recipes/${foodId}/information`;
    const API_KEY = "ad77617027ba40aeb0f3e7fda720afc1";
    useEffect(() => {
       async function fetchFood () {
           const res = await fetch(`${URL}?apiKey=${API_KEY}`);
           const data = await res.json()
           console.log(data)
           setFood(data)
           setIsLoading(false)
        }
        fetchFood()
    }, [foodId])
    return <div>
              <div className={styles.recipeCard}>
                    <h1 className={styles.recipeName} >{food.title}</h1>
                    <img className={styles.recipeImage} src={food.image} />
                    <div className={styles.recipeDetails}>
                        
                        <span>
                        <strong>⌚{food.readyInMinutes} Minutes</strong>
                        </span>
                        <span>
                        👨‍👩‍👧‍👦 <strong>Serves {food.servings}</strong>
                        </span>
                        <span>
                        <strong> {food.vegetarian? '🥕Vegetarian': "🍗Non-vegetarian"}</strong>
                        </span>
                        <span>
                        <strong>{food.vegan? "🥩vegan": ""}</strong>
                        </span>
                    </div>
                    <div>
                      <strong> <span>${food.pricePerServing / 100} Per serving</span> </strong>
                    </div>
                    <div>
                        <ol>
                            {isLoading? <p>Loading...</p>: food.analyzedInstructions[0].steps.map((step) =>
                            (<li key={food.id}>{step.step}</li>))}
                        </ol>
                
                    </div>               
             </div>
          </div>
}
