import React from 'react'
import { Link } from 'react-router-dom'


function Adminlogin() {
    return (
        <>

            <div className="auth-container">
                <div className="auth-box">
                    <h2 className="auth-title">Admin Login </h2>





                    <input type="text" placeholder="Enter your email" className="auth-input" />
                    <input type="password" placeholder="Enter your password" className="auth-input" />

         <Link to={"/AdminDashboard"}><button className="auth-btn">Login </button></Link>

                </div>
            </div>

        </>
    )
}

export default Adminlogin