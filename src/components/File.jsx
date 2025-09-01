import React, { useState } from 'react'

function Filehandling() {
    const[username,setusername]=useState('')
    const[email,setemail]=useState('')
    const[password,setpassword]=useState('')
    const [loginlist,setloginlist]=useState('')
    
    
    const handlesubmit=(e)=>{
        e.preventDefault()

        const logindata={email,password,username}  
       
        setloginlist ((prevlist)=>[...prevlist,logindata])     

        setemail('')  
        setusername('')
        setpassword('')
        }
       
    
    
  return (
    <div>
        <h1>FORM</h1>
        <form onSubmit={handlesubmit}>
        

        <input type="text" onChange={(e)=>setusername(e.target.value )} placeholder='username' value={username}/>
        <br />
        <input type="email" onChange={(e)=>setemail(e.target.value )} placeholder='email' value={email}/>
        <br />
        <input type="password" onChange={(e)=>setpassword(e.target.value )} placeholder='password' value={password}/>

        <button type='submit'>Submit</button>
        
            </form>
            
  
    </div>
  )
}

export default Filehandling