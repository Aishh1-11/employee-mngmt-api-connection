import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

import React from "react";

function Top_navbar() {
  return (
    <div>
      <Navbar bg="success" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Employee Portal</Navbar.Brand>
          <Nav className="text-white ">
            <Nav.Link href="#home" >Home</Nav.Link>
            <Nav.Link href="#add_emp">Add Employee</Nav.Link>
            <Nav.Link href="#emp">Employees</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </div>
  );
}

export default Top_navbar;
