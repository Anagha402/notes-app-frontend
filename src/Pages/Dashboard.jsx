import React from 'react'
import Header from '../Components/Header'
import AddNotes from '../Components/AddNotes'
import MyNotes from '../Components/MyNotes'


function Dashboard() { 
  return (
    <>
    <Header/>
{/* search */}
    <div className="d-flex justify-content-center align-items-center ">
      <div className="d-flex border w-50 rounded mb-3 mt-3 ">
    
      <input type="text" className='form-control'placeholder='Search by category' />
      <i class="fa-solid fa-magnifying-glass" style={{marginLeft:"-40px", marginTop:"10px"}}></i>
      </div>
    </div>
{/* add button */}
<AddNotes/>

{/* my notes- to display added notes */}
<MyNotes/>


      
    </>
  )
}

export default Dashboard
