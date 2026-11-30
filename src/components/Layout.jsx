import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { Search, Plus, LayoutDashboard, ClipboardList, Menu, X, Bell, GraduationCap } from 'lucide-react'
import { useState } from 'react'
import { cn } from '../lib/utils'
const links=[{to:'/',label:'Overview',icon:LayoutDashboard},{to:'/browse',label:'Browse items',icon:Search},{to:'/my-reports',label:'My reports',icon:ClipboardList}]
export default function Layout(){
 const [open,setOpen]=useState(false); const location=useLocation()
 return <div className="min-h-screen bg-[#f6f8fb]">
  <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
   <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6">
    <Link to="/" className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white"><GraduationCap size={22}/></div><div><div className="font-display text-lg font-extrabold tracking-tight text-navy">Lost<span className="text-teal">Link</span></div><div className="text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">IIUC Campus Community</div></div></Link>
    <nav className="hidden items-center gap-1 md:flex">{links.map(l=><NavLink key={l.to} to={l.to} end={l.to==='/'} className={({isActive})=>cn('flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition',isActive?'bg-teal/10 text-teal':'text-slate-500 hover:bg-slate-100 hover:text-navy')}><l.icon size={16}/>{l.label}</NavLink>)}</nav>
    <div className="hidden items-center gap-3 md:flex"><span className="flex items-center gap-2 rounded-full bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-500"><span className="h-2 w-2 rounded-full bg-emerald-500"/>IIUC campus</span><Link to="/report"><span className="flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1b4264]"><Plus size={16}/> Report item</span></Link></div>
    <button onClick={()=>setOpen(!open)} className="rounded-lg p-2 text-navy md:hidden" aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
   </div>
   {open&&<div className="border-t border-slate-100 bg-white p-3 md:hidden">{links.map(l=><NavLink key={l.to} to={l.to} onClick={()=>setOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-slate-600"><l.icon size={17}/>{l.label}</NavLink>)}<Link onClick={()=>setOpen(false)} to="/report" className="mt-2 flex items-center gap-2 rounded-xl bg-navy p-3 text-sm font-bold text-white"><Plus size={16}/> Report item</Link></div>}
  </header>
  <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9"><Outlet key={location.pathname}/></main>
  <footer className="mt-12 border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6"><p>© 2026 LostLink · A campus lost & found prototype for IIUC.</p><p>Stay kind. Verify ownership before handing over an item.</p></div></footer>
 </div>
}