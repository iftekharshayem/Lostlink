import { cn } from '../lib/utils'
export function Button({ variant='primary', size='md', className='', children, ...props }) {
 const styles = { primary:'bg-teal text-white hover:bg-[#0e938b] shadow-sm', secondary:'bg-white text-navy border border-slate-200 hover:bg-slate-50', ghost:'text-slate-600 hover:bg-slate-100', dark:'bg-navy text-white hover:bg-[#1b4264]', danger:'bg-rose-50 text-rose-700 hover:bg-rose-100' }
 const sizes = { sm:'px-3 py-2 text-xs', md:'px-4 py-2.5 text-sm', lg:'px-5 py-3 text-sm' }
 return <button className={cn('inline-flex items-center justify-center gap-2 rounded-xl font-bold transition disabled:opacity-50',styles[variant],sizes[size],className)} {...props}>{children}</button>
}
export function Card({ className='', children }) { return <div className={cn('rounded-2xl border border-slate-200/80 bg-white shadow-soft',className)}>{children}</div> }
export function Badge({ tone='slate', children }) {
 const tones={slate:'bg-slate-100 text-slate-600',teal:'bg-teal/10 text-teal',amber:'bg-amber-50 text-amber-700',rose:'bg-rose-50 text-rose-700',blue:'bg-blue-50 text-blue-700'}
 return <span className={cn('inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold',tones[tone])}>{children}</span>
}
export function Field({ label, error, children, hint }) {
 return <label className="block space-y-1.5"><span className="text-sm font-bold text-slate-700">{label}</span>{children}{hint && <span className="block text-xs text-slate-400">{hint}</span>}{error && <span className="block text-xs font-semibold text-rose-600">{error}</span>}</label>
}
export const inputClass='w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-teal focus:ring-4 focus:ring-teal/10'
