import QRCode from 'qrcode';
import { ORG_ID } from './seedData';
import {
  InventoryItem,
  MedicalAcquisitionMethod,
  MedicalMaintenanceTier,
  MedicalOperationalStatus,
} from '../types/eoffice';

export interface MedicalCategoryDef {
  category: string;
  subTypes: string[];
  defaultUnit: string;
  defaultUsefulLifeYears: number;
  defaultBatteryMonths: number;
  defaultPmDays: number;
}

export const MEDICAL_CATEGORY_CATALOG: MedicalCategoryDef[] = [
  {
    category: '1. อุปกรณ์ช่วยทางเดินหายใจและให้ออกซิเจน',
    subTypes: [
      'ถังออกซิเจนหลักและสำรอง (Oxygen Cylinder)',
      'เครื่องปรับอัตราการไหลของออกซิเจน (Flowmeter / Regulator)',
      'หน้ากากให้ออกซิเจน (Simple Face Mask / Oxygen Mask)',
      'หน้ากากออกซิเจนชนิดมีถุงลม (Non-Rebreather Mask)',
      'สายให้ออกซิเจนทางจมูก (Nasal Cannula)',
      'ถุงลมช่วยหายใจ (BVM) - ผู้ใหญ่',
      'ถุงลมช่วยหายใจ (BVM) - เด็ก',
      'ถุงลมช่วยหายใจ (BVM) - ทารก',
      'เครื่องช่วยหายใจ (Ventilator)',
      'อุปกรณ์เปิดทางเดินหายใจทางปาก (OPA) หลายขนาด',
      'อุปกรณ์เปิดทางเดินหายใจทางจมูก (NPA) หลายขนาด',
      'เครื่องดูดเสมหะแบบพกพา (Portable Suction Unit)',
      'สายดูดเสมหะ (Suction Catheter)',
    ],
    defaultUnit: 'ชุด',
    defaultUsefulLifeYears: 7,
    defaultBatteryMonths: 18,
    defaultPmDays: 180,
  },
  {
    category: '2. อุปกรณ์ช่วยชีวิตและติดตามสัญญาณชีพ',
    subTypes: [
      'เครื่อง AED (Automated External Defibrillator)',
      'เครื่องกระตุกหัวใจ (Defibrillator)',
      'เครื่องติดตามสัญญาณชีพอัตโนมัติ (Automatic Vital Signs Monitor)',
      'เครื่องวัดความดันโลหิต (Sphygmomanometer) พร้อมผ้าพันแขนหลายขนาด',
      'เครื่องวัดออกซิเจนปลายนิ้ว (Pulse Oximeter)',
      'เครื่องตรวจระดับน้ำตาลในเลือด (Glucometer)',
      'เครื่องวัดอุณหภูมิร่างกาย (Thermometer)',
      'หูฟังทางการแพทย์ (Stethoscope)',
      'นาฬิกาจับชีพจร / นาฬิกาจับเวลาเข็มวินาที',
    ],
    defaultUnit: 'เครื่อง',
    defaultUsefulLifeYears: 6,
    defaultBatteryMonths: 24,
    defaultPmDays: 180,
  },
  {
    category: '3. อุปกรณ์ดามและเคลื่อนย้ายผู้ป่วย',
    subTypes: [
      'เปลนอนรถพยาบาล (Ambulance Stretcher)',
      'เก้าอี้เคลื่อนย้ายผู้ป่วย (Stair Chair)',
      'เปลตัก (Scoop Stretcher)',
      'กระดานรองหลังยาว (Long Spine Board)',
      'ชุดตรึงศีรษะ (Head Immobilizer)',
      'ปลอกคอแข็ง (Cervical Collar) หลายขนาด',
      'เปลผ้า / เปลสนาม (Canvas Stretcher)',
      'เปลกระเช้า (Basket Stretcher)',
      'แผ่นสไลด์เคลื่อนย้ายผู้ป่วย (Transfer Board / Slide Board)',
      'สายรัดตรึงร่างกาย (Restraint Straps)',
      'ผ้าห่มเคลื่อนย้ายผู้ป่วยพื้นที่จำกัด (Rescue Sheet)',
      'เฝือกดามแขน-ขา (SAM Splint)',
      'เฝือกลม (Air Splint)',
      'เฝือกสูญญากาศ (Vacuum Splint / Vacuum Mattress)',
      'เฝือกดามต้นขา (Traction Splint)',
      'ผ้าคล้องแขน (Arm Sling)',
    ],
    defaultUnit: 'ชุด',
    defaultUsefulLifeYears: 7,
    defaultBatteryMonths: 0,
    defaultPmDays: 365,
  },
  {
    category: '4. อุปกรณ์ทำแผลและห้ามเลือด',
    subTypes: [
      'ผ้าก๊อซปราศจากเชื้อ (Sterile Gauze)',
      'ผ้าพันแผลชนิดม้วน (Roller Bandage)',
      'พลาสเตอร์ปิดแผล (Adhesive Plaster)',
      'ผ้าสามเหลี่ยม (Triangular Bandage)',
      'ผ้าห่มกันหนาว / ผ้าห่มฉุกเฉิน (Emergency Blanket)',
      'สายรัดห้ามเลือด (Tourniquet)',
      'ผ้าปิดแผลขนาดใหญ่ (Trauma Dressing)',
    ],
    defaultUnit: 'ชุด',
    defaultUsefulLifeYears: 3,
    defaultBatteryMonths: 0,
    defaultPmDays: 180,
  },
  {
    category: '5. อุปกรณ์ป้องกันการติดเชื้อ (PPE)',
    subTypes: [
      'ถุงมือทางการแพทย์ (Medical Gloves)',
      'หน้ากากอนามัย / N95',
      'Face Shield (หน้ากากป้องกันใบหน้า)',
      'แว่นตาป้องกันสารคัดหลั่ง (Safety Goggles)',
      'ชุดกาวน์ป้องกันสารคัดหลั่ง',
      'ถุงขยะติดเชื้อ (Infectious Waste Bag)',
    ],
    defaultUnit: 'กล่อง/ชุด',
    defaultUsefulLifeYears: 2,
    defaultBatteryMonths: 0,
    defaultPmDays: 180,
  },
  {
    category: '6. ยาพื้นฐานในระบบ BLS (ตามแนวทาง สพฉ.)',
    subTypes: [
      'ออกซิเจนทางการแพทย์ (Medical Oxygen)',
      'น้ำตาลกลูโคสชนิดเจล (Oral Glucose Gel)',
      'Aspirin (สำหรับผู้ป่วยสงสัยกล้ามเนื้อหัวใจขาดเลือด ตามข้อบ่งชี้)',
      'ยา Epinephrine Auto-Injector (เฉพาะหน่วยที่ได้รับอนุญาต)',
    ],
    defaultUnit: 'ชุด',
    defaultUsefulLifeYears: 2,
    defaultBatteryMonths: 0,
    defaultPmDays: 90,
  },
  {
    category: '7. ชุดช่วยคลอดฉุกเฉิน',
    subTypes: [
      'ชุดทำคลอดปราศจากเชื้อ (Sterile Delivery Kit)',
      'สายหนีบสายสะดือ (Umbilical Cord Clamp)',
      'ผ้าห่อตัวทารก (Infant Blanket)',
    ],
    defaultUnit: 'ชุด',
    defaultUsefulLifeYears: 3,
    defaultBatteryMonths: 0,
    defaultPmDays: 180,
  },
  {
    category: '8. อุปกรณ์สื่อสารและเวชระเบียนฉุกเฉิน',
    subTypes: [
      'วิทยุสื่อสาร (Two-Way Radio / เครื่องรับส่งสัญญาณ)',
      'โทรศัพท์มือถือประจำหน่วย / รถกู้ชีพ',
      'อุปกรณ์ GPS นำทาง',
      'แบบบันทึกเวชระเบียนฉุกเฉิน',
    ],
    defaultUnit: 'เครื่อง',
    defaultUsefulLifeYears: 5,
    defaultBatteryMonths: 18,
    defaultPmDays: 365,
  },
];

