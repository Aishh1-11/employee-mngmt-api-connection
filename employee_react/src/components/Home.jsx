import React from 'react'
import Emp from "../assets/emp.jpg"

function Home() {
  return (
    <div id='home' style={
        {
            backgroundImage :`linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${Emp})`,
            height : "100vh",
            backgroundSize:"cover",
            backgroundPosition:"center",

        }
    }>
      <div className="col-lg-6 p-5  text-white">
        <h1 style={{
            textShadow:"2px 2px 2px black"
        }}>Employee Management</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis ipsum provident itaque, esse voluptatem quis labore minus. Assumenda dolor laborum, doloremque cumque esse architecto, animi, fugit quo recusandae beatae unde?</p>
      </div>
    </div>
  )
}

export default Home
