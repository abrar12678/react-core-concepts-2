import { Suspense } from 'react'
import './App.css'
import Counter from './counter'
import Users from './Users'

function App() {

  const promiseUsers = fetch('https://jsonplaceholder.typicode.com/users')
  .then(res => res.json());

  function handleClick() {
    alert('I am clicked.')
  }

  const handleClick3 = () => {
    alert('clicked 3')
  }

  const add5 = (num) => {
    const result = num + 5;
    alert (result);
  }

  return (
    <div>
      <div>
        <h3>Vite + React</h3>
      </div>

      <Counter></Counter>

      <Suspense fallback = {<h2>Datas Are Coming.....</h2>}>
        <Users promiseUsers = {promiseUsers}></Users>
      </Suspense>


      <button onClick={handleClick} style={{width: "100px", height: "50px", borderRadius: "rounded-lg", backgroundColor: "black", color: "white", alignItems: "center", justifyContent: "center", marginLeft: "auto", marginRight: "auto"}}>Click Me</button>

      <button onClick={function handleClick2 () {alert('clicked 2')}} style={{width: "100px", height: "50px", borderRadius: "rounded-lg", backgroundColor: "black", color: "white", alignItems: "center", justifyContent: "center", marginLeft: "auto", marginRight: "auto"}}>Click Me 2</button>

      <button onClick={handleClick3} style={{width: "100px", height: "50px", borderRadius: "rounded-lg", backgroundColor: "black", color: "white", alignItems: "center", justifyContent: "center", marginLeft: "auto", marginRight: "auto"}}>Click Me 3</button>

      <button onClick={() => {alert('clicked 4')}} style={{width: "100px", height: "50px", borderRadius: "rounded-lg", backgroundColor: "black", color: "white", alignItems: "center", justifyContent: "center", marginLeft: "auto", marginRight: "auto"}}>Click Me 4</button>

      <button onClick={() => add5(100)} style={{width: "100px", height: "50px", borderRadius: "rounded-lg", backgroundColor: "black", color: "white", alignItems: "center", justifyContent: "center", marginLeft: "auto", marginRight: "auto"}}>Click Me 5</button>
    </div>
      
      

  )
}

export default App
