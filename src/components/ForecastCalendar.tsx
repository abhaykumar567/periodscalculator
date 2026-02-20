import { Card } from '@/components/ui';

export function ForecastCalendar({ forecast }: { forecast: any[] }) {
  return <Card>
    <h3 className='font-semibold'>3-Month Forecast</h3>
    <div className='mt-3 grid gap-2 md:grid-cols-3'>
      {forecast.map((f, idx) => <div key={idx} className='rounded-xl border border-rose-100 p-3 text-sm'>
        <p><strong>Period:</strong> {f.periodStart} - {f.periodEnd}</p>
        <p><strong>Ovulation:</strong> {f.ovulation}</p>
        <p><strong>Fertile:</strong> {f.fertileStart} - {f.fertileEnd}</p>
      </div>)}
    </div>
  </Card>;
}
