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
    {id:'starter', name:'Starter', price:'$999', desc:'10,000 minutes • 5 seats • 1080p/4K'},
    {id:'pro', name:'Pro', price:'$1,999', desc:'30,000 minutes • 15 seats • Voice cloning', pop:true},
    {id:'enterprise', name:'Enterprise', price:'$2,999', desc:'75,000 minutes • Unlimited seats • SSO/SAML'},
  ];
  return (
    <div style={{background:'#0a0a0f',color:'white',minHeight:'100vh',padding:'2rem',fontFamily:'system-ui'}}>
      <header style={{maxWidth:1200,margin:'0 auto 4rem',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h1 style={{background:'linear-gradient(90deg,#8b5cf6,#06b6d4)',WebkitBackgroundClip:'text',color:'transparent',fontSize:'1.5rem',fontWeight:700}}>NeonForge AI Video</h1>
        <div style={{color:'#9ca3af'}}>+1 (814) 665-2125</div>
      </header>
      <main style={{maxWidth:1200,margin:'0 auto',textAlign:'center'}}>
        <h2 style={{fontSize:'3rem',fontWeight:800,marginBottom:'1rem'}}>Enterprise AI Video at Scale</h2>
        <p style={{color:'#9ca3af',fontSize:'1.125rem',marginBottom:'3rem'}}>Stripe-powered billing for istulsa.info • SOC2 ready</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:'2rem',marginTop:'3rem'}}>
          {tiers.map(t=>(
            <div key={t.id} style={{background:'rgba(255,255,255,0.05)',border:t.pop?'2px solid #8b5cf6':'1px solid rgba(255,255,255,0.1)',borderRadius:16,padding:32,backdropFilter:'blur(10px)',position:'relative'}}>
              {t.pop&&<div style={{position:'absolute',top:-12,left:'50%',transform:'translateX(-50%)',background:'#8b5cf6',padding:'4px 12px',borderRadius:20,fontSize:12,fontWeight:600}}>MOST POPULAR</div>}
              <h3 style={{fontSize:'1.5rem',margin:'0.5rem 0'}}>{t.name}</h3>
              <div style={{fontSize:'2.5rem',fontWeight:700,margin:'1rem 0'}}>{t.price}<span style={{fontSize:'1rem',color:'#9ca3af',fontWeight:400}}>/mo</span></div>
              <p style={{color:'#d1d5db',marginBottom:'2rem',minHeight:40}}>{t.desc}</p>
              <button onClick={()=>checkout(t.id)} disabled={loading===t.id} style={{width:'100%',padding:'0.875rem',background:t.pop?'linear-gradient(90deg,#8b5cf6,#06b6d4)':'transparent',border:'1px solid #8b5cf6',borderRadius:8,color:'white',cursor:'pointer',fontWeight:600,fontSize:'1rem',transition:'opacity 0.2s',opacity:loading===t.id?0.7:1}}>
                {loading===t.id?'Processing...':'Buy Now'}
              </button>
            </div>
          ))}
        </div>
        <div style={{marginTop:'4rem',padding:'2rem',background:'rgba(139,92,246,0.1)',borderRadius:12,border:'1px solid rgba(139,92,246,0.3)'}}>
          <h4 style={{marginBottom:'0.5rem'}}>Need custom volume?</h4>
          <p style={{color:'#9ca3af'}}>Contact enterprise sales: +1 (814) 665-2125</p>
        </div>
        <footer style={{marginTop:80,color:'#6b7280',fontSize:14,lineHeight:1.6}}>
          <p><strong>NeonForge AI Video</strong></p>
          <p>4227 CLOUGH LANE, CINCINNATI, OH 45245 US</p>
          <p>Support: +1 (814) 665-2125 • https://istulsa.info</p>
        </footer>
      </main>
    </div>
  )
}
