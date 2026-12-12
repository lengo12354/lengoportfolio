import React,{useState,useRef,useEffect} from 'react'
import {MousePointer2,Crop,PenTool,Type,Layers,ArrowUpRight,ArrowRight,ArrowDown,ArrowUp,ChevronLeft,ChevronRight,Copy,Check,Menu,X,Star,Maximize2,Instagram,MessageCircle,Mail} from 'lucide-react'

const names='vicky1c3 WWR21BV2 zmoovey69 WWR39A zmoovey59 fadi4B alex5c WWR25C2 zmoovey45 WWR31C2 fadi6B WWR11B zmoovey59-chris WWR24C fadi8b'.split(' ')
const featured=names.map((_,i)=>i)
const reviews=[
["zmoovey","360K Subs"," The energy in Lengo DZN is insane they capture the exact moment of shock or hype which is crucial for reaction content my click-through rate on new release reactions has doubled it's guaranteed high-octane traffic."],
["Alex Jones","58.3K subs","Lengo is pure fire! The designs are aggressive, bold, and literally stop the scroll. My latest video hit 188k views in 48 hours, thanks solely to the thumbnail design"],
["Wickens Wicked","430K subs","We saw an immediate and measurable impact. Our channel's CTR across the board increased by 4 points after Lengo DZN took over. It's an investment that pays for itself ten times over."]]
const email='lengodzn@gmail.com'
const wrap=(n,len)=>(n+len)%len
const preview=id=>'./preview/'+names[id]+'.webp'
function Navbar(){
 const [open,toggle]=useState(false)
 useEffect(()=>{const close=e=>{if(e.key==='Escape')toggle(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[])
 return <header><div className="bar wrap" onClick={e=>{if(e.target.closest('a'))toggle(false)}}>
 <a href="#home" className="logo"><img src="./lengodznlogo.png" alt="Lengo DZN"/></a>
 <nav id="main-nav" aria-label="Main" className={open?'open':''}>{['About','Work','Feedback','Contact'].map(s=><a key={s} href={'#'+s.toLowerCase()}>{s}</a>)}</nav>
 <a className="pill small" href="#contact">Let's Talk <ArrowUpRight/></a>
 <button aria-controls="main-nav" aria-expanded={open} aria-label="Menu" className="hamb" onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></div></header>
}
function Controls({move}){
 return <><button aria-label="Previous" onClick={()=>move(-1)}><ChevronLeft/></button><button aria-label="Next" onClick={()=>move(1)}><ChevronRight/></button></>
}
function swipe(move){
 let x,y
 return {onTouchStart:e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},onTouchEnd:e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>Math.max(45,Math.abs(e.changedTouches[0].clientY-y)))move(dx<0?1:-1)}}
}
function Hero({show}){
 const [index,set]=useState(0)
 const move=d=>set(i=>wrap(i+d,featured.length))
 return <section id="home" className="hero">
 <h1>Boosting <span className="ctr">CTR<svg viewBox="0 0 74 68" aria-hidden="true"><path d="M7 36Q14 16 16 5M26 42Q43 22 55 15M36 58L68 49"/></svg></span><br/><em>With Art.</em></h1>

 <p>I engineer high-converting thumbnails that aggressively stop the scroll and hijack attention. Trusted by top creators to drive millions of views.</p>

 <div className="actions"><a className="pill primary" href="#work">Explore Work <ArrowDown/></a><a className="pill" href="#contact">Let's Talk <ArrowUpRight/></a></div>
 <div className="fan" {...swipe(move)}>{[-2,-1,0,1,2].map(d=>{
 const id=featured[wrap(index+d,featured.length)]
 return <button key={id} className="shot" style={{'--d':d,'--a':Math.abs(d)}} onClick={()=>show(id)} aria-label={'View Project '+(id+1)}><img src={preview(id)} alt={descriptions[id]}/><Maximize2/></button>})}</div>
 <div className="controls"><Controls move={move}/></div>
 </section>
}
function useSmoothWheel(){
 useEffect(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let frame=0,goal=0,last=0
  function stop(){cancelAnimationFrame(frame);frame=0}
  function advance(now){
   const diff=goal-window.scrollY
   const ratio=1-Math.exp(-Math.min(48,Math.max(8,now-last))/88)
   last=now
   const end=Math.abs(diff)<5 || (diff>0 && scrollY+innerHeight>=document.documentElement.scrollHeight)
   window.scrollTo({top:end?goal:window.scrollY+Math.sign(diff)*Math.max(1,Math.abs(diff)*ratio),behavior:'instant'})
   frame=end?0:requestAnimationFrame(advance)
  }
  function wheel(e){
   if(!e.cancelable||e.defaultPrevented||e.ctrlKey||e.shiftKey||e.metaKey||reduce.matches||document.querySelector('dialog[open]')||e.deltaX||!e.deltaY||(!e.deltaMode&&Math.abs(e.deltaY)<60)){stop();return}
   const dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
   if(!frame||dy*(goal-scrollY)<0)goal=scrollY
   e.preventDefault()
   goal=Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,goal+dy))
   if(!frame){last=performance.now();frame=requestAnimationFrame(advance)}
  }
  const interrupts=['pointerdown','keydown','touchstart','resize','hashchange']
  interrupts.forEach(type=>window.addEventListener(type,stop,{passive:true}))
  window.addEventListener('wheel',wheel,{passive:false})
  return ()=>{stop();window.removeEventListener('wheel',wheel);interrupts.forEach(type=>window.removeEventListener(type,stop))}
 },[])
}

