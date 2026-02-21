import { useState } from 'react'
import './App.css'

function App() {
  const [ count, setCount ] = useState(0)
  function onClickHandler() {
    setCount(count+1)
  }

  return (
    <>
      <div>
        <button onClick={()=>onClickHandler()}>+</button>
        <h1>{count}</h1>``
        <button onClick={()=>setCount(count-1)}>-</button><br />
        <button style={{marginTop: '20px',}}  onClick={()=>setCount(0)}>Reset</button>
      </div>

       
    </>
  )
}

export default App
