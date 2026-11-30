import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Browse from './pages/Browse'
import Report from './pages/Report'
import MyReports from './pages/MyReports'
import ItemDetails from './pages/ItemDetails'
import { initialItems } from './data'
import { readItems, saveItems } from './lib/utils'
const ItemsContext=createContext(null)
export function useItems(){return useContext(ItemsContext)}
export default function App(){
 const [items,setItems]=useState(()=>{const stored=readItems();return stored.length?stored:initialItems})
 useEffect(()=>{saveItems(items)},[items])
 const value=useMemo(()=>({items,addItem:item=>setItems(old=>[item,...old]),removeItem:id=>setItems(old=>old.filter(x=>x.id!==id))}),[items])
 return <ItemsContext.Provider value={value}><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="/browse" element={<Browse/>}/><Route path="/report" element={<Report/>}/><Route path="/my-reports" element={<MyReports/>}/><Route path="/item/:id" element={<ItemDetails/>}/><Route path="*" element={<Home/>}/></Route></Routes></ItemsContext.Provider>
}