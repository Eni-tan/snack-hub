import FoodItems from "./FoodItems";
import styles from "./foodList.module.css";

export default function FoodList ({foodData, setFoodId}) {
    return <div className={styles.list}>
        {foodData.map((food) => <FoodItems setFoodId={setFoodId} key={food.id} food={food}/>)}
    </div>
}