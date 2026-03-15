import { Suspense } from 'react';
import './App.css'
import Countries from "./components/Countries/Countries";


const countriesPromiss = fetch('https://openapi.programming-hero.com/api/all')
    .then(res => res.json())

function App() {

  return (
    <>
     <Suspense fallback={<h2>Countries loading...</h2>}>
      <Countries countriesPromiss={countriesPromiss}></Countries>
     </Suspense>
    </>
  )
}

export default App
