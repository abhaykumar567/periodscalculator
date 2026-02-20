import { addDays, format } from 'date-fns';

export type CycleInput = {
  lastPeriodStart: string;
  cycleLength: number;
  periodLength: number;
  lutealLength: number;
};

export function calculateCycle(input: CycleInput) {
  const start = new Date(`${input.lastPeriodStart}T00:00:00`);
  const nextPeriodStart = addDays(start, input.cycleLength);
  const periodEnd = addDays(nextPeriodStart, input.periodLength - 1);
  const ovulationDate = addDays(nextPeriodStart, -input.lutealLength);
  const fertileStart = addDays(ovulationDate, -5);
  const fertileEnd = addDays(ovulationDate, 1);

  const forecast = Array.from({ length: 3 }, (_, i) => {
    const period = addDays(nextPeriodStart, i * input.cycleLength);
    const ovu = addDays(period, -input.lutealLength);
    return {
      periodStart: format(period, 'yyyy-MM-dd'),
      periodEnd: format(addDays(period, input.periodLength - 1), 'yyyy-MM-dd'),
      ovulation: format(ovu, 'yyyy-MM-dd'),
      fertileStart: format(addDays(ovu, -5), 'yyyy-MM-dd'),
      fertileEnd: format(addDays(ovu, 1), 'yyyy-MM-dd'),
    };
  });

  return {
    nextPeriodStart: format(nextPeriodStart, 'yyyy-MM-dd'),
    periodEnd: format(periodEnd, 'yyyy-MM-dd'),
    ovulationDate: format(ovulationDate, 'yyyy-MM-dd'),
    fertileStart: format(fertileStart, 'yyyy-MM-dd'),
    fertileEnd: format(fertileEnd, 'yyyy-MM-dd'),
    forecast,
  };
}
