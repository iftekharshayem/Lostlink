import { Link } from 'react-router-dom'
import { MapPin, CalendarDays, ArrowUpRight, Package } from 'lucide-react'
import { Badge, Card } from './ui'
import { formatDate } from '../lib/utils'
export default function ItemCard({ item }) {
 const lost = item.type === 'lost'
 return <Card className="group overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
  <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-slate-100 to-teal/10">
   {item.image ? <img src={item.image} alt={item.title} className="h-full w-full object-cover"/> : <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-teal shadow-sm"><Package size={30}/></div>}
   <div className="absolute left-3 top-3"><Badge tone={lost?'rose':'teal'}>{lost?'LOST ITEM':'FOUND ITEM'}</Badge></div>
  </div>
  <div className="p-4">
   <div className="mb-2 flex items-center justify-between gap-2"><span className="text-xs font-semibold text-slate-400">{item.category}</span><Badge>{item.status || 'Open'}</Badge></div>
   <h3 className="font-display text-base font-extrabold text-navy">{item.title}</h3>
   <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-500">{item.description}</p>
   <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-500"><p className="flex items-center gap-2"><MapPin size={14} className="text-teal"/>{item.location}</p><p className="flex items-center gap-2"><CalendarDays size={14} className="text-teal"/>{formatDate(item.date)}</p></div>
   <Link to={`/item/${item.id}`} className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 text-xs font-bold text-navy transition group-hover:bg-teal/10">View details <ArrowUpRight size={15}/></Link>
  </div>
 </Card>
}