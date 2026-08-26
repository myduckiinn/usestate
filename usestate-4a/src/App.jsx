export default function App () {
  
  return (
    <>
    <h1> CONTADOR DE CLICK </h1>
    <h2 >{count}</h2>
    <button onClick={ setCount (count + 1)}>+</button> 
    <button onClick={ setCount (count - 1)}>-</button>
    </>
  )
}