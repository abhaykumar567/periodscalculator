import { Card } from '@/components/ui';

export function CycleSnapshot({ result }: { result: any }) {
  return <Card className='animate-pulse-once'>
    <h3 className='text-lg font-semibold'>Cycle Snapshot</h3>
    <p>Next period: <strong>{result.nextPeriodStart}</strong></p>
    <p>Estimated period end: {result.periodEnd}</p>
    <p>Ovulation estimate: {result.ovulationDate}</p>
    <p>Fertile window: {result.fertileStart} → {result.fertileEnd}</p>
    <p className='mt-2 text-xs text-slate-500'>Estimates only, not medical advice.</p>
  </Card>;
}
