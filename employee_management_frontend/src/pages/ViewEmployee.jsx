import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../services/axiosInstance';
import { Col, Container, Row } from 'react-bootstrap';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { toast } from 'react-toastify';

const ViewEmployee = () => {
    const[employee , setEmployee] = useState([]);
    // console.log(employee)

    const navigate = useNavigate();

    // const fetchEmp = async()=>{
    //     const baseURL = "http://localhost:8181/getAllEmps";
    //     const res = await axiosInstance.get(baseURL);
    //     setEmployee(res.data);
    // }

    const fetchEmp = async () => {
    try {
        const res = await axiosInstance.get(
            "http://localhost:8181/getAllEmps"
        );

        setEmployee(res.data);
    }
    catch (error) {
        console.log("Error fetching employees:", error);
        toast.error("Unable to fetch employees");
    }
};

    useEffect(()=>{
        fetchEmp();
    },[]);

    // to update
    let handleUpdate = id =>{
        navigate(`/updateEmp/${id}`);
    }

    // to delete
    const deleteEmployee = async (id)=>{
        try{
            await axiosInstance.delete(`http://localhost:8181/deleteEmp/${id}`);
            toast.success("Employee deleted");
            fetchEmp();
        }
        catch(error)
        {
            toast.error("Employee not deleted");
        }
    }

    // console.log(employee);
  return (
    <Container>

        <Col>
        <Row> 
            <Link to='addEmp' className='btn btn-success mt-2 w-25'>Add Employee</Link>
        </Row>
        </Col>
        <Col>
         <Row>
            <h1>List of Employees</h1>
         </Row>
        </Col>
        <Col>
        <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Department</th>
          <th>Salary</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
       {
        employee.map((emp,i)=>{
            return(
                <tr key={i}>
                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.department}</td>
                    <td>{emp.salary}</td>
                    <td>
                         <Button onClick={()=>handleUpdate(emp.id)} variant="primary">Update Employee</Button>
                         <Button onClick={()=>deleteEmployee(emp.id)} variant="danger">Delete Employee</Button>
                    </td>
                </tr>
            )
        })
       }
      </tbody>
    </Table>
        </Col>
    </Container>
  )
}

export default ViewEmployee