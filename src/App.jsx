import { useState } from "react"

function App() {

  const [count, setCount] = useState(0)

  return (
    <div style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh"}}  >
      <h1>{count}</h1>
      <button style={{margin: "10px", padding: "10px", fontSize: "20px", cursor: "pointer"}} onClick={() => setCount(count + 1)}>Increment</button>
    <button style={{margin: "10px", padding: "10px", fontSize: "20px", cursor: "pointer"}} onClick={() => setCount(count - 1)}>Decrement</button>
    <button style={{margin: "10px", padding: "10px", fontSize: "20px", cursor: "pointer"}} onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

export default App
