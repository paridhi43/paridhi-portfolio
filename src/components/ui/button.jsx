
import React from 'react'
export function Button({ asChild=false, href, children, variant='solid' }){
  const base = 'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition'
  const solid = 'bg-gray-900 text-white hover:opacity-90'
  const outline = 'border border-gray-300 hover:bg-gray-50'
  const cls = `${base} ${variant==='outline' ? outline : solid}`
  if(asChild && href){ return <a href={href} className={cls} target={href?.startsWith('http')?'_blank':undefined} rel="noreferrer">{children}</a> }
  return <button className={cls}>{children}</button>
}
