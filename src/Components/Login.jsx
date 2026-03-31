import React, { useEffect, useState } from 'react'
import {useForm} from 'react-hook-form' 
import * as yup from 'yup'
import {yupResolver} from '@hookform/resolvers/yup'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useNavigate } from 'react-router-dom';

let schema = yup.object().shape({
    name : yup
    .string()
    .required("Name is required")
    .matches(/^[a-zA-Z]+$/ , "Name must be allowed only chararcters") , 

    email : yup 
    .string()
    .required("Email id is required") 
    .matches(/^[a-z0-9]+@[a-z]{3,5}\.[a-z]{2,4}$/),

    password : yup
    .string()
    .required("Password is required")
    .matches(/^[a-zA-Z0-9]{6,12}$/ , "Password must between 6 to 12") ,

    cPassword : yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("password") , null] , "Password miss match")
})

let loginSchema = yup.object().shape({
    email : yup 
    .string()
    .required("Email id is required") ,

    password : yup
    .string()
    .required("Password is required")
    .matches(/^[a-zA-Z0-9]{6,12}$/ , "Password must between 6 to 12") ,
})

const Login = () => {

    let navigate = useNavigate()
    
    let [role , setRole] = useState(false)
    
    // let [storeData , setStoreData] = useState(()=>{
    //     let storeValue = localStorage.getItem("signUp") 
    //     return storeValue ? JSON.parse(storeValue) : null
    // })

    let [storeData , setStoreData] = useState()
    
    let customRole = role ? loginSchema : schema
    

    let {register , handleSubmit , formState : {errors } , reset} = useForm({resolver : yupResolver(customRole) })

    let formData = (loginData) =>{
        console.log(loginData); 
        console.log(storeData.name , storeData.email);

        if(storeData.email === loginData.email){
            if(storeData.password === loginData.password){
                alert("Login Successfull")
                navigate("/home")
            }
            else{
                alert("password is invalid")
            }
        }
        else{
            alert("Email not found, please signup")
            setRole(!role)
        }
        reset()
    }

    let signUpData = (signData) =>{
        let newValue = signData
        setStoreData(newValue)
        localStorage.setItem("signUp" , JSON.stringify(newValue))
        setRole(!role) 
        alert("Sign-Up Sucessfull")
        reset()
        console.log(newValue);
    }

    useEffect(()=>{
        let data = JSON.parse(localStorage.getItem("signup"))
        setStoreData(data)
    },[])

    
  return (
    <div>
        {
            role ? (
            <form action=""  className='loginPage' onSubmit={handleSubmit(formData)}>
            <h4>Login Page</h4>
            <TextField id="outlined-basic" label="Email Id" variant="outlined" type="email" {...register("email")} />
            <h6>{errors.email?.message}</h6>
            
            <TextField id="outlined-basic" label="Password" variant="outlined" type="password" {...register("password")} />
            <h6>{errors.password?.message}</h6>
            
            <Button type="submit" variant="contained">Login</Button>

            </form> 
            ) : (
        <form className='signPage' onSubmit={handleSubmit(signUpData)}>
            <h4>SignUp Page</h4>
            <TextField id="outlined-basic" label="Name" variant="outlined" type="text"  {...register("name")} />
            <h6>{errors.name?.message}</h6>
                
            <TextField id="outlined-basic" label="Email Id" variant="outlined" {...register("email")} type="email" />
            <h6>{errors.email?.message}</h6>
                
            <TextField id="outlined-basic" label="Password" variant="outlined" type="password" {...register("password")} />
            <h6>{errors.password?.message}</h6>
                
            <TextField id="outlined-basic" label="Confirm Password" variant="outlined" type="password" {...register("cPassword")} />
            <h6>{errors.cPassword?.message}</h6>
                
            <Button type="submit" variant="contained">Sign up</Button>

            <Button variant="text" onClick={()=>setRole(!role)}>If you have a account please login</Button>
        </form>
            )
        }
    </div>
  )
}

export default Login