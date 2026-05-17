import { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"

function Login(props)
{
     const navigate= useNavigate()
     const [eusername,setusername]= useState()
     const [epassword,setpassword]= useState()
     const [rusers,setrusers]= useState(true)

    const users= props.users
    const setusers=props.setusers

     const handleUInput=(event)=>
     {
         setusername(event.target.value)
     }

     const handlePInput=(event)=>
     {
        setpassword(event.target.value)
     }
     const checkuser=()=>
     {
        var userfound = false

       users.forEach(function(item) 
    {
        if(item.username=== eusername && item.password=== epassword)
        {
            console.log("Login successful")
            userfound= true
            navigate("/landing",{state:{user:eusername}})
        }
    })
        if(userfound===false)
        {
            console.log("Login Failed")
            setrusers(false)
        }
     }

    return(
        
         <div className="bg-black p-10">
          <div className="bg-gray-100 p-10 rounded-md">
            <h1 className="text-3xl font-medium">Hey Hi</h1>
            {rusers? <p>I help you manage your activities after you login :)</p>
            : <p className="text-red-600">Please Signup before you Login!!</p> }
            

            <div className="flex flex-col gap-2 my-2">

               <input onChange={handleUInput} placeholder="username" type="text" className="w-55 border-black p-1 bg-white border rounded-md" />
                   <input onChange={handlePInput} placeholder="password" type="password" className="w-55 border-black p-1 bg-white border rounded-md" />


                       <button onClick={checkuser} className="bg-blue-500 w-24 p-1 rounded-md text-white hover:bg-rose-500">Login</button>

                       <p>Don't have an account? <Link to={"/signup"} className="underline">Signup</Link></p>
            </div>
          </div>
        </div>
    )
}

export default Login;