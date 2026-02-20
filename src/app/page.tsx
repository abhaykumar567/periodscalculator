'use client';
import { useEffect, useMemo, useState } from 'react';
import { Button, Card, Input } from '@/components/ui';
import { calculateCycle } from '@/lib/calculator';
import { CycleSnapshot } from '@/components/CycleSnapshot';
import { ForecastCalendar } from '@/components/ForecastCalendar';

export default function Home() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ lastPeriodStart: '', cycleLength: 28, periodLength: 5, lutealLength: 14 });
  const [result, setResult] = useState<any>(null);
  const progress = useMemo(() => `${Math.round((step / 3) * 100)}%`, [step]);

  useEffect(() => {
    const saved = localStorage.getItem('cyclecare-last');
    if (saved) setForm(JSON.parse(saved));
  }, []);

  const onCalculate = () => {
    if (!form.lastPeriodStart) return alert('Please provide your last period start date.');
    const computed = calculateCycle(form);
    setResult(computed);
    setStep(3);
  };

  const saveLocal = () => {
    localStorage.setItem('cyclecare-last', JSON.stringify(form));
    alert('Saved locally on this device.');
  };

  const deleteLocal = () => {
    localStorage.removeItem('cyclecare-last');
    alert('Local data deleted.');
  };

  return <div className='space-y-6'>
    <section className='card p-6'>
      <h1 className='text-3xl font-bold'>Know what’s coming. Feel in control.</h1>
      <p className='mt-2 text-slate-600'>CycleCare gives supportive estimates for people who menstruate, with privacy-first defaults.</p>
      <p className='mt-2 text-sm text-slate-500'>We don’t sell your data.</p>
      <div className='mt-4 h-2 rounded bg-rose-100'><div className='h-2 rounded bg-rose-500 transition-all' style={{ width: progress }} /></div>
    </section>

    {step <= 2 && <Card>
      {step === 1 && <div className='space-y-3'>
        <label className='text-sm'>Last period start date</label>
        <Input type='date' value={form.lastPeriodStart} onChange={(e) => setForm({ ...form, lastPeriodStart: e.target.value })} />
        <Button onClick={() => setStep(2)}>Continue</Button>
      </div>}
      {step === 2 && <div className='grid gap-3'>
        <label className='text-sm'>Average cycle length (20–45)</label>
        <Input type='number' min={20} max={45} value={form.cycleLength} onChange={(e) => setForm({ ...form, cycleLength: Number(e.target.value) })} />
        <label className='text-sm'>Period length (2–10)</label>
        <Input type='number' min={2} max={10} value={form.periodLength} onChange={(e) => setForm({ ...form, periodLength: Number(e.target.value) })} />
        <label className='text-sm'>Luteal phase length (10–16)</label>
        <Input type='number' min={10} max={16} value={form.lutealLength} onChange={(e) => setForm({ ...form, lutealLength: Number(e.target.value) })} />
        <div className='flex gap-2'>
          <Button className='bg-slate-300 text-slate-900' onClick={() => setStep(1)}>Back</Button>
          <Button onClick={onCalculate}>Show Snapshot</Button>
        </div>
      </div>}
    </Card>}

    {step === 3 && result && <div className='space-y-4'>
      <CycleSnapshot result={result} />
      <div className='card p-4 flex flex-wrap gap-2'>
        <Button onClick={saveLocal}>Save this prediction</Button>
        <Button className='bg-emerald-600 hover:bg-emerald-700' onClick={() => window.print()}>Set a reminder (download/print)</Button>
        <Button className='bg-indigo-600 hover:bg-indigo-700' onClick={() => alert('Tips: hydrate, track symptoms, rest, and seek medical care when needed.')}>Explore tips for this phase</Button>
        <Button className='bg-slate-300 text-slate-900' onClick={deleteLocal}>Delete data</Button>
      </div>
      <ForecastCalendar forecast={result.forecast} />
    </div>}
  </div>;
}
