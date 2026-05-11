'use client';
import { useState } from 'react';
export default function Home() {
  const [loading, setLoading] = useState<string|null>(null);
  const checkout = async (tier: string) => {
    setLoading(tier);
    const res = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ tier })
    });
    const { url } = await res.json();
    window.location.href = url;
  };
  const tiers = [
    {id:'starter', name:'Starter', price:'$499', desc:'5,000 minutes • 3 seats'},
    {id:'pro', name:'Pro', price:'$3,999', desc:'50,000 minutes • 25 seats', pop:true},
    {id:'enterprise', name:'Enterprise', price:'$9,999', desc:'Unlimited • On-prem'},
  ];
  return (
    <div style={{background:'#0a0a0f',color:'white',minHeight:'100vh',padding:'2rem',fontFamily:'system-ui'}}>
      <header style={{maxWidth:1200,margin:'0 auto 4rem',display:'flex',justifyContent:'space-between'}}>
        <h1 style={{background:'linear-gradient(90deg,#8b5cf6,#06b6d4)',WebkitBackgroundClip:'text',color:'transparent'}}>NeonForge AI Video</h1>
        <div>+1 (814) 665-2125</div>
      </header>
      <main style={{maxWidth:1200,margin:'0 auto',textAlign:'center'}}>
        <h2 style={{fontSize:'3rem'}}>Enterprise AI Video at Scale</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:'2rem',marginTop:'3rem'}}>
          {tiers.map(t=>(
            <div key={t.id} style={{background:'rgba(255,255,255,0.05)',border:t.pop?'2px solid #8b5cf6':'1px solid #333',borderRadius:16,padding:32}}>
              {t.pop&&<div style={{color:'#8b5cf6',fontSize:12}}>MOST POPULAR</div>}
              <h3>{t.name}</h3>
              <div style={{fontSize:40,fontWeight:'bold'}}>{t.price}<span style={{fontSize:16,color:'#999'}}>/mo</span></div>
              <p style={{color:'#aaa'}}>{t.desc}</p>
              <button onClick={()=>checkout(t.id)} disabled={loading===t.id} style={{width:'100%',padding:12,marginTop:16,background:t.pop?'linear-gradient(90deg,#8b5cf6,#06b6d4)':'transparent',border:'1px solid #8b5cf6',borderRadius:8,color:'white',cursor:'pointer'}}>
                {loading===t.id?'Loading...': t.id==='enterprise'?'Contact Sales':'Buy Now'}
              </button>
            </div>
          ))}
        </div>
        <footer style={{marginTop:80,color:'#666',fontSize:14}}>
          NeonForge AI Video • 4227 CLOUGH LANE, CINCINNATI, OH 45245 US • https://istulsa.info
        </footer>
      </main>
    </div>
  )
}
