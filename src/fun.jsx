import{useState} from 'react';
import App from "./App";
import "./App.css";

function Fun() {
    const [count, setCount] = useState(50);
    function increment() {
        setCount(count + 2);
    }
    function decrement() {
        setCount(count - 2);
    }
    function reset() {
        setCount(50);
    }   
    return (
        <div className="count">
            <h2>Use State Hook with Functions ++2, st=50</h2>
            <h1>Counter: {count}</h1>
            <button className="decrement" onClick={decrement}>--</button>
            <button className="reset" onClick={reset}>Reset</button>
            <button className="increment" onClick={increment}>++</button>
        </div>
    );
}
export default Fun;