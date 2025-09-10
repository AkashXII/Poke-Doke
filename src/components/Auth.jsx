import {useState} from "react"
import { supabase } from "../supabaseClient";

const Auth = () => {
    const[email,setEmail]=useState('')
    const[password,setPassword]=useState('')

    const handleSignUp= async () => {
        const {data,error}=await supabase.auth.signUP({email,password})
        if (error) console.error(error)
        else console.log("signed up:",data)
    }
    const handleSignIn=async()=>{
        const {data,error}=await supabase.auth.signInWithPassword({email,password})
        if (error) console.error(error)
        else console.log("signed in:",data)
    }
    return(
        <div>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleSignUp}>Sign Up</button>
      <button onClick={handleSignIn}>Sign In</button>
        </div>
    )
}
export default Auth;