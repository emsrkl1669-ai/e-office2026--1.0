import QRCode from 'qrcode';
import { ORG_ID } from './seedData';
import {
  EquipmentLoanStatus,
  InventoryItem,
  KitchenEquipmentCategory,
  KitchenMaintenanceStatus,
  KitchenMaintenanceUrgency,
  KitchenOperationalStatus,
  KitchenStockGroup,
  KitchenStockItem,
  LoanChecklistEntry,
} from '../types/eoffice';

export const KITCHEN_CATEGORY_CATALOG: Record<KitchenEquipmentCategory, string[]> = {
  เครื่องครัวไฟฟ้า: [
    'เตาแก๊ส',
    'เตาไฟฟ้า',
    'เตาแม่เหล็กไฟฟ้า',
    'หม้อหุงข้าวไฟฟ้า',
    'กระทะไฟฟ้า',
    'ตู้อบ',
    'เครื่องทำน้ำร้อน / กาต้มน้ำ',
    'อื่นๆ',
  ],
  เครื่องทำความเย็น: ['ตู้เย็น', 'ตู้แช่', 'ตู้ทำน้ำเย็น', 'อื่นๆ'],
  อุปกรณ์ประกอบอาหาร: ['หม้อ', 'กระทะ', 'ซึ้งนึ่ง', 'เขียง', 'มีด', 'ทัพพี / ตะหลิว', 'อื่นๆ'],
  อุปกรณ์โรงทาน: ['โต๊ะ', 'เก้าอี้', 'เต็นท์', 'ถังน้ำ', 'ถาดอาหาร', 'ช้อน ส้อม', 'อื่นๆ'],
  อุปกรณ์จัดกิจกรรม: ['ชุดเครื่องครัวสนาม', 'ชุดภาชนะ', 'ตู้ลำโพง', 'เครื่องปั่นไฟ', 'อื่นๆ'],
};

export const KITCHEN_CATEGORIES = Object.keys(
  KITCHEN_CATEGORY_CATALOG
) as KitchenEquipmentCategory[];

export const KITCHEN_OPERATIONAL_STATUSES: KitchenOperationalStatus[] = [
  'พร้อมใช้งาน',
  'ถูกยืม',
  'อยู่ระหว่างซ่อม',
  'ชำรุด',
  'รอจำหน่าย',
  'สูญหาย',
];

export const KITCHEN_STATUS_STYLE: Record<
  KitchenOperationalStatus,
  { label: string; textClass: string; dotClass: string }
> = {
  พร้อมใช้งาน: { label: 'พร้อมใช้งาน', textClass: 'text-emerald-700', dotClass: 'bg-emerald-600' },
  ถูกยืม: { label: 'ถูกยืม', textClass: 'text-blue-700', dotClass: 'bg-blue-600' },
  อยู่ระหว่างซ่อม: {
    label: 'อยู่ระหว่างซ่อม',
    textClass: 'text-amber-700',
    dotClass: 'bg-amber-600',
  },
  ชำรุด: { label: 'ชำรุด', textClass: 'text-red-700', dotClass: 'bg-red-600' },
  รอจำหน่าย: { label: 'รอจำหน่าย', textClass: 'text-slate-600', dotClass: 'bg-slate-500' },
  สูญหาย: { label: 'สูญหาย', textClass: 'text-rose-800', dotClass: 'bg-rose-700' },
};

export const KITCHEN_MAINTENANCE_STATUSES: KitchenMaintenanceStatus[] = [
  'รอรับเรื่อง',
  'ดำเนินการ',
  'ส่งซ่อม',
  'ซ่อมเสร็จ',
  'ปิดงาน',
];

export const KITCHEN_MAINTENANCE_URGENCIES: KitchenMaintenanceUrgency[] = [
  'ปกติ',
  'เร่งด่วน',
  'ฉุกเฉิน',
];

