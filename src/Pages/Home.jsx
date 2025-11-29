import React from 'react'
import notes from "../assets/images/notes-image.png"
import { Link } from 'react-router-dom'
import Footer from '../Components/Footer'

function Home() {
  return (
    <>
    {/* intro */}
    <div className="container-fluid d-flex justify-content-center  bg-primary text-light" style={{height:"100vh"}}>

  <div className="title " style={{marginTop:"170px"}} >
  <h1 className='mt-5' >Notes App</h1>
  <Link to={"/login"}><button className='btn btn-warning mt-2'>Get Started</button></Link>
  
  

  </div>
       
        <img src={notes} alt="" height={"500px"} style={{marginLeft:"200px"}} className='mt-5 border rounded' />

    </div>

    {/* about */}
    <div className="container">
        <h1 className='text-center mt-4 mb-4'>About</h1>
        <p>Welcome to NotesApp, your simple and efficient solution for capturing ideas, to-do lists, and important information. Whether you’re jotting down quick thoughts or organizing detailed notes, NotesApp makes it easy to stay productive.

        </p>

        <h2>Features</h2>
        <ul>
            <li>Create, edit, and delete notes effortlessly</li>
            <li>Organize notes with categories or tags</li>
            <li>Sync across devices for seamless access</li>
            <li>Secure your notes with password protection</li>
        </ul>

        <h2 className='mt-4'>Stay organized and never lose an idea again with NotesApp!</h2>

    </div>
    {/* footer */}
    <Footer/>

    </>
  )
}

export default Home