export const MEDICAL_OPERATIONAL_STATUSES: MedicalOperationalStatus[] = [
  'ใช้งานปกติ',
  'ส่งซ่อม',
  'ชำรุด',
  'พักใช้งาน',
  'จำหน่ายออก',
];

export const MEDICAL_ACQUISITION_METHODS: MedicalAcquisitionMethod[] = [
  'จัดซื้อ',
  'รับบริจาค',
  'โอนย้าย',
];

export const MAINTENANCE_CHECK_TEMPLATES: Record<
  MedicalMaintenanceTier,
  { title: string; logType: 'ตรวจความพร้อม' | 'PM' | 'Calibration' | 'เปลี่ยนอะไหล่/แบตเตอรี่'; items: string[] }
> = {
  daily: {
    title: 'ตรวจประจำวัน (Daily Check)',
    logType: 'ตรวจความพร้อม',
    items: [
      'ความพร้อมใช้งานตัวเครื่องและปุ่มควบคุม',
      'ระดับแบตเตอรี่ / แหล่งจ่ายไฟสำรอง',
      'อุปกรณ์ประกอบครบชุด (สาย/Pad/หน้ากาก/ท่อต่อ)',
      'ความสะอาดและฆ่าเชื้อหลังปฏิบัติงาน',
    ],
  },
  monthly: {
    title: 'ตรวจประจำเดือน (Monthly Check)',
    logType: 'Calibration',
    items: [
      'ตรวจสอบสถานะการสอบเทียบความแม่นยำ (Calibration)',
      'การทดสอบการทำงานเต็มระบบ (Functional Self-Test)',
      'ตรวจสอบอายุการใช้งานและแรงดันแบตเตอรี่',
    ],
  },
  annual: {
    title: 'บำรุงรักษาประจำปี (Annual PM & Calibration)',
    logType: 'PM',
    items: [
      'บำรุงรักษาเชิงป้องกันประจำปี (Preventive Maintenance)',
      'สอบเทียบมาตรฐานเครื่องมือแพทย์โดยวิศวกร/ห้องปฏิบัติการ',
      'เปลี่ยนอะไหล่สิ้นเปลือง / แบตเตอรี่ / แผ่นนำไฟฟ้าตามรอบ',
    ],
  },
};

