import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import Home from './components/Home';
import Top_nav from './components/top_nav'
import Add_emp from './components/add_emp';
import Emp_data  from './components/emp_data';

function App() {


  return (
    <div>
      <Top_nav></Top_nav>
      <Home></Home>

      <Add_emp></Add_emp>
      <Emp_data></Emp_data>
    </div>
  );
}

export default App
