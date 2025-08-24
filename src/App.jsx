import {useState} from "react";

function App(){
  const [count, setCount] = useState(0);
  const handleIncrement = () => {
    setCount(count + 1);
  }

  const handleDecrement = () => {
    setCount(count - 1);
  }

  return(
    <>
    <h1>Counter App</h1>
    <h1>Count: {count}</h1>
    <button onClick={handleIncrement}>Increment</button>
    <button onClick={handleDecrement}>Decrement</button>
    </>
  )
}

export default App;