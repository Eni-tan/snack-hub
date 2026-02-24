import { useState } from "react";
import Search from "./component/Search";
import FoodList from "./component/FoodList";
import Nav from "./component/Nav";
import "./Apps.css";
import Container from "./component/Container";
import InnerContainer from "./component/innerContainer";
import FoodDetails from "./component/FoodDetails";


export default function App() {
  const [foodData, setFoodData] = useState([]); 
  const [foodId, setFoodId] = useState("658615");
  return (
    <div className="App">
      <Nav />
      <Search foodData={foodData} setFoodData={setFoodData} />
      <Container>
         <InnerContainer>
            <FoodList setFoodId={setFoodId} foodData={foodData}/>
         </InnerContainer>
         <InnerContainer>
            <FoodDetails foodId={foodId}/>
         </InnerContainer>
      </Container>
    </div>
  )
}
