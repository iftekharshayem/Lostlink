export const categories = ['Electronics', 'ID & Cards', 'Books & Notes', 'Bags', 'Keys', 'Accessories', 'Clothing', 'Other']
export const locations = ['Academic Building', 'Central Library', 'Cafeteria', 'Central Playground', 'Laboratory Building', 'Mosque', 'Transport Area', 'Auditorium', 'Other']
export const initialItems = [
 { id:'demo-1', type:'lost', title:'Black wireless earbuds', category:'Electronics', location:'Central Library', date:'2026-11-28', description:'Small black earbuds in a compact charging case. May have been left near the reading tables.', status:'Open', reporter:'A student', createdAt:'2026-11-28T09:30:00', image:'', contact:'', question:'What brand is printed inside the case?', answer:'', demo:true },
 { id:'demo-2', type:'found', title:'Blue water bottle', category:'Other', location:'Academic Building', date:'2026-11-29', description:'A blue reusable bottle found on the second floor corridor.', status:'Open', reporter:'A student', createdAt:'2026-11-29T11:10:00', image:'', contact:'', question:'What is the sticker on the bottle?', answer:'', demo:true },
 { id:'demo-3', type:'lost', title:'Calculus notebook', category:'Books & Notes', location:'Cafeteria', date:'2026-11-27', description:'A spiral notebook with mathematics notes. Name may be written on the first page.', status:'Open', reporter:'A student', createdAt:'2026-11-27T13:00:00', image:'', contact:'', question:'What topic is written on the cover?', answer:'', demo:true },
 { id:'demo-4', type:'found', title:'Student ID card', category:'ID & Cards', location:'Central Playground', date:'2026-11-30', description:'Student ID card found near the walkway. Owner should verify details privately.', status:'Open', reporter:'A student', createdAt:'2026-11-30T08:20:00', image:'', contact:'', question:'Which department is printed on the card?', answer:'', demo:true }
]
export function getMatches(item, items) {
 const opposite = item.type === 'lost' ? 'found' : 'lost'
 return items.filter(other => other.id !== item.id && other.type === opposite && other.status === 'Open').map(other => {
   let score = 0
   if (other.category === item.category) score += 3
   if (other.location === item.location) score += 2
   const a = (item.title + ' ' + item.description).toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 3)
   const b = (other.title + ' ' + other.description).toLowerCase()
   score += a.filter(w => b.includes(w)).length
   return { ...other, score }
 }).filter(x => x.score >= 2).sort((a,b) => b.score-a.score).slice(0,3)
}