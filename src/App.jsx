

import { useState } from 'react'
import './App.css'
import Add from './components/Add'
import Form from './components/Form'
import Update from './components/Update'

function App() {
  
  let[action, setaction] =useState(true)

  return (
    <>
      <h1>Welcome to props-App</h1>

     <Add addClick={(e) =>setaction(e)}/>
     <Update UpdateClick={(e) =>setaction(e)}/>
     <Form perform={action}/> 

    </>
  )
}

export default App
