import { ORG_ID } from './seedData';
import {
  FuelLogRecord,
  FuelType,
  InspectionCheckGroup,
  InspectionCheckItem,
  RepairRequest,
  Vehicle,
  VehicleMaintenanceRecord,
  VehicleMissionType,
  VehicleTireRecord,
} from '../types/eoffice';

export interface FleetVehicleTypeOption {
  value: string;
  label: string;
  shortCode: string;
  categoryGroup: 'ambulance' | 'rescue' | 'support';
}

export const FLEET_VEHICLE_CATEGORIES: FleetVehicleTypeOption[] = [
  { value: 'รถพยาบาล ALS', label: 'รถพยาบาล ALS (กู้ชีพขั้นสูง)', shortCode: 'ALS', categoryGroup: 'ambulance' },
  { value: 'รถพยาบาล BLS', label: 'รถพยาบาล BLS (กู้ชีพขั้นพื้นฐาน)', shortCode: 'BLS', categoryGroup: 'ambulance' },
  { value: 'รถปฏิบัติการกู้ชีพ FR', label: 'รถปฏิบัติการกู้ชีพ FR (ตอบสนองด่วน)', shortCode: 'FR', categoryGroup: 'ambulance' },
  { value: 'รถกู้ภัย', label: 'รถกู้ภัย (Rescue / อุปกรณ์ตัดถ่าง)', shortCode: 'RESCUE', categoryGroup: 'rescue' },
  { value: 'เรือกู้ภัย', label: 'เรือกู้ภัย (Water Rescue)', shortCode: 'WATER RESCUE', categoryGroup: 'rescue' },
  { value: 'รถขนย้ายผู้ป่วย', label: 'รถขนย้ายผู้ป่วย', shortCode: 'TRANSFER', categoryGroup: 'ambulance' },
  { value: 'รถสนับสนุนภารกิจ', label: 'รถสนับสนุนภารกิจ / อำนวยการ', shortCode: 'COMMAND', categoryGroup: 'support' },
  { value: 'รถบรรทุกอุปกรณ์', label: 'รถบรรทุกอุปกรณ์ / ส่งกำลังบำรุง', shortCode: 'TRUCK', categoryGroup: 'support' },
];

export const LEGACY_VEHICLE_TYPE_TO_THAI: Record<string, string> = {
  ALS: 'รถพยาบาล ALS',
  BLS: 'รถพยาบาล BLS',
  FR: 'รถปฏิบัติการกู้ชีพ FR',
  RESCUE: 'รถกู้ภัย',
  'WATER RESCUE': 'เรือกู้ภัย',
  COMMAND: 'รถสนับสนุนภารกิจ',
  MOTORLANCE: 'รถจักรยานยนต์กู้ชีพ (Motorlance)',
};

export function formatVehicleTypeLabel(type: string): string {
  return LEGACY_VEHICLE_TYPE_TO_THAI[type] || type;
}

export const VEHICLE_STATUS_LABELS: Record<Vehicle['status'], string> = {
  ready: 'พร้อมปฏิบัติการ',
  on_mission: 'ออกปฏิบัติภารกิจ',
  maintenance: 'ซ่อมบำรุง / งดใช้',
};

export const INSPECTION_GROUP_LABELS: Record<InspectionCheckGroup, { title: string; subtitle: string }> = {
  engine_body: {
    title: 'หมวดที่ 1: เครื่องยนต์ & ตัวรถ',
    subtitle: 'น้ำมันเครื่อง น้ำหล่อเย็น เบรก แบตเตอรี่ ยาง และไฟส่องสว่าง',
  },
  emergency_gear: {
    title: 'หมวดที่ 2: อุปกรณ์ฉุกเฉิน & สื่อสาร',
    subtitle: 'ไฟไซเรน เสียงประกาศ วิทยุสื่อสาร GPS และกล้องติดรถ',
  },
  medical_equipment: {
    title: 'หมวดที่ 3: อุปกรณ์ทางการแพทย์ประจำรถ',
    subtitle: 'AED เครื่องดูดเสมหะ ถังออกซิเจน Monitor และชุดปฐมพยาบาล',
  },
};

