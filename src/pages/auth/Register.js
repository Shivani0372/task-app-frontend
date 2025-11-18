import { useState } from "react"
import React from 'react'
import "../../../node_modules/bootstrap/dist/css/bootstrap.min.css"
import axios from "axios"


export default function Register() {
    
    const [form , setForm] = useState({
        firstName : "",
        lastName : "",
        email : "",
        password : "",
        confirmPassword : ""
    } )
    const [error,setError] = useState("");
    const [success,setSuccess] = useState("");
    const handleChange = (e) => {
        setForm({...form ,[e.target.name]:e.target.value})
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post("http://localhost:5000/api/users/register", form);
        setError("");
        setSuccess("");
        if(form.password !== form.confirmPassword){
            setError("password did not match.Please try again");
            return
        }
        let users = JSON.parse(localStorage.getItem("users")) || [];
        users.push(form);
        localStorage.setItem("users",JSON.stringify(users));
        localStorage.setItem("user",JSON.stringify(form));
        setSuccess("User registered successfully");
        setForm({
            firstName : "",
            lastName : "",
            email : "",
            password : "",
            confirmPassword : ""
        })
    }
    
    return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4" style={{width:"700px", borderRadius:"20px"}}>
        <h1>Register</h1>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleSubmit}>
            <div className="row">
                <div className="col-mid-6 mb-3">
                    <label className="form-label w-300">Fist Name : </label>
                    <input type="text" name="firstName" placeholder="enter first name" value={form.firstName} onChange={handleChange} required/>
                </div>
                 <div className="col-mid-6 mb-3">
                    <label className="form-label">Last  Name : </label>
                    <input type="text" name="lastName" placeholder="enter last name" value={form.lastName} onChange={handleChange} required/>
                </div>
                <div className="col-mid-6 mb-3">
                    <label className="form-label">Email : </label>
                    <input type="email" name="email" placeholder="enter email" value={form.email} onChange={handleChange} required/>
                </div>
                <div className="col-mid-6 mb-3">
                    <label className="form-label">Password : </label>
                    <input type="password" name="password" placeholder="enter email" value={form.password} onChange={handleChange} required/>
                </div>
                <div className="col-mid-6 mb-3">
                    <label className="form-label">Confirm Password : </label>
                    <input type="password" name="confirmPassword" placeholder="enter password again" value={form.confirmPassword} onChange={handleChange} required/>
                </div>
                <div>
                    <button type="submit">Register</button>
                </div>
            </div>
        </form>
        <p className="text-center mt-3">
          Already have an account?{" "}
          <a href="/login" className="text-primary fw-bold">
            Login
          </a>
        </p>
      </div>
      
    </div>
  )
}
