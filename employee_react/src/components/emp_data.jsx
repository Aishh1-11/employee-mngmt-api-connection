import { useEffect } from 'react';
import React from 'react'
import { get_all_employeesApi } from '../services/API';
import Table from "react-bootstrap/Table";

function emp_data() {


    async function display_employees(){

        let result = await get_all_employeesApi()
        console.log(result.data)
    }

    useEffect( ()=>{
        display_employees()
    })





  return (
    <div id='emp' className="container-fluid bg-success p-5">
      <h1
        className="mb-5"
        style={{
          textShadow: "2px 2px 2px black",
        }}
      >
        Employees
      </h1>

      <div
        className="conatiner p-5"
        style={{
          backgroundColor: "rgba(0,0,0,0.3)",
        }}
      >
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Company</th>
              <th>Salary</th>
              <th>Location</th>
              <th>Designation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Mark</td>
              <td>Otto</td>
              <td>@mdo</td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </Table>
      </div>
    </div>
  );
}

export default emp_data