function useMotion(){
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const nodes=document.querySelectorAll('.reveal')
  const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
   if(!isIntersecting)return
   target.classList.add('seen')
   observer.unobserve(target)
   const num=target.querySelector('[data-value]')
   if(num&&!reduced.matches){
    const start=performance.now(),goal=Number(num.dataset.value)
    function tick(t){
     const p=Math.min(1,Math.max(0,(t-start)/1150))
     num.textContent=(goal*(1-(1-p)**4)).toFixed(goal===3.5?1:0)
     if(p<1)requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
   }
  }),{rootMargin:'0px 0px 15px'})
  nodes.forEach(el=>observer.observe(el))
  const links=[...document.querySelectorAll('nav a')]
  const header=document.querySelector('header')
  let anchor=window.scrollY
  const sections=links.map(a=>document.querySelector(a.hash))
  let frame
  function update(){
   const max=document.documentElement.scrollHeight-innerHeight
   const y=Math.max(0,Math.min(max,window.scrollY))
   if(y<=header.offsetHeight || header.querySelector('nav.open')){
    header.classList.remove('away')
    anchor=y
   }else if(Math.abs(y-anchor)>=8){
    header.classList.toggle('away',y>anchor)
    anchor=y
   }
   const at=scrollY>=max-4?links.length-1:sections.reduce((n,s,i)=>s.getBoundingClientRect().top<innerHeight*.4?i:n,-1)
   links.forEach((a,i)=>a.classList.toggle('active',at===i))
  }
  function scroll(){cancelAnimationFrame(frame);frame=requestAnimationFrame(update)}
  update()
  window.addEventListener('scroll',scroll,{passive:true})
  window.addEventListener('resize',scroll)
  return ()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll)}
 },[])
}
function track(e){
 if(e.pointerType!=='mouse')return
 const el=e.currentTarget,b=el.getBoundingClientRect()
 el.style.setProperty('--x',(e.clientX-b.left)/b.width-.5)
 el.style.setProperty('--y',(e.clientY-b.top)/b.height-.5)
}
function reset(e){e.currentTarget.style.removeProperty('--x');e.currentTarget.style.removeProperty('--y')}
const tilt={onPointerMove:track,onPointerLeave:reset}
function About(){
 return <section id="about" className="wrap section">
 <div className="about">
 <div className="studio reveal" {...tilt}>
 <div className="orbit" aria-hidden="true"><i/><i/><i/></div>
 <div className="selection"><img src="./lengodznlogo.png" alt="Lengo DZN"/><i/><i/><i/><i/><MousePointer2 className="cursor" fill="#9755ff"/></div>
 <div className="tools" aria-hidden="true"><MousePointer2/><Crop/><PenTool/><Type/><Layers/></div>
 </div>
 <div className="bio reveal"><h2>More Than Just<br/><em>A Designer</em></h2>

 <p>I'm a creative strategist obsessed with the psychology of the click. In a world where attention is the new currency, I help creators and brands stop the scroll and dominate their niche.</p>

 <p>My approach isn't just about making things look "pretty." It's about visual storytelling, color theory, and data-driven design that converts impressions into loyal viewers.</p>

 <p>Whether you're a YouTuber looking to skyrocket your CTR or a brand needing a complete visual overhaul, I bring the heat, the hype, and the results.</p>



 <a className="link" href="#contact">Let's create something epic <ArrowUpRight/></a></div></div>

 <div className="stats">{[[3.5,'M+','Views Generated'],[300,'+','Thumbnails Created'],[98,'%','Client Satisfaction']].map(([n,end,s])=><div className="reveal" key={s}><strong><span data-value={n}>{n}</span><em>{end}</em></strong>{s}</div>)}</div>
 </section>
}
const descriptions=["Loki Season 2 \u2014 Episodes 1 & 2", "Perfect Size!", "Jhen\u00e9 Makes Me Cry", "Stop Paying for This", "Drake Freezes the Summer!", "From Garter Snakes to MMA", "Porsche Cayman GT4 Build", "It's Over \u2014 WWR Reptiles", "Bruno Helps Save 2026!", "1990s Reptiles - Where Did They Go?", "Reptile Expo Secrets!", "Best vs Worst", "The Chris Hate Gotta Stop!", "They Are Going to Hate Me", "The Art of Frog Breeding!"]
function Work({show}){
 return <section id="work" className="wrap section" aria-labelledby="work-title">
  <h2 id="work-title">Selected <em>Work</em></h2>

  <p>A curated selection of high-performing thumbnails designed to maximize click-through rates.</p>
  <div className="gallery">
   {names.map((name,id)=>
    <button key={name} onClick={()=>show(id)} aria-label={'View Project — '+descriptions[id]}>
     <img src={preview(id)} alt={descriptions[id]} loading="lazy" width="960" height="540"/>
    </button>
   )}
  </div>
 </section>
}
function Feedback({show}){
 const [current,set]=useState(0)
 const move=d=>set(i=>wrap(i+d,reviews.length))
 const [name,role,text]=reviews[current],id=names.indexOf(['zmoovey69','alex5c','WWR39A'][current])
 return <section className="wrap section" id="feedback">
 <div className="workhead reveal"><h2>Client <em>Feedback</em></h2><div className="controls"><Controls move={move}/></div></div>
 <div className="review reveal" {...swipe(move)}>
 <div className="quote" key={name} aria-live="polite"><div>{[1,2,3,4,5].map(i=><Star key={i} fill="currentColor"/>)}</div><blockquote>"{text}"</blockquote><b>{name}</b><small>{role}</small></div>
 <button key={id} className="sample" onClick={()=>show(id)} aria-label={'View Project '+name}><img src={preview(id)} alt={name}/><Maximize2/></button>
 </div>
 <div className="clients">{reviews.map(([n],i)=><button key={n} aria-pressed={current===i} onClick={()=>set(i)}>{n}</button>)}</div>
 </section>
}
function Viewer({id,show}){
 const ref=useRef(null)
 const move=d=>show(wrap(id+d,names.length))
 useEffect(()=>{const dialog=ref.current;dialog.showModal();return()=>dialog.close()},[])
 return <dialog ref={ref} aria-label="View Project" onCancel={()=>show(null)} onClick={e=>{if(e.target===ref.current)show(null)}} onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}>
 <button className="close" onClick={()=>show(null)} aria-label="Close"><X/></button>
 <img {...swipe(move)} key={id} src={'./thumbnails/'+names[id]+'.jpg'} style={{backgroundImage:'url('+preview(id)+')'}} alt={descriptions[id]}/>
 <div className="controls"><Controls move={move}/></div></dialog>
}
function Contact(){
 const [copied,set]=useState(false)
 async function copy(){try{await navigator.clipboard.writeText(email);set(true);setTimeout(()=>set(false),2000)}catch{window.location.href='mailto:'+email}}
 return <footer id="contact"><div className="invitation reveal" {...tilt}>
 <div className="rings" aria-hidden="true"><i/><i/><i/></div><h2>Let's Work<br/><em>Together</em></h2><div className="label">GET IN TOUCH</div>
 <div className="mail"><a href={'mailto:'+email}><Mail/>{email}</a><button onClick={copy} aria-live="polite">{copied?<><Check/>Copied!</>:<><Copy/>Copy</>}</button></div>
 <div className="social"><a href="https://x.com/lengodzn">𝕏 Twitter</a><a href="https://www.instagram.com/lengodzn1"><Instagram/>Instagram</a><a href={'mailto:'+email}><Mail/>Email</a><a href="https://api.whatsapp.com/send/?phone=212679635087"><MessageCircle/>WhatsApp</a></div>
 </div><div className="wrap bottom"><a className="logo" href="#home"><img src="./lengodznlogo.png" alt="Lengo DZN"/></a>© 2025 Lengo DZN. All rights reserved.<a href="#home" aria-label="Back to top"><ArrowUp/></a></div></footer>
}
export default function App(){
 const [id,show]=useState(null)
 useMotion()
 useSmoothWheel()
 return <><Navbar/><main><Hero show={show}/><About/>
 <Work show={show}/><Feedback show={show}/>
 </main><Contact/>{id!==null&&<Viewer id={id} show={show}/>}</>
}
