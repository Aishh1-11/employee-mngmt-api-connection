import React from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

function add_emp() {
  return (
    <div id="add_emp" className="container-fluid bg-success p-5">
      <h1
        style={{
          textShadow: "2px 2px 2px black",
        }}
      >
        Add Employee
      </h1>
      <Form
        className="col-lg-6 mx-auto p-5 "
        style={{
          backgroundColor: " rgba(0,0,0,0.3)",

          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter email" />
        </Form.Group>

        <Form.Group className="mb-3" controlId="name">
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" placeholder="Name" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="age">
          <Form.Label>Age</Form.Label>
          <Form.Control type="Integer" placeholder="Age" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="mob">
          <Form.Label>Mobile</Form.Label>
          <Form.Control type="integer" placeholder="Mobile" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="Company">
          <Form.Label>Company</Form.Label>
          <Form.Control type="text" placeholder="Company" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="fsalary">
          <Form.Label>Salary</Form.Label>
          <Form.Control type="Integer" placeholder="Salary" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="loc">
          <Form.Label>Location</Form.Label>
          <Form.Control type="text" placeholder="Location" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="desig">
          <Form.Label>Designation</Form.Label>
          <Form.Control type="text" placeholder="Designation" />
        </Form.Group>

        <Button variant="dark" type="submit">
          Submit
        </Button>
      </Form>
    </div>
  );
}

export default add_emp;