export const KITCHEN_STOCK_SUBTYPES: Record<KitchenStockGroup, string[]> = {
  ภาชนะ: ['จาน', 'ชาม', 'แก้วน้ำ', 'ถาดอาหาร', 'ช้อน', 'ส้อม', 'อื่นๆ'],
  วัสดุสิ้นเปลือง: ['น้ำยาล้างจาน', 'ถุงขยะ', 'ถุงมือ', 'กระดาษเช็ดมือ', 'แก๊สหุงต้ม', 'อื่นๆ'],
};

export const KITCHEN_LOAN_STATUS_META: Record<
  EquipmentLoanStatus,
  { label: string; shortLabel: string; stepIndex: number; textClass: string }
> = {
  pending_supervisor: {
    label: 'ขั้นที่ 1/4: รอหัวหน้าฝ่ายพิจารณา',
    shortLabel: 'รอหัวหน้าฝ่าย',
    stepIndex: 1,
    textClass: 'text-amber-700',
  },
  pending_manager: {
    label: 'ขั้นที่ 2/4: รอผู้ดูแลพัสดุ/ผู้จัดการอนุมัติ',
    shortLabel: 'รอผู้ดูแลพัสดุอนุมัติ',
    stepIndex: 2,
    textClass: 'text-indigo-700',
  },
  approved: {
    label: 'ขั้นที่ 3/4: อนุมัติแล้ว รอตรวจสภาพและจ่ายอุปกรณ์',
    shortLabel: 'รอจ่ายอุปกรณ์',
    stepIndex: 3,
    textClass: 'text-blue-700',
  },
  borrowed: {
    label: 'ขั้นที่ 4/4: จ่ายอุปกรณ์แล้ว (กำลังถูกยืม)',
    shortLabel: 'กำลังยืม',
    stepIndex: 4,
    textClass: 'text-blue-800',
  },
  returned: {
    label: 'ตรวจรับคืนแล้ว',
    shortLabel: 'คืนแล้ว',
    stepIndex: 5,
    textClass: 'text-emerald-700',
  },
  rejected: {
    label: 'ไม่อนุมัติ / ยกเลิกคำขอ',
    shortLabel: 'ไม่อนุมัติ',
    stepIndex: 0,
    textClass: 'text-red-700',
  },
};

export const KITCHEN_PRE_BORROW_LABELS = [
  'ตรวจความสะอาดและสุขอนามัยของอุปกรณ์ก่อนส่งมอบ',
  'ตรวจสภาพสายไฟ / ปลั๊กไฟ / หัวปรับแก๊ส / โครงสร้างปลอดภัย',
  'ตรวจนับจำนวนและอุปกรณ์ประกอบ (ฝา, สาย, ขาตั้ง) ครบถ้วน',
  'ถ่ายภาพ / แนบหลักฐานสภาพอุปกรณ์ก่อนยืมเรียบร้อย',
];

export const KITCHEN_POST_RETURN_LABELS = [
  'ตรวจความสะอาดหลังใช้งานและล้างเก็บเข้าที่เรียบร้อย',
  'ตรวจสภาพการใช้งาน ความสมบูรณ์ ไม่มีรอยแตกหักหรือเสียหาย',
  'ตรวจนับจำนวนคืนครบถ้วนตรงตามรายการที่เบิกยืม',
  'บันทึกภาพหลังคืนและตรวจสอบความเสียหาย (ถ้ามี)',
];

export function createDefaultChecklist(labels: string[], defaultChecked = true): LoanChecklistEntry[] {
  return labels.map((label) => ({
    label,
    checked: defaultChecked,
    remark: '',
  }));
}

export function normalizeKitchenStatus(item: InventoryItem): KitchenOperationalStatus {
  const op = item.operationalStatus;
  if (
    op === 'พร้อมใช้งาน' ||
    op === 'ถูกยืม' ||
    op === 'อยู่ระหว่างซ่อม' ||
    op === 'ชำรุด' ||
    op === 'รอจำหน่าย' ||
    op === 'สูญหาย'
  ) {
    return op;
  }
  if (op === 'ส่งซ่อม') return 'อยู่ระหว่างซ่อม';
  if (op === 'จำหน่ายออก') return 'รอจำหน่าย';
  if (item.availableStock < item.totalStock && item.availableStock === 0) return 'ถูกยืม';
  return 'พร้อมใช้งาน';
}