export const DAILY_INSPECTION_TEMPLATE: Omit<InspectionCheckItem, 'status' | 'remark'>[] = [
  // หมวด 1: เครื่องยนต์ & ตัวรถ (6 รายการ)
  { no: 1, group: 'engine_body', label: 'ระดับน้ำมันเครื่อง (Engine Oil)' },
  { no: 2, group: 'engine_body', label: 'ระดับน้ำหล่อเย็น และระบบระบายความร้อน' },
  { no: 3, group: 'engine_body', label: 'ระบบเบรก น้ำมันเบรก และเบรกมือ' },
  { no: 4, group: 'engine_body', label: 'สภาพแบตเตอรี่ ขั้วไฟ และระบบไดชาร์จ' },
  { no: 5, group: 'engine_body', label: 'สภาพยางรถยนต์ ความดันลมทั้ง 4 ล้อ และยางอะไหล่' },
  { no: 6, group: 'engine_body', label: 'ไฟส่องสว่าง ไฟหน้า ไฟท้าย ไฟเลี้ยว และไฟส่องผู้ป่วย' },
  // หมวด 2: อุปกรณ์ฉุกเฉิน (5 รายการ)
  { no: 7, group: 'emergency_gear', label: 'ไฟสัญญาณฉุกเฉิน (ไฟไซเรนหน้า-หลัง-รอบคัน)' },
  { no: 8, group: 'emergency_gear', label: 'เครื่องขยายเสียงและเสียงสัญญาณไซเรน' },
  { no: 9, group: 'emergency_gear', label: 'วิทยุสื่อสารประจำรถและระบบติดต่อศูนย์ 1669' },
  { no: 10, group: 'emergency_gear', label: 'ระบบติดตามตำแหน่ง GPS ประจำรถ' },
  { no: 11, group: 'emergency_gear', label: 'กล้องบันทึกภาพหน้ารถและภายในห้องโดยสาร' },
  // หมวด 3: อุปกรณ์ทางการแพทย์ (5 รายการ)
  { no: 12, group: 'medical_equipment', label: 'เครื่องกระตุกหัวใจไฟฟ้าอัตโนมัติ (AED) และแบตเตอรี่' },
  { no: 13, group: 'medical_equipment', label: 'เครื่องดูดเสมหะ (Suction Unit) และขวดเก็บเสมหะ' },
  { no: 14, group: 'medical_equipment', label: 'ถังออกซิเจนหลักและแบบพกพา (แรงดัน >= 1,000 PSI)' },
  { no: 15, group: 'medical_equipment', label: 'เครื่องติดตามสัญญาณชีพ (Patient Monitor / Pulse Ox)' },
  { no: 16, group: 'medical_equipment', label: 'ชุดปฐมพยาบาล เปลพยาบาล (Stretcher) และอุปกรณ์ดามกระดูก' },
];

export const MAINTENANCE_MILEAGE_PRESETS: { label: string; intervalKm: number }[] = [
  { label: 'เปลี่ยนน้ำมันเครื่อง', intervalKm: 10000 },
  { label: 'เปลี่ยนไส้กรอง (อากาศ / น้ำมันเชื้อเพลิง / แอร์)', intervalKm: 20000 },
  { label: 'ตรวจเช็ค / เปลี่ยนผ้าเบรก', intervalKm: 30000 },
  { label: 'ตรวจเช็ค / เปลี่ยนแบตเตอรี่', intervalKm: 40000 },
];

export const MAINTENANCE_TIME_PRESETS: { label: string; months: number }[] = [
  { label: 'ทุก 3 เดือน (ตรวจเช็คระบบเบรก/ช่วงล่าง/ของเหลว)', months: 3 },
  { label: 'ทุก 6 เดือน (บำรุงรักษาตามระยะและระบบแอร์)', months: 6 },
  { label: 'ทุก 1 ปี (ตรวจสภาพประจำปี/ระบบไฟฟ้าและไซเรน)', months: 12 },
];

export const MISSION_TYPES: VehicleMissionType[] = [
  'รับผู้ป่วยฉุกเฉิน',
  'ส่งต่อผู้ป่วย',
  'กู้ภัย',
  'สาธารณกุศล',
  'สนับสนุนกิจกรรม',
  'ฝึกอบรม',
];

export const FUEL_TYPES: FuelType[] = [
  'ดีเซล',
  'แก๊สโซฮอล์ 95',
  'แก๊สโซฮอล์ 91',
  'E20',
  'NGV/EV',
];

export const TIRE_POSITIONS: string[] = [
  'หน้าซ้าย',
  'หน้าขวา',
  'หลังซ้าย',
  'หลังขวา',
  'หลังซ้ายใน',
  'หลังขวาใน',
  'ยางอะไหล่',
];

