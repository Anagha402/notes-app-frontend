import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import notes from "../assets/images/notes-image.png"

function Header() {
  return (
    <>
    {/* header */}
    <Navbar className="bg-primary">
        <Container>
          <Navbar.Brand href="#home" className='text-light'>
            <img
              
              src={notes}
              width="40"
              height="40"
              className="  rounded"
            />{' '}
            Notes App
          </Navbar.Brand>
        </Container>
</Navbar>

      
    </>
  )
}

export default Header
