import { Capacitor, CapacitorHttp, registerPlugin } from '@capacitor/core';
import { Calendar } from '@capacitor/calendar';
import { HealthFitness } from '@capacitor/health-fitness';

const StepCounter = registerPlugin('StepCounter');

function toNativeDate(date) {
  return date.toISOString().split('.')[0] + 'Z';
}

function readNumericStepValue(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value))) return Number(value);
  if (!value || typeof value !== 'object') return null;
  const preferred = ['value', 'sum', 'steps', 'stepcount', 'total', 'quantity', 'count'];
  for (const name of preferred) {
    const key = Object.keys(value).find((candidate) => candidate.toLowerCase() === name);
    if (key !== undefined) {
      const parsed = readNumericStepValue(value[key]);
      if (parsed !== null) return parsed;
    }
  }
  return null;
}

function sumStepPoints(value) {
  if (Array.isArray(value)) return value.reduce((sum, point) => sum + (sumStepPoints(point) ?? 0), 0);
  const direct = readNumericStepValue(value);
  if (direct !== null) return direct;
  if (value && typeof value === 'object') {
    return Object.values(value).reduce((sum, child) => sum + (sumStepPoints(child) ?? 0), 0);
  }
  return null;
}

function parseStepResults(raw) {
  if (!raw) return 0;
  let data = raw;
  if (typeof data === 'string') {
    try { data = JSON.parse(data); } catch { return 0; }
  }
  const steps = sumStepPoints(data);
  return Math.max(0, Math.round(Number(steps || 0)));
}

async function readSteps(dateString) {
  if (!Capacitor.isNativePlatform()) throw new Error('请在饭点原生应用中读取手机步数');
  if (Capacitor.getPlatform() === 'android') {
    try {
      await HealthFitness.requestHealthPermissions({
        customPermissions: JSON.stringify([{ Variable: 'STEPS', AccessType: 'READ' }]),
        allVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
        fitnessVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
        healthVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
        profileVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
        workoutVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
      });
      const [year, month, day] = dateString.split('-').map(Number);
      const start = new Date(year, month - 1, day, 0, 0, 0, 0);
      const end = new Date(year, month - 1, day + 1, 0, 0, 0, 0);
      const { results } = await HealthFitness.getData({
        parameters: JSON.stringify({
          Variable: 'STEPS', StartDate: toNativeDate(start), EndDate: toNativeDate(end),
          TimeUnit: 'DAY', OperationType: 'SUM', TimeUnitLength: 1,
          AdvancedQueryReturnType: 'ALL_DATA', AdvancedQueryResultType: 'RAW_DATA',
        }),
      });
      return { steps: parseStepResults(results), source: 'Android Health Connect' };
    } catch (healthConnectError) {
      const now=new Date(); now.setMinutes(now.getMinutes()-now.getTimezoneOffset());
      if(dateString!==now.toISOString().slice(0,10)) throw new Error('硬件计步器无法补读往日步数，可手动填写');
      try {
        const result = await StepCounter.readSteps();
        return { steps: Number(result.steps || 0), source: '手机计步传感器（本次开机累计）', partial: true, boot:result.boot??-1 };
      } catch (sensorError) {
        throw new Error(sensorError?.message || healthConnectError?.message || '没有可用的 Android 计步来源');
      }
    }
  }
  await HealthFitness.requestHealthPermissions({
    customPermissions: JSON.stringify([{ Variable: 'STEPS', AccessType: 'READ' }]),
    allVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
    fitnessVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
    healthVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
    profileVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
    workoutVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
  });

  const [year, month, day] = dateString.split('-').map(Number);
  const start = new Date(year, month - 1, day, 0, 0, 0, 0);
  const end = new Date(year, month - 1, day + 1, 0, 0, 0, 0);
  const { results } = await HealthFitness.getData({
    parameters: JSON.stringify({
      Variable: 'STEPS',
      StartDate: toNativeDate(start),
      EndDate: toNativeDate(end),
      TimeUnit: 'DAY',
      OperationType: 'SUM',
      TimeUnitLength: 1,
      AdvancedQueryReturnType: 'ALL_DATA',
      AdvancedQueryResultType: 'RAW_DATA',
    }),
  });

  return {
    steps: parseStepResults(results),
    source: Capacitor.getPlatform() === 'ios' ? 'Apple 健康' : 'Android Health Connect',
  };
}

async function createCalendarReminder({ title, startDate, endDate }) {
  if (!Capacitor.isNativePlatform()) throw new Error('当前网页将导出日历文件');
  return Calendar.createEventInteractively({
    title,
    notes: '打开饭点记录当天的饮食和运动。',
    startDate,
    endDate,
    isAllDay: false,
    firstReminderMinutes: 10,
  });
}

window.FandianNativeBridge = {
  isNative: Capacitor.isNativePlatform(),
  updates: Capacitor.getPlatform()==='android' ? registerPlugin('WebUpdates') : null,
  vision: Capacitor.getPlatform()==='android' ? registerPlugin('FoodVision') : null,
  cloudPhoto: (key, data) => CapacitorHttp.post({url:'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},data,disableRedirects:true,connectTimeout:10000,readTimeout:45000}),
  platform: Capacitor.getPlatform(),
  readSteps,
  createCalendarReminder,
};
