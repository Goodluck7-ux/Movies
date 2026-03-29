"use client"
import React, { useState } from 'react'

export default function page() {
    const [formData, setFormData] = useState({
        username:"",
        email:"",
    })

    const [errors, setErrors] = useState('')

    const handleOnchange=(e)=>{
        const {name, value}=e.target
        setFormData({...formData, [name]:value})
    }

    //VALIDATE
    const validate=()=>{
        let newErrors={}
        
        if(!formData.username){
            newErrors.username='Please fill in username'
        }
        if(!formData.email){
            newErrors.email='Please fill in email'
        }
        return newErrors
    }

    const handleSubmit=(e)=>{
        e.preventDefault()
        const validationErrors=validate()
        if(Object.keys(validationErrors).length==0){
            //Object.values(validationErrors).length==0
            //No error, submit form..
            setErrors('')
        }
        else{
            setErrors(validationErrors)
            console.log(errors)
        }
    }
  return (
    <div>
        <form action="" className='flex flex-col w-300' onSubmit={handleSubmit}>
            <label htmlFor="">Username</label>
            <input type="text" className='border border-gray-400'
             name='username' onChange={handleOnchange} />

             {errors.username && (<p className='text-red-500 font-mono
              font-semibold'>{errors.username}</p>)}

              <label htmlFor="E">Email</label>
              <input type="email" className='border border-gray-400' name='email'
              onChange={handleOnchange} />

              {errors.email && (<p className='text-red-500 font-mono font-semibold'>{errors.email}</p>)}

              <button type='submit' style={{backgroundColor:"green", marginTop:"10px"}}>Submit</button>

        </form>
       
    </div>
  )
}