import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { Navigate } from "react-router-dom"

function Signup(props)
{
  const navigate= useNavigate()
  const users= props.users
  const setusers= props.setusers

     const [eusername,setusername]= useState()
     const [epassword,setpassword]= useState()

      const handleUInput=(event)=>
     {
         setusername(event.target.value)
     }

     const handlePInput=(event)=>
     {
        setpassword(event.target.value)
     }

     const addUser=()=>
     {
        setusers([...users,{username:eusername,password:epassword}])
        navigate("/")
     }

    return(
        <div className="bg-black p-10">
          <div className="bg-gray-100 p-10 rounded-md">
            <h1 className="text-3xl font-medium">Hey Hi</h1>
            <p>Signup here :)</p>

            <div className="flex flex-col gap-2 my-2">
               <input onChange={handleUInput} placeholder="username" type="text" className="w-55 border-black p-1 bg-white border rounded-md" />
                   <input onChange={handlePInput} placeholder="password" type="password" className="w-55 border-black p-1 bg-white border rounded-md" />
                       <input placeholder="confirm password" type="password" className="w-55 border-black p-1 bg-white border rounded-md" />

                       <button onClick={addUser} className="bg-green-600 w-24 p-1 rounded-md text-white hover:bg-amber-400">Signup</button>

                       <p>Already have an account? <Link to={"/"} className="underline">Login</Link></p>
            </div>
          </div>
        </div>
    )
}

export default Signup;