export const VEHICLE_REPAIR_PRESETS: { subCategory: string; issueTitle: string; defaultCost: number }[] = [
  { subCategory: 'ระบบสตาร์ท/แบตเตอรี่', issueTitle: 'รถสตาร์ทไม่ติด / แบตเตอรี่เสื่อม', defaultCost: 3500 },
  { subCategory: 'ยางรถยนต์/ช่วงล่าง', issueTitle: 'ยางรั่ว / ยางแบน / ยางบวม', defaultCost: 2200 },
  { subCategory: 'ระบบไฟและไซเรน', issueTitle: 'ระบบไฟส่องสว่างหรือไฟสัญญาณขัดข้อง', defaultCost: 1800 },
  { subCategory: 'ระบบไฟและไซเรน', issueTitle: 'ไซเรน / เครื่องขยายเสียงประกาศเสีย', defaultCost: 4500 },
  { subCategory: 'ระบบแอร์รถ', issueTitle: 'เครื่องปรับอากาศห้องโดยสารไม่เย็น/เสีย', defaultCost: 3000 },
  { subCategory: 'อุปกรณ์การแพทย์ประจำรถ', issueTitle: 'อุปกรณ์การแพทย์หรือรางเปลประจำรถขัดข้อง', defaultCost: 2500 },
  { subCategory: 'เครื่องยนต์/เกียร์', issueTitle: 'เครื่องยนต์มีเสียงผิดปกติ / ความร้อนขึ้นสูง', defaultCost: 6000 },
];

