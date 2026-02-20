'use client';
import { useEffect, useState } from 'react';
import { Button, Card, Input, Tabs } from '@/components/ui';

export default function Dashboard(){
  const [active,setActive]=useState('settings');
  const [data,setData]=useState<any>({});
  useEffect(()=>{fetch('/api/public/content').then(r=>r.json()).then(setData);},[]);

  const save = async (path: string, payload: any) => {
    const res = await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    alert(res.ok?'Saved':'Failed');
  };

  return <div className='space-y-4'>
    <div className='flex justify-between items-center'><h1 className='text-2xl font-bold'>Admin Panel</h1><Button onClick={()=>fetch('/api/admin/logout',{method:'POST'}).then(()=>location.href='/admin/login')}>Logout</Button></div>
    <Tabs tabs={['settings','faqs','blog','ads','seo','audit','backup']} active={active} onChange={setActive} />
    {active==='settings'&&<Card><h2 className='font-semibold mb-2'>Site Settings</h2><Input defaultValue={data.settings?.siteName} onBlur={e=>save('/api/admin/settings',{siteName:e.target.value})} /></Card>}
    {active==='faqs'&&<Card><h2 className='font-semibold'>FAQs JSON</h2><textarea className='w-full h-48 border' defaultValue={JSON.stringify(data.faqs||[],null,2)} onBlur={e=>save('/api/admin/faqs',{items:JSON.parse(e.target.value)})} /></Card>}
    {active==='blog'&&<Card><h2 className='font-semibold'>Blog JSON</h2><textarea className='w-full h-48 border' defaultValue={JSON.stringify(data.posts||[],null,2)} onBlur={e=>save('/api/admin/blog',{items:JSON.parse(e.target.value)})} /></Card>}
    {active==='ads'&&<Card><h2 className='font-semibold'>Ads JSON</h2><textarea className='w-full h-48 border' defaultValue={JSON.stringify(data.ads||[],null,2)} onBlur={e=>save('/api/admin/ads',{items:JSON.parse(e.target.value)})} /></Card>}
    {active==='seo'&&<Card><h2 className='font-semibold'>SEO JSON</h2><textarea className='w-full h-48 border' defaultValue={JSON.stringify(data.settings?.seoJson||{},null,2)} onBlur={e=>save('/api/admin/seo',{seoJson:JSON.parse(e.target.value)})} /></Card>}
    {active==='audit'&&<Card><pre className='text-xs whitespace-pre-wrap'>{JSON.stringify(data.audit||[],null,2)}</pre></Card>}
    {active==='backup'&&<Card><div className='flex gap-2'><Button onClick={()=>window.open('/api/admin/export')}>Export JSON</Button><Button onClick={()=>alert('POST JSON to /api/admin/import')}>Import</Button></div></Card>}
  </div>;
}
