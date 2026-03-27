import React from 'react'
import Update from './Update'

const Form = ({perform}) => {
  return (
    <div>
      <h1>{perform ?"Add Employee":"Update Employee"}</h1>
  <center>
    
    <form>
     
   name:  <input type="text" />
    role: <input type="text"/>
    salary: <input type="text"/>
   
   <button> Add Employee</button>


    </form>
    
    
    
    </center>    



    </div>
  )
}

export default Form
