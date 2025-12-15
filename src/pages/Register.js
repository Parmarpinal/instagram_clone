import React from 'react'
import { Link } from 'react-router-dom'

const Register = () => {
  return (
    <>
        <div className="w-25 mx-auto d-block mb-3 mt-5">
            <img src='/images/text.png' alt='logo' className="w-100"/>
        </div>
        <div className="w-50 p-5 mx-auto d-block border-purple">
            <form className="w-100">
                <div className="mb-3">
                  <label for="username" className="form-label fs-5">User Name : </label>
                  <input type="text" className="form-control" id="username" placeholder="Enter user name" />
                </div>
                <div className="mb-3">
                  <label for="email" className="form-label fs-5">Email : </label>
                  <input type="email" className="form-control" id="email" placeholder="Enter email" />
                </div>
                <div class="mb-3">
                  <label for="password" className="form-label fs-5">Password :</label>
                  <input type="password" className="form-control" id="password" placeholder="Enter password" />
                </div>
                <p><Link to='/login' className="cursor-pointer link">Already have an account? Log In.</Link></p>
                <button className="btn-purple mt-4">Sign Up</button>
            </form>
        </div>
    </>
  )
}

export default Register