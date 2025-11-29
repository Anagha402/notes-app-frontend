import React from 'react'
import Card from 'react-bootstrap/Card';

function MyNotes() {
  return (
    <>
     <Card style={{ width: '18rem' }} className='mx-4'>
      <Card.Body>
        <Card.Title> Title</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">Category</Card.Subtitle>
        <Card.Subtitle className="mb-2 text-muted">Created at :</Card.Subtitle>
        <Card.Subtitle className="mb-2 text-muted">Modified at :</Card.Subtitle>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <div className="icons d-flex ">
        <i class="fa-solid fa-pen-to-square"></i>
        <i class="fa-solid fa-trash mx-2"></i>
        </div>
        
      </Card.Body>
    </Card>

      
    </>
  )
}

export default MyNotes
