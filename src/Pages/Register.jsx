import React from 'react'
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router-dom';

function Register() {
  return (
    <>
    <div className="container-fluid d-flex justify-content-center align-items-center" style={{height:"100vh", backgroundColor:'lightblue'}}>
        <div className="container  border shadow rounded " style={{width:"500px", backgroundColor:"white"}}>
            
            <h1 className='p-3 text-center'>Register</h1>

            <Form>

            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Username</Form.Label>
        <Form.Control type="text" placeholder="Enter username" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" placeholder="Enter email" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Enter password" />
      </Form.Group>

     <div className='d-flex mt-4 mb-4 '>
        <p>Click here to <Link to={'/login'}>Login</Link></p>
        <Link  className="btn btn-warning " style={{marginLeft:"250px"}}>Register</Link>

     </div>
      
      
    </Form>


        </div>

    </div>
      
    </>
  )
}

export default Register
