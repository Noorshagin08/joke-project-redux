import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { fetchjoke } from "./jokeslice";

function App() {

  const [category,setcategory] = useState()
  const joke = useSelector(function(state){
   return state.joke.joke
  })

  const dispatch = useDispatch()
  function handlechange(event){
    setcategory(event.target.value)
  }

function handlefetch(){
 dispatch(fetchjoke(category))
}



  return (
    <div>
    <input onChange={handlechange} ></input>
    <button onClick={handlefetch}>GetJokes</button>
    <h1>{joke}</h1>
    </div>
  );
}

export default App;