export type MedicalAlertType =
  | 'calibration'
  | 'pm'
  | 'warranty'
  | 'license'
  | 'battery'
  | 'end_of_life';

export const MEDICAL_ALERT_META: Record<
  MedicalAlertType,
  { label: string; shortLabel: string; actionHint: string }
> = {
  calibration: {
    label: 'ครบกำหนดสอบเทียบเครื่องมือ',
    shortLabel: 'สอบเทียบ',
    actionHint: 'นัดหมายสอบเทียบ (Calibration)',
  },
  pm: {
    label: 'ครบกำหนดบำรุงรักษาประจำปี (PM)',
    shortLabel: 'PM ประจำปี',
    actionHint: 'ดำเนินการตรวจบำรุงรักษา (PM)',
  },
  warranty: {
    label: 'ใกล้หมด / หมดอายุรับประกัน',
    shortLabel: 'หมดประกัน',
    actionHint: 'ตรวจสอบสัญญาซ่อมบำรุง/ต่อประกัน',
  },
  license: {
    label: 'ใบอนุญาตเครื่องมือแพทย์ใกล้หมดอายุ',
    shortLabel: 'ใบอนุญาต อย.',
    actionHint: 'ต่ออายุเอกสารอนุญาตเครื่องมือแพทย์',
  },
  battery: {
    label: 'แบตเตอรี่ใกล้ครบกำหนดเปลี่ยน / เสื่อมสภาพ',
    shortLabel: 'แบตเตอรี่',
    actionHint: 'ตรวจเช็กหรือเปลี่ยนแบตเตอรี่ชุดใหม่',
  },
  end_of_life: {
    label: 'ครบอายุการใช้งานครุภัณฑ์',
    shortLabel: 'อายุครุภัณฑ์',
    actionHint: 'ประเมินสภาพเพื่อซ่อมใหญ่หรือจำหน่ายออก',
  },
};

export interface MedicalAlertRecord {
  id: string;
  asset: InventoryItem;
  alertType: MedicalAlertType;
  dueDate: string;
  daysRemaining: number;
  severity: 'overdue' | 'urgent' | 'upcoming';
}

