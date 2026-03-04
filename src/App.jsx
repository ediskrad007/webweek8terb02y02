import {useState} from "react";
function App() {
  /* You will need to use a boolean state to manage the weather */
  const [isRaining, setisRaining] = useState(false);
 
  function onSunClick() {
    // Complete this code when we click on Sunny Time
    setisRaining(false);
  }

  function onRainClick() {
    // Complete this code when we click on Sunny Time
    setisRaining(true);
  }

  function getTitle() {
    // This function manage the H1 text, depending on the weather
    if(isRaining){
      return "Rain time" ;
    }
    return "Sunny time ";
  }

  function getBackgroundColor() {
    // This function manage the main class value, depending on the weather
    if(isRaining){
      return "rainy";
    }
    return "sunny";
  }

  return (
    <main className = {getBackgroundColor()}>
      <h1>{getTitle()}</h1>
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );

}
export default App;
