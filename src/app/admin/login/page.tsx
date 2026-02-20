'use client';
import { useState } from 'react';
import { Button, Input, Card } from '@/components/ui';
import { useRouter } from 'next/navigation';

export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const router=useRouter();
  const submit=async()=>{const r=await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})}); if(r.ok) router.push('/admin/dashboard'); else alert('Login failed');};
  return <Card className='max-w-md mx-auto mt-16 space-y-3'><h1 className='text-xl font-bold'>Admin Login</h1><Input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} /><Input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><Button onClick={submit}>Login</Button></Card>
}
