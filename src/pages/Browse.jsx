import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { useItems } from '../App'
import ItemCard from '../components/ItemCard'
import { Badge, Button, Input, inputClass } from '../components/ui'
import { categories, locations } from '../data'
export default function Browse(){
 const {items}=useItems(); const [params,setParams]=useSearchParams(); const [q,setQ]=useState(''); const [type,setType]=useState(params.get('type')||'all'); const [category,setCategory]=useState('all'); const [location,setLocation]=useState('all')
 const filtered=useMemo(()=>items.filter(i=>(type==='all'||i.type===type)&&(category==='all'||i.category===category)&&(location==='all'||i.location===location)&&(!q||[i.title,i.description,i.location,i.category].join(' ').toLowerCase().includes(q.toLowerCase()))),[items,type,category,location,q])
 function chooseType(v){setType(v);setParams(v==='all'?{}:{type:v})}
 return <div className="page-in"><div className="mb-7"><Badge tone="teal">CAMPUS DIRECTORY</Badge><h1 className="mt-3 font-display text-3xl font-extrabold text-navy">Browse reports</h1><p className="mt-2 text-sm text-slate-500">Find a match or see what has been found around IIUC.</p></div>
  <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft"><div className="relative"><Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18}/><Input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by item, details or campus location..." className={inputClass+' pl-11'}/></div>
   <div className="mt-4 flex flex-wrap gap-2">{[['all','All reports'],['lost','Lost items'],['found','Found items']].map(([v,l])=><button key={v} onClick={()=>chooseType(v)} className={`rounded-xl px-4 py-2 text-xs font-bold transition ${type===v?'bg-navy text-white':'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>{l}</button>)}</div>
   <div className="mt-4 grid gap-3 sm:grid-cols-2"><select value={category} onChange={e=>setCategory(e.target.value)} className={inputClass}><option value="all">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select><select value={location} onChange={e=>setLocation(e.target.value)} className={inputClass}><option value="all">All campus locations</option>{locations.map(l=><option key={l}>{l}</option>)}</select></div>
  </div>
  <div className="mb-4 flex items-center justify-between"><p className="text-sm font-bold text-navy">{filtered.length} reports found</p><button onClick={()=>{setQ('');setCategory('all');setLocation('all');chooseType('all')}} className="flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-teal"><X size={14}/> Clear filters</button></div>
  {filtered.length?<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(item=><ItemCard key={item.id} item={item}/>)}</div>:<div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center"><SlidersHorizontal className="mx-auto text-slate-300" size={28}/><h3 className="mt-3 font-bold text-navy">No reports match those filters</h3><p className="mt-1 text-sm text-slate-400">Try a different keyword or clear your filters.</p><Button className="mt-4" variant="secondary" onClick={()=>{setQ('');setCategory('all');setLocation('all');chooseType('all')}}>Reset filters</Button></div>}
 </div>
}