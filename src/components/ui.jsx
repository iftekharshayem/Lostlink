import { cn } from '../lib/utils'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'

export { Button, Input, Textarea }

export function Card({ className = '', children, ...props }) {
  return <div className={cn('rounded-2xl border border-slate-200/80 bg-white shadow-soft', className)} {...props}>{children}</div>
}

export function Badge({ tone = 'slate', children, className = '' }) {
  const tones = {
    slate: 'bg-slate-100 text-slate-600',
    teal: 'bg-teal/10 text-teal',
    amber: 'bg-amber-50 text-amber-700',
    rose: 'bg-rose-50 text-rose-700',
    blue: 'bg-blue-50 text-blue-700'
  }
  return <span className={cn('inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold', tones[tone] || tones.slate, className)}>{children}</span>
}

export function Field({ label, error, children, hint }) {
  return <label className="block space-y-1.5"><span className="text-sm font-bold text-slate-700">{label}</span>{children}{hint && <span className="block text-xs text-slate-400">{hint}</span>}{error && <span role="alert" className="block text-xs font-semibold text-rose-600">{error}</span>}</label>
}

export const inputClass = 'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-teal focus:ring-4 focus:ring-teal/10'