export function buildKitchenAssetQrUrl(assetId: string): string {
  if (typeof window === 'undefined') return `?kitchenAssetId=${encodeURIComponent(assetId)}`;
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}?kitchenAssetId=${encodeURIComponent(assetId)}`;
}

export async function generateKitchenQrDataUrl(text: string): Promise<string> {
  return QRCode.toDataURL(text, {
    width: 240,
    margin: 1,
    color: {
      dark: '#0F2744',
      light: '#FFFFFF',
    },
  });
}

export function compressKitchenImageFile(
  file: File,
  maxDim = 720,
  quality = 0.68
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('ไม่สามารถประมวลผลรูปภาพได้'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('ไฟล์รูปภาพไม่ถูกต้อง'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('ไม่สามารถอ่านไฟล์รูปภาพได้'));
    reader.readAsDataURL(file);
  });
}

export function buildStarterKitchenAssets(createdBy: string): InventoryItem[] {
  const now = new Date().toISOString();
  const today = now.slice(0, 10);
  return [
    {
      id: `kit_asset_${Date.now()}_01`,
      orgId: ORG_ID,
      code: 'RK-KIT-001',
      registryNumber: 'คร.ครัว-69/001',
      name: 'เตาแก๊สหัวคู่แรงดันสูง สแตนเลส KB-5',
      category: 'เครื่องครัวไฟฟ้า',
      subType: 'เตาแก๊ส',
      brand: 'Lucky Flame',
      model: 'KB-5 Dual Pro',
      serialNumber: 'LF-KB5-2026-001',
      unit: 'ชุด',
      totalStock: 4,
      availableStock: 4,
      condition: 'พร้อมใช้งาน',
      operationalStatus: 'พร้อมใช้งาน',
      location: 'โรงครัวกลาง มูลนิธิร่วมกุศลฯ',
      receivedDate: today,
      acquisitionMethod: 'จัดซื้อ',
      costPrice: 4800,
      vendorOrDonor: 'หจก. สมุทรปราการเครื่องครัว',
      custodianName: 'นางสาวศาตพร ภูมิโคกรักษ์',
      usefulLifeYears: 5,
      notes: 'ใช้ประกอบอาหารโรงทานและกิจกรรมสาธารณกุศล',
      createdBy,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `kit_asset_${Date.now()}_02`,
      orgId: ORG_ID,
      code: 'RK-KIT-002',
      registryNumber: 'คร.ครัว-69/002',
      name: 'หม้อหุงข้าวไฟฟ้าขนาดใหญ่ 10 ลิตร',
      category: 'เครื่องครัวไฟฟ้า',
      subType: 'หม้อหุงข้าวไฟฟ้า',
      brand: 'Sharp',
      model: 'KSH-D1010',
      serialNumber: 'SH-1010-8824',
      unit: 'ใบ',
      totalStock: 6,
      availableStock: 6,
      condition: 'พร้อมใช้งาน',
      operationalStatus: 'พร้อมใช้งาน',
      location: 'ห้องเก็บอุปกรณ์ครัว 1',
      receivedDate: today,
      acquisitionMethod: 'รับบริจาค',
      costPrice: 3600,
      vendorOrDonor: 'คณะผู้มีจิตศรัทธา จ.สมุทรปราการ',
      custodianName: 'หัวหน้าฝ่ายโรงทานและสวัสดิการ',
      usefulLifeYears: 4,
      createdBy,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `kit_asset_${Date.now()}_03`,
      orgId: ORG_ID,
      code: 'RK-KIT-003',
      registryNumber: 'คร.ครัว-69/003',
      name: 'ตู้แช่แข็งฝากระจกสไลด์ 12 คิว',
      category: 'เครื่องทำความเย็น',
      subType: 'ตู้แช่',
      brand: 'Sanden Intercool',
      model: 'SCF-0365',
      serialNumber: 'SD-0365-9910',
      unit: 'เครื่อง',
      totalStock: 2,
      availableStock: 2,
      condition: 'พร้อมใช้งาน',
      operationalStatus: 'พร้อมใช้งาน',
      location: 'โซนเตรียมวัตถุดิบ โรงครัวกลาง',
      receivedDate: today,
      acquisitionMethod: 'จัดซื้อ',
      costPrice: 14900,
      vendorOrDonor: 'บจก. สยามคูลลิ่ง ซัพพลาย',
      custodianName: 'ผู้ดูแลพัสดุโรงครัว',
      usefulLifeYears: 7,
      createdBy,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `kit_asset_${Date.now()}_04`,
      orgId: ORG_ID,
      code: 'RK-KIT-004',
      registryNumber: 'คร.ครัว-69/004',
      name: 'หม้อก๋วยเตี๋ยว/หม้อต้มซุปสแตนเลส เบอร์ 50',
      category: 'อุปกรณ์ประกอบอาหาร',
      subType: 'หม้อ',
      brand: 'Zebra หัวม้าลาย',
      model: 'PRO-50CM',
      unit: 'ใบ',
      totalStock: 8,
      availableStock: 8,
      condition: 'พร้อมใช้งาน',
      operationalStatus: 'พร้อมใช้งาน',
      location: 'ชั้นวางหม้อ-กระทะ โรงครัวกลาง',
      receivedDate: today,
      acquisitionMethod: 'จัดซื้อ',
      costPrice: 2450,
      vendorOrDonor: 'ร้านไทยรุ่งเครื่องครัว',
      custodianName: 'ผู้ดูแลพัสดุโรงครัว',
      usefulLifeYears: 8,
      createdBy,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `kit_asset_${Date.now()}_05`,
      orgId: ORG_ID,
      code: 'RK-KIT-005',
      registryNumber: 'คร.ครัว-69/005',
      name: 'เต็นท์ผ้าใบพับได้ 3x3 เมตร พร้อมโครงเหล็กหนา',
      category: 'อุปกรณ์โรงทาน',
      subType: 'เต็นท์',
      brand: 'K2 Heavy Frame',
      model: '3X3-BLUE',
      unit: 'หลัง',
      totalStock: 10,
      availableStock: 10,
      condition: 'พร้อมใช้งาน',
      operationalStatus: 'พร้อมใช้งาน',
      location: 'โกดังอุปกรณ์กิจกรรมและโรงทาน',
      receivedDate: today,
      acquisitionMethod: 'รับบริจาค',
      costPrice: 3200,
      vendorOrDonor: 'ชมรมอาสากู้ชีพสมุทรปราการ',
      custodianName: 'ฝ่ายจัดกิจกรรมสาธารณกุศล',
      usefulLifeYears: 5,
      createdBy,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `kit_asset_${Date.now()}_06`,
      orgId: ORG_ID,
      code: 'RK-KIT-006',
      registryNumber: 'คร.ครัว-69/006',
      name: 'ชุดเครื่องปั่นไฟเบนซินพกพา 3.5 kW สำหรับโรงครัวสนาม',
      category: 'อุปกรณ์จัดกิจกรรม',
      subType: 'เครื่องปั่นไฟ',
      brand: 'Honda',
      model: 'EG3500CX',
      serialNumber: 'HD-3500-7712',
      unit: 'เครื่อง',
      totalStock: 2,
      availableStock: 2,
      condition: 'พร้อมใช้งาน',
      operationalStatus: 'พร้อมใช้งาน',
      location: 'ห้องเครื่องมือสนับสนุนภารกิจ',
      receivedDate: today,
      acquisitionMethod: 'จัดซื้อ',
      costPrice: 22500,
      vendorOrDonor: 'บจก. สยามพาวเวอร์ทูลส์',
      custodianName: 'หัวหน้าชุดสนับสนุนภาคสนาม',
      usefulLifeYears: 7,
      createdBy,
      createdAt: now,
      updatedAt: now,
    },
  ];
}

export function buildStarterKitchenStock(createdBy: string): KitchenStockItem[] {
  const now = new Date().toISOString();
  const today = now.slice(0, 10);
  return [
    {
      id: `kit_stk_${Date.now()}_01`,
      orgId: ORG_ID,
      code: 'KS-101',
      name: 'จานเมลามีน 9 นิ้ว สีขาวงาช้าง',
      stockGroup: 'ภาชนะ',
      subType: 'จาน',
      unit: 'ใบ',
      currentStock: 240,
      minStock: 80,
      totalReceived: 240,
      totalIssued: 0,
      unitCost: 35,
      storageLocation: 'ตู้ภาชนะโรงทาน A1',
      lastTxnDate: today,
      createdBy,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `kit_stk_${Date.now()}_02`,
      orgId: ORG_ID,
      code: 'KS-102',
      name: 'ชามเมลามีน 7 นิ้ว สำหรับข้าวต้ม/ก๋วยเตี๋ยว',
      stockGroup: 'ภาชนะ',
      subType: 'ชาม',
      unit: 'ใบ',
      currentStock: 180,
      minStock: 60,
      totalReceived: 180,
      totalIssued: 0,
      unitCost: 32,
      storageLocation: 'ตู้ภาชนะโรงทาน A2',
      lastTxnDate: today,
      createdBy,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `kit_stk_${Date.now()}_03`,
      orgId: ORG_ID,
      code: 'KS-103',
      name: 'ช้อน-ส้อมสแตนเลสหนา (คู่)',
      stockGroup: 'ภาชนะ',
      subType: 'ช้อน',
      unit: 'คู่',
      currentStock: 300,
      minStock: 100,
      totalReceived: 300,
      totalIssued: 0,
      unitCost: 18,
      storageLocation: 'กล่องจัดชุดโรงทาน B1',
      lastTxnDate: today,
      createdBy,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `kit_stk_${Date.now()}_04`,
      orgId: ORG_ID,
      code: 'KS-201',
      name: 'น้ำยาล้างจานแกลลอน 3,600 มล.',
      stockGroup: 'วัสดุสิ้นเปลือง',
      subType: 'น้ำยาล้างจาน',
      unit: 'แกลลอน',
      currentStock: 14,
      minStock: 6,
      totalReceived: 14,
      totalIssued: 0,
      unitCost: 145,
      storageLocation: 'ชั้นวัสดุทำความสะอาด',
      lastTxnDate: today,
      createdBy,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `kit_stk_${Date.now()}_05`,
      orgId: ORG_ID,
      code: 'KS-202',
      name: 'ถุงขยะดำขนาด 30x40 นิ้ว (แพ็ค 20 ใบ)',
      stockGroup: 'วัสดุสิ้นเปลือง',
      subType: 'ถุงขยะ',
      unit: 'แพ็ค',
      currentStock: 25,
      minStock: 10,
      totalReceived: 25,
      totalIssued: 0,
      unitCost: 65,
      storageLocation: 'ชั้นวัสดุสิ้นเปลือง',
      lastTxnDate: today,
      createdBy,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: `kit_stk_${Date.now()}_06`,
      orgId: ORG_ID,
      code: 'KS-203',
      name: 'ถังแก๊สหุงต้ม 15 กก. (เต็มถัง)',
      stockGroup: 'วัสดุสิ้นเปลือง',
      subType: 'แก๊สหุงต้ม',
      unit: 'ถัง',
      currentStock: 5,
      minStock: 2,
      totalReceived: 5,
      totalIssued: 0,
      unitCost: 423,
      storageLocation: 'จุดเก็บถังแก๊สนอกอาคาร',
      lastTxnDate: today,
      createdBy,
      createdAt: now,
      updatedAt: now,
    },
  ];
}
