"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const handleLogIn =async(e:React.FormEvent)=>{
    
    e.preventDefault();
    setLoading(true);
    setError("");
    const {data,error}= await supabase.auth.signInWithPassword({
        email,
        password
    });
    if(error){
        setError(error.message);
    }else{
        router.push("/task");
    }
  }
 

  return (
    <div className="w-full flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md flex flex-col gap-8 bg-white shadow-sm rounded-xl p-6">
        <h2 className="text-xl text-gray-800 text-center font-semibold">Sign In To Task List Page</h2>

        <form className="flex flex-col gap-4 w-full " onSubmit={handleLogIn} >
          <input
            className="w-full outline-none border-b text-sm px-1 py-3 border-gray-800"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="w-full outline-none border-b text-sm px-1 py-3 border-gray-800"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-gray-800 text-white w-full py-3 rounded-lg cursor-pointer disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
