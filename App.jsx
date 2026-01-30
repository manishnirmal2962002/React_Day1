
// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

import React,{ useState } from "react"  //first time react default hoti hai(using hooks userstate )

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


//--------------------------(React.fragement)---------------------------------------------------------------------

// function set(){
//   return (
//   <React.Fragment>
//     <h1>hello Manish this side </h1>
//     <input type="text" placeholder="Enter your name"/>

//   </React.Fragment>
//   ) 
// }

// export default set


//--------------------------------Sentatic sugar form-------------------------------------------------------------

// function Set(){
//   return (
//   <>
//     <h1>hello Manish this side </h1>
//     <input type="text" placeholder="Enter your name"/>
//  </>
//   ) 
// }

// export default Set


// //-----------------------using javascript in react----------------------------------------------------------------
// function set(){
//   let FirstName = "Manish"
//   return (
//   <>
//     <h1>{FirstName}</h1>
//     <input type="text" placeholder="Enter your name"/>
//     <button>click me!</button>
//  </>
//   ) 
// }

// export default set

//---------------------------------------------------------------------------------------------------------------------------------
function Counter(){
  let [counter, setCounter] = useState(50)
  
 function increment(){
  setCounter(counter+1)
 }
  return (
  <>
  <h1>{counter}</h1>
    <button onClick={increment}>click me!</button>
 </>
  ) 
}

export default Counter













