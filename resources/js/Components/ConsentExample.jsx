import { useState } from 'react';
export default function ConsentExample() {
 const [error,setError]=useState('');
 async function choose(allow) {
  try { const r=await fetch('/analytics/consent',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]')?.content||''},body:JSON.stringify({allow})}); if(!r.ok) throw Error(); location.reload(); } catch {setError('Unable to save preference. Try again.');}
 }
 return <div className="flex flex-wrap items-center gap-3 text-sm"><span>Optional website analytics</span><button type="button" onClick={()=>choose(true)}>Allow analytics</button><button type="button" onClick={()=>choose(false)}>Decline analytics</button>{error && <p role="alert">{error}</p>}</div>;
}
