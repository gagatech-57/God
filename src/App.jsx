import { useState } from "react";
import "./App.css";
import { SpeedInsights } from "@vercel/speed-insights/next"

function App() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [items, setItems] = useState([
    "Apple",
    "Banana",
    "Orange",
    "mango",
    "Grapes",
    "milk"
  ]);

  const [newItem, setNewItem] = useState("");

  const [count, setCount] = useState(0);

  const [show, setShow] = useState(false);

  function submitForm() {
     if(name==="" && password===""){
      setError("Enter Name and Password");
      setMessage("");

    }
    else if (name === "") {
      setError("Enter Name");
      setMessage("");
    } else if (password === "") {
      setError("Enter Password");
      setMessage("");
    } 
   
      else {
      setError("");
      setMessage("Welcome :" + name + "  Password is correct: " + password);
    }
  }

  function addItem() {
    if (newItem !== "") {
      setItems([...items, newItem]);
      setNewItem("");
    }
  }

  function removeItem(index) {
    const updatedItems = items.filter(
      (item, i) => i !== index
    );

    setItems(updatedItems);
  }

  return (
    <div>
      <h1>React Examples</h1>

      <h2>Login Form</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={submitForm}>
        Submit
      </button>

      <p style={{ color: "red" }}>
        {error}
      </p>

      <p style={{ color: "green" }}>
        {message}
      </p>

      <hr />

      <h2>Array Example</h2>

      <input
        type="text"
        placeholder="Add Item"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />

      <button onClick={addItem}>
        Add
      </button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}

            <button
              onClick={() => removeItem(index)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <hr />
      <hr />

      <h2>Conditional Rendering</h2>

      <button
        onClick={() => setShow(!show)}
      >
        Show / Hide
      </button>

      {show ? (
        <h3>Welcome back </h3>
      ) : (
        <h3>Goodbye!</h3>
      )}
    </div>
  );
}

export default App;