import { Suspense, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Users from './Users'

function App() {
  const userPromise = fetch('http://localhost:3000/users').then(res=> res.json())

  return (
    <>
      
      <h1>Users Management</h1>
 <Suspense>    <Users userPromise={userPromise}></Users></Suspense>
    </>
  )
}

export default App