export function addMonthsIso(dateIso: string, months: number): string {
  if (!dateIso || months <= 0) return '';
  const d = new Date(`${dateIso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  d.setMonth(d.getMonth() + months);
  return d.toISOString().slice(0, 10);
}

export function addYearsIso(dateIso: string, years: number): string {
  if (!dateIso || years <= 0) return '';
  const d = new Date(`${dateIso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  d.setFullYear(d.getFullYear() + years);
  return d.toISOString().slice(0, 10);
}

export function addDaysIso(dateIso: string, days: number): string {
  if (!dateIso || days <= 0) return '';
  const d = new Date(`${dateIso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function diffDaysFromToday(targetIso: string): number | null {
  if (!targetIso) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${targetIso}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function computeMedicalAlerts(
  items: InventoryItem[],
  leadDays = 45
): MedicalAlertRecord[] {
  const alerts: MedicalAlertRecord[] = [];

  for (const asset of items) {
    if (asset.operationalStatus === 'จำหน่ายออก') continue;

    const checks: { type: MedicalAlertType; date: string }[] = [
      { type: 'calibration', date: asset.nextCalibrationDate || '' },
      { type: 'pm', date: asset.nextPmDate || '' },
      { type: 'warranty', date: asset.warrantyExpiryDate || '' },
      { type: 'license', date: asset.licenseExpiryDate || '' },
      {
        type: 'battery',
        date:
          asset.batteryReplacedDate && asset.batteryLifespanMonths
            ? addMonthsIso(asset.batteryReplacedDate, asset.batteryLifespanMonths)
            : '',
      },
      {
        type: 'end_of_life',
        date:
          asset.receivedDate && asset.usefulLifeYears
            ? addYearsIso(asset.receivedDate, asset.usefulLifeYears)
            : '',
      },
    ];

    for (const chk of checks) {
      if (!chk.date) continue;
      const days = diffDaysFromToday(chk.date);
      if (days === null || days > leadDays) continue;
      alerts.push({
        id: `${asset.id}_${chk.type}`,
        asset,
        alertType: chk.type,
        dueDate: chk.date,
        daysRemaining: days,
        severity: days <= 0 ? 'overdue' : days <= 14 ? 'urgent' : 'upcoming',
      });
    }
  }

  return alerts.sort((a, b) => a.daysRemaining - b.daysRemaining);
}

export function buildAssetQrUrl(assetId: string): string {
  if (typeof window === 'undefined') {
    return `?medAssetId=${encodeURIComponent(assetId)}`;
  }
  const url = new URL(window.location.origin + window.location.pathname);
  url.searchParams.set('medAssetId', assetId);
  return url.toString();
}

export async function generateQrDataUrl(text: string): Promise<string> {
  return QRCode.toDataURL(text, {
    width: 320,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#0F2744',
      light: '#FFFFFF',
    },
  });
}

export async function generateQrSvgString(text: string): Promise<string> {
  return QRCode.toString(text, {
    type: 'svg',
    width: 140,
    margin: 1,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#0F2744',
      light: '#FFFFFF',
    },
  });
}

export async function resizeImageToDataUrl(
  file: File,
  maxDimension = 720,
  quality = 0.78
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('ไม่สามารถอ่านไฟล์รูปภาพได้'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('ไฟล์รูปภาพไม่ถูกต้อง'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', quality);
        resolve(compressed);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function buildStarterMedicalAssets(createdBy: string): InventoryItem[] {
  const today = new Date();
  const isoOffset = (days: number) => {
    const d = new Date(today);
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  };

  return [
    {
      id: 'med_rk_001',
      orgId: ORG_ID,
      code: 'RK-MED-001',
      registryNumber: 'ครภ.พ.68-001',
      name: 'เครื่องกระตุกหัวใจไฟฟ้าอัตโนมัติ (AED)',
      category: '2. อุปกรณ์ช่วยชีวิตและติดตามสัญญาณชีพ',
      subType: 'เครื่อง AED (Automated External Defibrillator)',
      brand: 'Zoll',
      model: 'AED Plus',
      serialNumber: 'ZOLL-SP-2025-001',
      unit: 'เครื่อง',
      totalStock: 1,
      availableStock: 1,
      condition: 'พร้อมใช้งาน',
      operationalStatus: 'ใช้งานปกติ',
      location: 'รถพยาบาล ALS',
      receivedDate: '2024-03-15',
      acquisitionMethod: 'จัดซื้อ',
      refDocNumber: 'PO-67/041',
      costPrice: 78500,
      vendorOrDonor: 'บริษัท เมดิคอล ซัพพลาย ไทย จำกัด',
      responsibleDept: 'ฝ่ายปฏิบัติการกู้ชีพ EMS',
      installLocation: 'ประจำรถพยาบาลกู้ชีพขั้นสูง',
      assignedVehicleCallsign: 'ร่วมกุศล 401',
      custodianName: 'นายกริชพิพัฒน์ สลับทอง',
      pmCycleDays: 180,
      nextPmDate: isoOffset(18),
      nextCalibrationDate: isoOffset(25),
      warrantyExpiryDate: isoOffset(120),
      licenseExpiryDate: isoOffset(210),
      batteryReplacedDate: isoOffset(-690),
      batteryLifespanMonths: 24,
      usefulLifeYears: 8,
      notes: 'ติดตั้งพร้อม Pad ผู้ใหญ่และเด็ก 1 ชุด',
      createdBy,
    },
    {
      id: 'med_rk_002',
      orgId: ORG_ID,
      code: 'RK-MED-002',
      registryNumber: 'ครภ.พ.68-002',
      name: 'เครื่องดูดเสมหะไฟฟ้าแบบพกพา',
      category: '1. อุปกรณ์ช่วยทางเดินหายใจและให้ออกซิเจน',
      subType: 'เครื่องดูดเสมหะแบบพกพา (Portable Suction Unit)',
      brand: 'Laerdal',
      model: 'LCSU 4 (800ml)',
      serialNumber: 'LRD-SU-2025-014',
      unit: 'เครื่อง',
      totalStock: 1,
      availableStock: 1,
      condition: 'พร้อมใช้งาน',
      operationalStatus: 'ใช้งานปกติ',
      location: 'รถพยาบาล BLS',
      receivedDate: '2024-06-10',
      acquisitionMethod: 'จัดซื้อ',
      refDocNumber: 'PO-67/088',
      costPrice: 32900,
      vendorOrDonor: 'บริษัท สยามเมดเทค จำกัด',
      responsibleDept: 'ฝ่ายปฏิบัติการกู้ชีพ EMS',
      installLocation: 'ประจำรถพยาบาลกู้ชีพขั้นพื้นฐาน',
      assignedVehicleCallsign: 'ร่วมกุศล 402',
      custodianName: 'เจ้าหน้าที่เวรกู้ชีพ ประจำรถ 402',
      pmCycleDays: 180,
      nextPmDate: isoOffset(42),
      nextCalibrationDate: isoOffset(10),
      warrantyExpiryDate: isoOffset(300),
      licenseExpiryDate: isoOffset(420),
      batteryReplacedDate: isoOffset(-510),
      batteryLifespanMonths: 18,
      usefulLifeYears: 5,
      notes: 'ตรวจสอบขวดเก็บเสมหะและท่อดูดหลังใช้งานทุกเคส',
      createdBy,
    },
    {
      id: 'med_rk_003',
      orgId: ORG_ID,
      code: 'RK-MED-003',
      registryNumber: 'ครภ.พ.68-003',
      name: 'เครื่องวัดออกซิเจนปลายนิ้วและชีพจร',
      category: '2. อุปกรณ์ช่วยชีวิตและติดตามสัญญาณชีพ',
      subType: 'เครื่องวัดออกซิเจนปลายนิ้ว (Pulse Oximeter)',
      brand: 'Nonin',
      model: 'Onyx Vantage 9590',
      serialNumber: 'NON-PO-2024-092',
      unit: 'เครื่อง',
      totalStock: 3,
      availableStock: 3,
      condition: 'พร้อมใช้งาน',
      operationalStatus: 'ใช้งานปกติ',
      location: 'คลังอุปกรณ์การแพทย์ (ศูนย์วิทยุฯ)',
      receivedDate: '2023-08-01',
      acquisitionMethod: 'รับบริจาค',
      refDocNumber: 'DN-66/019',
      costPrice: 11500,
      vendorOrDonor: 'ห้างหุ้นส่วนจำกัด สมุทรปราการรวมใจ',
      responsibleDept: 'ศูนย์สั่งการและคลังเวชภัณฑ์',
      installLocation: 'ตู้เก็บอุปกรณ์กู้ชีพ ศูนย์ปฏิบัติการมูลนิธิฯ',
      custodianName: 'นางสาวศาตพร ภูมิโคกรักษ์',
      pmCycleDays: 180,
      nextPmDate: isoOffset(-3),
      nextCalibrationDate: isoOffset(14),
      warrantyExpiryDate: isoOffset(-15),
      licenseExpiryDate: isoOffset(30),
      batteryReplacedDate: isoOffset(-120),
      batteryLifespanMonths: 12,
      usefulLifeYears: 5,
      notes: 'พร้อมกระเป๋าพกพาและสายคล้องคอ',
      createdBy,
    },
    {
      id: 'med_rk_004',
      orgId: ORG_ID,
      code: 'RK-MED-004',
      registryNumber: 'ครภ.พ.68-004',
      name: 'ชุดถังออกซิเจนทางการแพทย์ พร้อมเกจ์และโฟลว์มิเตอร์',
      category: '1. อุปกรณ์ช่วยทางเดินหายใจและให้ออกซิเจน',
      subType: 'ถังออกซิเจนหลักและสำรอง (Oxygen Cylinder)',
      brand: 'Luxfer',
      model: 'Aluminum D-Cylinder 415L',
      serialNumber: 'LUX-O2-2024-311',
      unit: 'ชุด',
      totalStock: 4,
      availableStock: 4,
      condition: 'พร้อมใช้งาน',
      operationalStatus: 'ใช้งานปกติ',
      location: 'ห้องปฐมพยาบาล / คลังสำรอง',
      receivedDate: '2024-01-20',
      acquisitionMethod: 'จัดซื้อ',
      refDocNumber: 'PO-67/012',
      costPrice: 9800,
      vendorOrDonor: 'บริษัท ไทยแก๊สเมดิคอล จำกัด',
      responsibleDept: 'ฝ่ายปฏิบัติการกู้ชีพ EMS',
      installLocation: 'ชั้นวางถังออกซิเจน ห้องปฐมพยาบาลมูลนิธิฯ',
      custodianName: 'เจ้าหน้าที่คลังเวชภัณฑ์',
      pmCycleDays: 180,
      nextPmDate: isoOffset(90),
      nextCalibrationDate: isoOffset(180),
      warrantyExpiryDate: isoOffset(240),
      licenseExpiryDate: isoOffset(400),
      usefulLifeYears: 10,
      notes: 'ความดันมาตรฐาน >= 1,500 PSI ก่อนออกปฏิบัติการ',
      createdBy,
    },
    {
      id: 'med_rk_005',
      orgId: ORG_ID,
      code: 'RK-MED-005',
      registryNumber: 'ครภ.พ.68-005',
      name: 'กระดานรองหลังผู้ป่วยฉุกเฉิน (Spine Board)',
      category: '3. อุปกรณ์ดามและเคลื่อนย้ายผู้ป่วย',
      subType: 'กระดานรองหลังยาว (Long Spine Board)',
      brand: 'Ferno',
      model: 'Millennia X-Ray Translucent',
      serialNumber: 'FER-SB-2023-077',
      unit: 'ชุด',
      totalStock: 2,
      availableStock: 2,
      condition: 'พร้อมใช้งาน',
      operationalStatus: 'ใช้งานปกติ',
      location: 'รถกู้ภัย / คลังเคลื่อนย้ายผู้ป่วย',
      receivedDate: '2023-05-05',
      acquisitionMethod: 'โอนย้าย',
      refDocNumber: 'TR-66/004',
      costPrice: 14500,
      vendorOrDonor: 'สำนักงานป้องกันและบรรเทาสาธารณภัยจังหวัด',
      responsibleDept: 'ฝ่ายกู้ภัยและเคลื่อนย้ายผู้บาดเจ็บ',
      installLocation: 'รถพยาบาล / รถกู้ภัยประจำจุด',
      assignedVehicleCallsign: 'ร่วมกุศล 403',
      custodianName: 'หัวหน้าชุดปฏิบัติการกู้ภัย',
      pmCycleDays: 365,
      nextPmDate: isoOffset(28),
      usefulLifeYears: 7,
      notes: 'มาพร้อมสายรัดตัว Spider Strap และ Head Immobilizer',
      createdBy,
    },
  ];
}