export interface FoundationBaseSpot {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export const FOUNDATION_BASES: FoundationBaseSpot[] = [
  {
    id: 'base_hq',
    name: 'สำนักงานใหญ่มูลนิธิร่วมกุศลสมุทรปราการ',
    address: 'ถ.สุขุมวิท ต.ปากน้ำ อ.เมืองสมุทรปราการ จ.สมุทรปราการ',
    lat: 13.5993,
    lng: 100.5968,
  },
  {
    id: 'base_bangpu',
    name: 'จุดจอดรถกู้ชีพ เขตบางปู',
    address: 'ถ.สุขุมวิทสายเก่า ต.บางปูใหม่ อ.เมืองสมุทรปราการ',
    lat: 13.5396,
    lng: 100.6542,
  },
  {
    id: 'base_phrapradaeng',
    name: 'จุดจอดรถกู้ภัย พระประแดง',
    address: 'ถ.สุขสวัสดิ์ อ.พระประแดง จ.สมุทรปราการ',
    lat: 13.6587,
    lng: 100.5335,
  },
  {
    id: 'base_bangplee',
    name: 'จุดสนับสนุนกู้ชีพ บางพลี - เทพารักษ์',
    address: 'ถ.เทพารักษ์ อ.บางพลี จ.สมุทรปราการ',
    lat: 13.6069,
    lng: 100.7016,
  },
];

export type FleetAlertCategory =
  | 'tax_expiry'
  | 'prb_expiry'
  | 'insurance_expiry'
  | 'annual_inspect_expiry'
  | 'pm_date_due'
  | 'pm_mileage_due'
  | 'tire_mileage_due'
  | 'tire_tread_low'
  | 'tire_age_due'
  | 'repair_pending';

export interface FleetAlertItem {
  id: string;
  vehicleId: string;
  callsign: string;
  plateNumber: string;
  category: FleetAlertCategory;
  title: string;
  detail: string;
  severity: 'overdue' | 'urgent' | 'upcoming';
  dueDate?: string;
}

export function diffDaysFromToday(dateStr?: string): number | null {
  if (!dateStr) return null;
  const parsed = new Date(`${dateStr.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((parsed.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function addMonthsIso(dateStr: string, months: number): string {
  if (!dateStr) return '';
  const d = new Date(`${dateStr.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  d.setMonth(d.getMonth() + months);
  return d.toISOString().slice(0, 10);
}

export function computeFleetAlerts(
  vehicles: Vehicle[],
  tires: VehicleTireRecord[],
  repairs: RepairRequest[],
  _maintenance: VehicleMaintenanceRecord[],
  leadDays = 45
): FleetAlertItem[] {
  const alerts: FleetAlertItem[] = [];

  for (const v of vehicles) {
    const docs = v.documents || {};
    const docChecks: { key: FleetAlertCategory; title: string; date?: string }[] = [
      { key: 'tax_expiry', title: 'ภาษีรถประจำปี', date: docs.taxExpiry },
      { key: 'prb_expiry', title: 'พ.ร.บ. คุ้มครองผู้ประสบภัยจากรถ', date: docs.prbExpiry },
      { key: 'insurance_expiry', title: 'กรมธรรม์ประกันภัยรถยนต์', date: docs.insuranceExpiry },
      { key: 'annual_inspect_expiry', title: 'ใบตรวจสภาพรถ (ตรอ.)', date: docs.annualInspectionExpiry },
      { key: 'pm_date_due', title: 'รอบบำรุงรักษาตามเวลา (PM)', date: v.nextPmDate },
    ];

    for (const chk of docChecks) {
      const days = diffDaysFromToday(chk.date);
      if (days === null || days > leadDays) continue;
      alerts.push({
        id: `alert_${v.id}_${chk.key}`,
        vehicleId: v.id,
        callsign: v.callsign,
        plateNumber: v.plateNumber,
        category: chk.key,
        title: `${chk.title} (${v.callsign})`,
        detail:
          days < 0
            ? `เกินกำหนดแล้ว ${Math.abs(days)} วัน (${chk.date})`
            : days === 0
              ? `ครบกำหนดวันนี้ (${chk.date})`
              : `ใกล้ครบกำหนดใน ${days} วัน (${chk.date})`,
        severity: days < 0 ? 'overdue' : days <= 14 ? 'urgent' : 'upcoming',
        dueDate: chk.date,
      });
    }

    if (typeof v.mileage === 'number' && typeof v.nextPmMileage === 'number' && v.nextPmMileage > 0) {
      const remainingKm = v.nextPmMileage - v.mileage;
      if (remainingKm <= 1000) {
        alerts.push({
          id: `alert_${v.id}_pm_km`,
          vehicleId: v.id,
          callsign: v.callsign,
          plateNumber: v.plateNumber,
          category: 'pm_mileage_due',
          title: `ถึงรอบเช็คระยะตามเลขไมล์ (${v.callsign})`,
          detail:
            remainingKm <= 0
              ? `เกินระยะเปลี่ยนถ่าย ${Math.abs(remainingKm).toLocaleString('th-TH')} กม. (ไมล์ปัจจุบัน ${v.mileage.toLocaleString('th-TH')})`
              : `เหลืออีก ${remainingKm.toLocaleString('th-TH')} กม. ถึงกำหนด ${v.nextPmMileage.toLocaleString('th-TH')} กม.`,
          severity: remainingKm <= 0 ? 'overdue' : remainingKm <= 300 ? 'urgent' : 'upcoming',
        });
      }
    }
  }

  // Check active vehicle tires
  for (const t of tires) {
    if (t.status === 'replaced') continue;
    const veh = vehicles.find((v) => v.id === t.vehicleId);
    const currentMileage = veh?.mileage || 0;
    const usedKm = Math.max(0, currentMileage - t.installedMileage);

    if (t.treadDepthMm <= t.minTreadDepthMm) {
      alerts.push({
        id: `alert_tire_tread_${t.id}`,
        vehicleId: t.vehicleId,
        callsign: t.callsign,
        plateNumber: t.plateNumber,
        category: 'tire_tread_low',
        title: `ดอกยางต่ำกว่าเกณฑ์ · ${t.position} (${t.callsign})`,
        detail: `ความลึกดอกยาง ${t.treadDepthMm} มม. (เกณฑ์ขั้นต่ำ ${t.minTreadDepthMm} มม.)`,
        severity: t.treadDepthMm < t.minTreadDepthMm ? 'overdue' : 'urgent',
      });
    }

    if (t.replaceIntervalKm > 0 && usedKm >= t.replaceIntervalKm - 3000 && currentMileage > 0) {
      const remain = t.replaceIntervalKm - usedKm;
      alerts.push({
        id: `alert_tire_km_${t.id}`,
        vehicleId: t.vehicleId,
        callsign: t.callsign,
        plateNumber: t.plateNumber,
        category: 'tire_mileage_due',
        title: `ยางครบระยะกิโลเมตร · ${t.position} (${t.callsign})`,
        detail:
          remain <= 0
            ? `ใช้งานแล้ว ${usedKm.toLocaleString('th-TH')} กม. (เกินกำหนด ${t.replaceIntervalKm.toLocaleString('th-TH')} กม.)`
            : `เหลืออีก ${remain.toLocaleString('th-TH')} กม. ครบกำหนดเปลี่ยนยาง`,
        severity: remain <= 0 ? 'overdue' : 'upcoming',
      });
    }

    const instDays = diffDaysFromToday(t.installedDate);
    if (instDays !== null) {
      const ageDays = Math.abs(instDays);
      const maxDays = Math.round((t.maxAgeYears || 4) * 365);
      if (ageDays >= maxDays - 45) {
        const yearsUsed = (ageDays / 365).toFixed(1);
        alerts.push({
          id: `alert_tire_age_${t.id}`,
          vehicleId: t.vehicleId,
          callsign: t.callsign,
          plateNumber: t.plateNumber,
          category: 'tire_age_due',
          title: `อายุยางใกล้ครบกำหนด · ${t.position} (${t.callsign})`,
          detail: `ติดตั้งเมื่อ ${t.installedDate} (ใช้งานมา ${yearsUsed} ปี / เกณฑ์ ${t.maxAgeYears} ปี)`,
          severity: ageDays >= maxDays ? 'overdue' : 'upcoming',
        });
      }
    }
  }

  // Open vehicle repairs
  for (const r of repairs) {
    if (r.category !== 'vehicle') continue;
    if (r.status === 'pending' || r.status === 'external_repair') {
      alerts.push({
        id: `alert_rep_${r.id}`,
        vehicleId: '',
        callsign: r.assetName,
        plateNumber: r.locationOrPlate || '-',
        category: 'repair_pending',
        title: `งานแจ้งซ่อมรถ ${r.docNumber} (${r.assetName})`,
        detail: `${r.status === 'external_repair' ? 'ส่งซ่อมภายนอก' : 'รอรับเรื่องซ่อม'} · ${r.issueDescription}`,
        severity: r.status === 'pending' ? 'urgent' : 'upcoming',
      });
    }
  }

  const order = { overdue: 0, urgent: 1, upcoming: 2 };
  return alerts.sort((a, b) => order[a.severity] - order[b.severity]);
}

export function computeFuelMetricsForLogs(logs: FuelLogRecord[]): FuelLogRecord[] {
  const byVehicle: Record<string, FuelLogRecord[]> = {};
  for (const l of logs) {
    if (!byVehicle[l.vehicleId]) byVehicle[l.vehicleId] = [];
    byVehicle[l.vehicleId].push(l);
  }

  const enrichedMap: Record<string, FuelLogRecord> = {};
  Object.values(byVehicle).forEach((list) => {
    const sorted = [...list].sort(
      (a, b) => a.fuelDate.localeCompare(b.fuelDate) || a.mileage - b.mileage
    );
    sorted.forEach((item, idx) => {
      if (idx === 0) {
        enrichedMap[item.id] = item;
        return;
      }
      const prev = sorted[idx - 1];
      const distanceKm = item.mileage > prev.mileage ? item.mileage - prev.mileage : item.distanceKm;
      const kmPerLiter =
        distanceKm && item.liters > 0
          ? Number((distanceKm / item.liters).toFixed(2))
          : item.kmPerLiter;
      enrichedMap[item.id] = {
        ...item,
        previousMileage: prev.mileage,
        distanceKm,
        kmPerLiter,
      };
    });
  });

  return logs.map((l) => enrichedMap[l.id] || l);
}

export async function compressVehicleImageFile(file: File, maxDim = 900, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('ไม่สามารถประมวลผลรูปภาพได้'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const out = canvas.toDataURL('image/jpeg', quality);
        resolve(out);
      };
      img.onerror = () => reject(new Error('ไฟล์รูปภาพไม่ถูกต้อง'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('ไม่สามารถอ่านไฟล์ได้'));
    reader.readAsDataURL(file);
  });
}

export function cleanDocumentsMap<T extends Record<string, unknown>>(obj: T): T | undefined {
  const cleaned: Record<string, unknown> = {};
  Object.entries(obj).forEach(([k, v]) => {
    if (typeof v === 'string') {
      const trimmed = v.trim();
      if (trimmed) cleaned[k] = trimmed;
    } else if (v !== undefined && v !== null) {
      cleaned[k] = v;
    }
  });
  return Object.keys(cleaned).length > 0 ? (cleaned as T) : undefined;
}

export function buildFoundationStarterVehicles(actorId: string): Vehicle[] {
  const futureTax = addMonthsIso(new Date().toISOString().slice(0, 10), 6);
  const nearExpiry = addMonthsIso(new Date().toISOString().slice(0, 10), 1);
  return [
    {
      id: `veh_sample_als_${Date.now()}`,
      orgId: ORG_ID,
      vehicleNo: 'RK-ALS-01',
      callsign: 'กู้ชีพ 401',
      plateNumber: 'กข 1669 สมุทรปราการ',
      vehicleType: 'รถพยาบาล ALS',
      brand: 'Toyota',
      model: 'Commuter High Roof',
      year: 2023,
      vin: 'JTFSX22P00610401',
      engineNumber: '1GD-4018821',
      color: 'ขาว-แดง-น้ำเงิน',
      mileage: 48200,
      station: 'สำนักงานใหญ่มูลนิธิร่วมกุศลสมุทรปราการ',
      parkingSpot: 'ช่องจอดฉุกเฉิน 1 (หน้าศูนย์ 1669)',
      driverName: 'นายสมชาย ใจดี',
      crewNames: 'ทีมกู้ชีพ ALS เวรที่ 1',
      status: 'ready',
      gpsLat: 13.5993,
      gpsLng: 100.5968,
      gpsSpeedKmh: 0,
      gpsUpdatedAt: new Date().toISOString(),
      pmIntervalKm: 10000,
      nextPmMileage: 50000,
      nextPmDate: futureTax,
      documents: {
        registrationDoc: 'รย.12-00401',
        insurancePolicyNo: 'INS-ALS-2569-01',
        insuranceProvider: 'ทิพยประกันภัย',
        insuranceExpiry: futureTax,
        prbNo: 'PRB-401-69',
        prbExpiry: futureTax,
        taxExpiry: nearExpiry,
        annualInspectionExpiry: futureTax,
      },
      createdBy: actorId,
    },
    {
      id: `veh_sample_bls_${Date.now() + 1}`,
      orgId: ORG_ID,
      vehicleNo: 'RK-BLS-02',
      callsign: 'กู้ชีพ 402',
      plateNumber: 'ขค 4020 สมุทรปราการ',
      vehicleType: 'รถพยาบาล BLS',
      brand: 'Toyota',
      model: 'Commuter',
      year: 2022,
      mileage: 64150,
      station: 'จุดจอดรถกู้ชีพ เขตบางปู',
      parkingSpot: 'จุดบริการบางปู ช่อง 2',
      driverName: 'นายวิชัย สายบุญ',
      crewNames: 'ทีมกู้ชีพ BLS บางปู',
      status: 'on_mission',
      gpsLat: 13.5482,
      gpsLng: 100.6425,
      gpsSpeedKmh: 58,
      gpsUpdatedAt: new Date().toISOString(),
      pmIntervalKm: 10000,
      nextPmMileage: 65000,
      nextPmDate: futureTax,
      documents: {
        insuranceExpiry: futureTax,
        prbExpiry: futureTax,
        taxExpiry: futureTax,
        annualInspectionExpiry: nearExpiry,
      },
      createdBy: actorId,
    },
    {
      id: `veh_sample_rescue_${Date.now() + 2}`,
      orgId: ORG_ID,
      vehicleNo: 'RK-RSC-03',
      callsign: 'ร่วมกุศล กู้ภัย 01',
      plateNumber: 'ผก 1109 สมุทรปราการ',
      vehicleType: 'รถกู้ภัย',
      brand: 'Isuzu',
      model: 'D-Max 4x4 Rescue',
      year: 2021,
      mileage: 79400,
      station: 'จุดจอดรถกู้ภัย พระประแดง',
      parkingSpot: 'โรงจอดรถตัดถ่าง พระประแดง',
      driverName: 'นายอนันต์ พิทักษ์ชน',
      crewNames: 'ชุดกู้ภัยเครื่องตัดถ่าง',
      status: 'ready',
      gpsLat: 13.6587,
      gpsLng: 100.5335,
      gpsSpeedKmh: 0,
      gpsUpdatedAt: new Date().toISOString(),
      pmIntervalKm: 10000,
      nextPmMileage: 80000,
      nextPmDate: futureTax,
      documents: {
        insuranceExpiry: futureTax,
        prbExpiry: nearExpiry,
        taxExpiry: futureTax,
        annualInspectionExpiry: futureTax,
      },
      createdBy: actorId,
    },
  ];
}
