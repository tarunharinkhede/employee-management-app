import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import axiosInstance from '../services/axiosInstance';

const Registration = () => {
  const[formData , setFormData] = useState({
    firstName:"",
    lastName:"",
    username:"",
    password:"",
    confirmPassword:""
  });
const navigate = useNavigate();

  let handleSubmit = async e=>{
    e.preventDefault();
    console.log(formData);
    if(formData.password !== formData.confirmPassword)
    {
      alert("Password not matched");
      return;
    }

    try {
      const res = await axiosInstance.post("http://localhost:8181/register" , formData);

      if(res.status == 201)
      {
        navigate("/");
      }
      else{
        alert("Registration failed");
      }
    } catch (error) {
      console.log(error);
    }
  }

  let handleInputchange = e=>{
setFormData({...formData , [e.target.name] : e.target.value});
  }

  
  return (
     <Container className='mt-5 d-flex flex-column align-items-center justify-content-center'>
        <h1>Register</h1>
        <Form className='w-50' onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>First Name : </Form.Label>
        <Form.Control type="text" placeholder="Enter first name"
        name='firstName'
        value={formData.firstName}
        onChange={handleInputchange}
        />
      </Form.Group>

       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Last Name : </Form.Label>
        <Form.Control type="text" placeholder="Enter last name" 
        name='lastName'
        value={formData.lastName}
        onChange={handleInputchange}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Username : </Form.Label>
        <Form.Control type="text" placeholder="enter username" 
        name='username'
        value={formData.username}
        onChange={handleInputchange}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password : </Form.Label>
        <Form.Control type="password" placeholder="enter password" 
        name='password'
        value={formData.password}
        onChange={handleInputchange}
        />
      </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Confirm Password : </Form.Label>
        <Form.Control type="password" placeholder="enter password" 
        name='confirmPassword'
        value={formData.confirmPassword}
        onChange={handleInputchange}
        />
      </Form.Group>
      <Button variant="primary" type="submit">
        Register
      </Button>
    </Form>
        </Container>
  )
}

export default Registration