import { Link } from 'react-router-dom'
import { ClipboardList, Plus, Trash2 } from 'lucide-react'
import { useItems } from '../App'
import ItemCard from '../components/ItemCard'
import { Button, Card, Badge } from '../components/ui'
export default function MyReports(){
 const {items,removeItem}=useItems();const mine=items.filter(x=>!x.demo&&x.reporter==='You')
 return <div className="page-in"><div className="mb-7 flex flex-wrap items-end justify-between gap-3"><div><Badge tone="teal">YOUR ACTIVITY</Badge><h1 className="mt-3 font-display text-3xl font-extrabold text-navy">My reports</h1><p className="mt-2 text-sm text-slate-500">Reports you created on this browser.</p></div><Link to="/report"><Button><Plus size={16}/> New report</Button></Link></div>
 {mine.length?<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{mine.map(item=><div key={item.id} className="relative"><ItemCard item={item}/><button onClick={()=>{if(confirm('Delete this report from this browser?'))removeItem(item.id)}} className="absolute right-3 top-3 rounded-lg bg-white/90 p-2 text-rose-600 shadow hover:bg-rose-50" aria-label="Delete report"><Trash2 size={15}/></button></div>)}</div>:<Card className="mx-auto max-w-lg px-6 py-14 text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/10 text-teal"><ClipboardList size={26}/></div><h2 className="mt-4 font-display text-xl font-extrabold text-navy">No reports yet</h2><p className="mt-2 text-sm leading-6 text-slate-500">When you report a lost or found item, it will appear here.</p><Link to="/report"><Button className="mt-5"><Plus size={16}/> Create your first report</Button></Link></Card>}
 <p className="mt-6 text-xs text-slate-400">Prototype note: reports are saved locally in your browser, not shared with other students yet.</p>
 </div>
}