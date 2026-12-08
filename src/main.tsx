import {createRoot} from 'react-dom/client'
import {useState,useEffect,useRef} from 'react'
import {Menu} from 'lucide-react'
import {Dialog,DialogTitle,DialogContent,DialogDescription} from './ui/dialog'
import {SITE_CONFIG as site,videoUrl} from './site'
import {panels} from './product'
import './index.css'

function VideoBackground(){
 const [still,setStill]=useState(true)
 const [failed,setFailed]=useState(false)
 useEffect(()=>{
  const query=matchMedia('(prefers-reduced-motion: reduce)')
  const sync=()=>setStill(query.matches)
  sync()
  query.addEventListener('change',sync)
  return ()=>query.removeEventListener('change',sync)
 },[])
 return still||failed?null:<video className="absolute inset-0 w-full h-full object-cover z-0" src={videoUrl} autoPlay muted playsInline loop preload="metadata" aria-hidden="true" onError={()=>setFailed(true)} onCanPlay={e=>{const el=e.currentTarget;if(el.paused)void el.play().catch(()=>setFailed(true))}}/>
}

function Download({hero=false}){
 return <a href={site.downloadUrl} className={'liquid-glass rounded-full text-foreground hover:scale-[1.03] transition-transform '+(hero?'px-14 py-5 text-base mt-12 animate-fade-rise-delay-2':'px-6 py-2.5 text-sm')}>{hero?'Download for free':'Download'}</a>
}

function Navbar(){
 const [active,setActive]=useState(-1)
 const opener=useRef<HTMLElement|null>(null)
 const panel=panels[active]
 function open(index:number){
  if(active===-1)opener.current=document.activeElement as HTMLElement
  setActive(index)
 }
 const links=<>
  <button aria-current="page" className="text-white" onClick={()=>setActive(-1)}>Home</button>
  {panels.map((p,i)=><button key={p.name} aria-haspopup="dialog" className="hover:text-white transition-colors" onClick={()=>open(i)}>{p.name}</button>)}
  <a className="hover:text-white transition-colors" href={site.githubUrl}>GitHub</a>
 </>
 return <header>
  <nav aria-label="Primary" className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
   <a className="brand text-3xl tracking-tight" href="./">StanClips.</a>
   <div className="hidden md:flex items-center gap-5 lg:gap-9 text-sm text-muted-foreground">{links}</div>
   <div className="flex items-center gap-2"><Download/><button className="md:hidden p-2" aria-label="Open navigation" aria-haspopup="dialog" onClick={()=>open(-2)}><Menu size={22}/></button></div>
  </nav>
  <Dialog open={active!==-1} onOpenChange={v=>{if(!v)setActive(-1)}}>
   <DialogContent onCloseAutoFocus={e=>{e.preventDefault();opener.current?.focus()}}>
    <DialogTitle tabIndex={-1} ref={node=>{if(node&&active>=0&&opener.current?.getAttribute('aria-label')==='Open navigation')node.focus()}} className="text-4xl leading-tight pr-8">{panel?.title??'Navigation'}</DialogTitle>
    <DialogDescription className="mt-3 text-sm text-white/75">{panel?.intro??(panel?'Four steps to a finished clip.':'Explore StanClips.')}</DialogDescription>
    {panel?<><dl className="my-5 space-y-3 text-sm">{panel.rows.map(([label,body])=><div key={label}><dt className="font-medium">{label}</dt><dd className="text-white/75">{body}</dd></div>)}</dl>
    {active===1&&<a className="underline text-sm" href={site.installationUrl}>Installation guide</a>}
    {active===2&&<p className="text-sm text-white/75"><a className="underline" href={site.githubUrl}>StanClips</a> is <a className="underline" href={site.licenseUrl}>MIT-licensed</a> and built upon the open-source PeakCut project.</p>}</>:<nav className="flex flex-col items-start gap-5 mt-6 text-white/75">{links}</nav>}
   </DialogContent>
  </Dialog>
 </header>
}

function Hero(){
 return <main className="hero relative z-10 flex flex-1 flex-col items-center justify-center text-center px-6 pt-32 pb-40">
  <h1 className="text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl font-normal animate-fade-rise">Great moments.<br/><em className="not-italic text-muted-foreground">Zero wasted hours.</em></h1>
  <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay">Turn long videos and livestreams into scroll-stopping clips. Powered by AI. Built for creators. Free and open source.</p>
  <Download hero/>
 </main>
}
createRoot(document.getElementById('root')!).render(<div className="relative min-h-svh overflow-hidden bg-background flex flex-col"><VideoBackground/><Navbar/><Hero/></div>)
