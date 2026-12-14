import QRCode from 'qrcode';
import {
  IncomingConfidentiality,
  IncomingDocumentCategory,
  IncomingPriority,
  IncomingTrackingStatus,
  RegistryDocument,
} from '../types/eoffice';
import { ORG_ID } from './seedData';

export const INCOMING_CHANNELS: { group: string; items: string[] }[] = [
  {
    group: 'เอกสารกระดาษ',
    items: ['หนังสือราชการ', 'หนังสือภายนอก', 'หนังสือเชิญ'],
  },
  {
    group: 'เอกสารอิเล็กทรอนิกส์',
    items: ['E-mail', 'PDF', 'LINE Official', 'เว็บไซต์', 'ระบบ e-Office'],
  },
];

export const ALL_INCOMING_CHANNELS: string[] = INCOMING_CHANNELS.flatMap((g) => g.items);

export const INCOMING_CATEGORIES: Record<IncomingDocumentCategory, string[]> = {
  ภายนอก: [
    'หนังสือราชการ',
    'หนังสือเอกชน',
    'หนังสือเชิญประชุม',
    'หนังสือขอความอนุเคราะห์',
    'หนังสือขอรับบริจาค',
  ],
  ภายใน: ['บันทึกข้อความ', 'รายงานผล', 'คำสั่ง', 'ประกาศ'],
};

export const INCOMING_PRIORITIES: IncomingPriority[] = [
  'ปกติ',
  'ด่วน',
  'ด่วนมาก',
  'ด่วนที่สุด',
];

export const INCOMING_CONFIDENTIALITIES: IncomingConfidentiality[] = [
  'ปกติ',
  'ลับ',
  'ลับมาก',
  'ลับที่สุด',
];

export const INCOMING_WORKFLOW_STEPS: { step: number; label: string; shortLabel: string }[] = [
  { step: 1, label: 'รับหนังสือ', shortLabel: 'รับหนังสือ' },
  { step: 2, label: 'ลงทะเบียนรับ', shortLabel: 'ลงทะเบียน' },
  { step: 3, label: 'สแกนเอกสาร', shortLabel: 'สแกน/แนบไฟล์' },
  { step: 4, label: 'นำเสนอผู้บริหาร', shortLabel: 'เสนอผู้บริหาร' },
  { step: 5, label: 'สั่งการ', shortLabel: 'สั่งการ' },
  { step: 6, label: 'ส่งต่อหน่วยงานรับผิดชอบ', shortLabel: 'ส่งต่อฝ่าย' },
  { step: 7, label: 'ดำเนินการ', shortLabel: 'ดำเนินการ' },
  { step: 8, label: 'ปิดงาน', shortLabel: 'ปิดงาน' },
];

export const INCOMING_TRACKING_STATUSES: IncomingTrackingStatus[] = [
  'รับเรื่องแล้ว',
  'อยู่ระหว่างดำเนินการ',
  'รอข้อมูลเพิ่มเติม',
  'รายงานผลแล้ว',
  'ปิดงานแล้ว',
];

export const EXECUTIVE_INSTRUCTION_PRESETS: string[] = [
  'เพื่อทราบ',
  'เพื่อพิจารณา',
  'เพื่อดำเนินการ',
  'เพื่อประสานงาน',
  'เพื่อรายงานผล',
];

export const FOUNDATION_RESPONSIBLE_DEPTS: string[] = [
  'ฝ่ายกู้ชีพ',
  'ฝ่ายกู้ภัย',
  'ฝ่ายสาธารณกุศล',
  'งานธุรการและสารบรรณ',
  'ฝ่ายบริหารจัดการ',
  'ฝ่ายการเงินและบัญชี',
  'ฝ่ายประชาสัมพันธ์และรับบริจาค',
];

export const ACCEPTED_ATTACHMENT_TYPES =
  '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png';

export const CONFIGURABLE_MAX_SIZE_OPTIONS_KB: { kb: number; label: string }[] = [
  { kb: 250, label: '250 KB (ประหยัดพื้นที่ Cloud)' },
  { kb: 500, label: '500 KB (มาตรฐานแนะนำ)' },
  { kb: 700, label: '700 KB (สูงสุดสำหรับ Cloud Sync)' },
];

export const PRIORITY_STYLE_MAP: Record<
  IncomingPriority,
  { text: string; bg: string; border: string }
> = {
  ปกติ: { text: 'text-slate-700', bg: 'bg-slate-100', border: 'border-slate-200' },
  ด่วน: { text: 'text-amber-800', bg: 'bg-amber-50', border: 'border-amber-200' },
  ด่วนมาก: { text: 'text-orange-800', bg: 'bg-orange-50', border: 'border-orange-300' },
  ด่วนที่สุด: { text: 'text-red-800', bg: 'bg-red-50', border: 'border-red-300' },
};

export const STATUS_STYLE_MAP: Record<
  IncomingTrackingStatus,
  { text: string; bg: string; border: string }
> = {
  รับเรื่องแล้ว: { text: 'text-blue-900', bg: 'bg-blue-50', border: 'border-blue-200' },
  อยู่ระหว่างดำเนินการ: { text: 'text-amber-800', bg: 'bg-amber-50', border: 'border-amber-200' },
  รอข้อมูลเพิ่มเติม: { text: 'text-orange-800', bg: 'bg-orange-50', border: 'border-orange-200' },
  รายงานผลแล้ว: { text: 'text-indigo-800', bg: 'bg-indigo-50', border: 'border-indigo-200' },
  ปิดงานแล้ว: { text: 'text-emerald-800', bg: 'bg-emerald-50', border: 'border-emerald-200' },
};

export function generateNextIncomingDocNumber(
  docs: RegistryDocument[],
  date = new Date()
): string {
  const beYear = String(date.getFullYear() + 543);
  const prefix = `รก.สป/รับ/${beYear}/`;
  let maxSeq = 0;

  for (const d of docs) {
    const num = (d.docNumber || '').trim();
    if (num.startsWith(prefix)) {
      const seq = parseInt(num.slice(prefix.length), 10);
      if (!Number.isNaN(seq) && seq > maxSeq) {
        maxSeq = seq;
      }
    } else {
      const match = num.match(new RegExp(`${beYear}/(\\d+)$`));
      if (match) {
        const seq = parseInt(match[1], 10);
        if (!Number.isNaN(seq) && seq > maxSeq) maxSeq = seq;
      }
    }
  }
  return `${prefix}${String(maxSeq + 1).padStart(4, '0')}`;
}

export function normalizeIncomingStatus(doc: RegistryDocument): IncomingTrackingStatus {
  if (doc.trackingStatus) return doc.trackingStatus;
  if (doc.closedAt || (doc.workflowStep || 0) >= 8) return 'ปิดงานแล้ว';
  if ((doc.workflowStep || 0) >= 6) return 'อยู่ระหว่างดำเนินการ';
  return 'รับเรื่องแล้ว';
}

export function normalizeWorkflowStep(doc: RegistryDocument): number {
  if (doc.workflowStep && doc.workflowStep >= 1 && doc.workflowStep <= 8) {
    return doc.workflowStep;
  }
  if (doc.trackingStatus === 'ปิดงานแล้ว' || doc.closedAt) return 8;
  if (doc.trackingStatus === 'รายงานผลแล้ว') return 7;
  if (doc.assignedDept || doc.assignedToName) return 6;
  if (doc.instructionText || doc.executiveSignature) return 5;
  if (doc.attachmentName) return 3;
  return 2;
}

export function getIncomingDueState(
  doc: RegistryDocument,
  todayIso = new Date().toISOString().slice(0, 10)
): 'closed' | 'overdue' | 'due_soon' | 'normal' | 'no_due' {
  const status = normalizeIncomingStatus(doc);
  if (status === 'ปิดงานแล้ว') return 'closed';
  if (!doc.dueDate) return 'no_due';

  const todayMs = new Date(`${todayIso}T00:00:00`).getTime();
  const dueMs = new Date(`${doc.dueDate}T00:00:00`).getTime();
  if (Number.isNaN(dueMs)) return 'no_due';

  const diffDays = Math.ceil((dueMs - todayMs) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return 'overdue';
  if (diffDays <= 3) return 'due_soon';
  return 'normal';
}

export function getDaysRemainingText(
  doc: RegistryDocument,
  todayIso = new Date().toISOString().slice(0, 10)
): string {
  const status = normalizeIncomingStatus(doc);
  if (status === 'ปิดงานแล้ว') return 'ปิดงานแล้ว';
  if (!doc.dueDate) return 'ไม่ระบุกำหนด';
  const todayMs = new Date(`${todayIso}T00:00:00`).getTime();
  const dueMs = new Date(`${doc.dueDate}T00:00:00`).getTime();
  if (Number.isNaN(dueMs)) return 'ไม่ระบุกำหนด';
  const diffDays = Math.ceil((dueMs - todayMs) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return `เกินกำหนด ${Math.abs(diffDays)} วัน`;
  if (diffDays === 0) return 'ครบกำหนดวันนี้';
  return `เหลืออีก ${diffDays} วัน`;
}

export function getTurnaroundDurationLabel(doc: RegistryDocument): string {
  if (!doc.docDate) return '-';
  const start = new Date(`${doc.docDate}T${doc.receiveTime || '08:30'}:00`);
  const end = doc.closedAt ? new Date(doc.closedAt) : new Date();
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return '-';
  const diffHours = Math.max(0, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60)));
  const days = Math.floor(diffHours / 24);
  const hours = diffHours % 24;
  if (days === 0) return `${hours || 1} ชม.`;
  return `${days} วัน ${hours} ชม.`;
}

export function buildIncomingQrUrl(docId: string): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://eoffice.ruamkuson.org';
  return `${origin}/?incomingDocId=${encodeURIComponent(docId)}`;
}

export async function generateIncomingQrDataUrl(url: string): Promise<string> {
  return QRCode.toDataURL(url, {
    width: 240,
    margin: 2,
    color: { dark: '#0F2744', light: '#FFFFFF' },
  });
}

export async function compressImageFileIfNeeded(
  file: File,
  maxBytes: number
): Promise<{ dataUrl: string; sizeKb: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('ไม่สามารถอ่านไฟล์รูปภาพได้'));
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      if (file.size <= maxBytes) {
        resolve({ dataUrl: rawUrl, sizeKb: Math.max(1, Math.round(file.size / 1024)) });
        return;
      }
      const img = new Image();
      img.onerror = () => resolve({ dataUrl: rawUrl, sizeKb: Math.round(file.size / 1024) });
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 1400;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ dataUrl: rawUrl, sizeKb: Math.round(file.size / 1024) });
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.72);
        const approxBytes = Math.round((compressed.length * 3) / 4);
        resolve({ dataUrl: compressed, sizeKb: Math.max(1, Math.round(approxBytes / 1024)) });
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

export async function extractClientOcrText(file: File): Promise<string> {
  try {
    const lowerName = file.name.toLowerCase();
    const baseKeywords = file.name
      .replace(/\.[^.]+$/, '')
      .replace(/[_\-]+/g, ' ')
      .trim();

    if (file.type === 'application/pdf' || lowerName.endsWith('.pdf')) {
      const buf = await file.arrayBuffer();
      const decoder = new TextDecoder('utf-8', { fatal: false });
      const rawText = decoder.decode(buf.slice(0, 350000));
      const parenthesized = Array.from(rawText.matchAll(/\(([^()\\]{3,160})\)/g))
        .map((m) => m[1].trim())
        .filter((s) => /[A-Za-z0-9\u0E00-\u0E7F]{2,}/.test(s));
      const unique = Array.from(new Set(parenthesized)).slice(0, 120);
      if (unique.length > 0) {
        return `${baseKeywords}\n${unique.join(' ')}`.slice(0, 8000);
      }
      return `เอกสาร PDF: ${baseKeywords} (${Math.round(file.size / 1024)} KB)`;
    }

    if (file.type.startsWith('text/') || lowerName.endsWith('.txt') || lowerName.endsWith('.csv')) {
      const txt = await file.text();
      return txt.slice(0, 8000);
    }

    return `ไฟล์เอกสารสแกน/แนบ: ${baseKeywords} · ประเภท ${file.type || 'เอกสาร'}`;
  } catch {
    return file.name;
  }
}

export function buildNotificationDispatchLinks(
  doc: RegistryDocument,
  eventLabel: string
): { mailtoHref: string; lineHref: string; summaryText: string } {
  const qrUrl = buildIncomingQrUrl(doc.id);
  const summaryLines = [
    `[e-Office มูลนิธิร่วมกุศลสมุทรปราการ] ${eventLabel}`,
    `เลขรับ: ${doc.docNumber}`,
    `เรื่อง: ${doc.subject}`,
    `จากหน่วยงาน: ${doc.fromOrg}`,
    `ความสำคัญ: ${doc.priority || 'ปกติ'} · ความลับ: ${doc.confidentiality || 'ปกติ'}`,
    doc.assignedDept || doc.assignedToName
      ? `ผู้รับผิดชอบ: ${doc.assignedDept || ''} ${doc.assignedToName || ''}`.trim()
      : '',
    doc.dueDate ? `กำหนดแล้วเสร็จ: ${doc.dueDate}` : '',
    doc.instructionText ? `คำสั่งการ: ${doc.instructionText}` : '',
    `ลิงก์เอกสาร: ${qrUrl}`,
  ].filter(Boolean);

  const summaryText = summaryLines.join('\n');
  const mailSubject = encodeURIComponent(`[หนังสือรับ ${doc.docNumber}] ${doc.subject}`);
  const mailBody = encodeURIComponent(summaryText);
  const lineHref = `https://line.me/R/msg/text/?${encodeURIComponent(summaryText)}`;

  return {
    mailtoHref: `mailto:?subject=${mailSubject}&body=${mailBody}`,
    lineHref,
    summaryText,
  };
}

export function buildStarterSampleIncomingDocs(createdBy: string): RegistryDocument[] {
  const now = new Date();
  const beYear = now.getFullYear() + 543;
  const isoToday = now.toISOString().slice(0, 10);
  const addDaysIso = (days: number) => {
    const d = new Date(now.getTime() + days * 86400000);
    return d.toISOString().slice(0, 10);
  };

  return [
    {
      id: `inc_sample_${Date.now()}_1`,
      orgId: ORG_ID,
      docNumber: `รก.สป/รับ/${beYear}/0001`,
      docDate: addDaysIso(-5),
      receiveTime: '09:15',
      sourceDocNo: `สป 0018.2/ว 4120`,
      sourceDocDate: addDaysIso(-6),
      documentCategory: 'ภายนอก',
      documentSubType: 'หนังสือราชการ',
      receiveChannel: 'หนังสือราชการ',
      priority: 'ด่วนมาก',
      confidentiality: 'ปกติ',
      fromOrg: 'สำนักงานสาธารณสุขจังหวัดสมุทรปราการ',
      senderName: 'กลุ่มงานการแพทย์ฉุกเฉิน (สพฉ. จังหวัด)',
      toOrg: 'มูลนิธิร่วมกุศลสมุทรปราการ',
      subject: 'ขอความร่วมมือจัดทีมกู้ชีพ ALS/BLS ร่วมซ้อมแผนอุบัติเหตุหมู่ประจำปี',
      detail: 'ขอให้มูลนิธิฯ จัดส่งรถพยาบาลฉุกเฉินและเจ้าหน้าที่กู้ชีพเข้าร่วมซ้อมแผนรับมืออุบัติเหตุทางถนน ณ อำเภอเมืองสมุทรปราการ',
      handlerName: 'นางสาวณัฐชยา สารบรรณ',
      ocrText: 'ซ้อมแผนอุบัติเหตุหมู่ สพฉ สมุทรปราการ รถพยาบาล ALS BLS กู้ชีพ 1669',
      workflowStep: 6,
      trackingStatus: 'อยู่ระหว่างดำเนินการ',
      assignedDept: 'ฝ่ายกู้ชีพ',
      assignedToName: 'หัวหน้าชุดปฏิบัติการกู้ชีพ 1669',
      dueDate: addDaysIso(2),
      instructionType: 'เพื่อดำเนินการ',
      instructionText: 'มอบฝ่ายกู้ชีพจัดเตรียมรถพยาบาล ALS 1 คัน พร้อมเจ้าหน้าที่ 3 นาย รายงานผลก่อนกำหนด',
      createdBy,
    },
    {
      id: `inc_sample_${Date.now()}_2`,
      orgId: ORG_ID,
      docNumber: `รก.สป/รับ/${beYear}/0002`,
      docDate: addDaysIso(-10),
      receiveTime: '13:40',
      sourceDocNo: `กท.ปภ.042/891`,
      sourceDocDate: addDaysIso(-11),
      documentCategory: 'ภายนอก',
      documentSubType: 'หนังสือขอความอนุเคราะห์',
      receiveChannel: 'E-mail',
      priority: 'ด่วนที่สุด',
      confidentiality: 'ปกติ',
      fromOrg: 'สำนักงานป้องกันและบรรเทาสาธารณภัยจังหวัดสมุทรปราการ',
      senderName: 'ฝ่ายป้องกันและปฏิบัติการ',
      toOrg: 'มูลนิธิร่วมกุศลสมุทรปราการ',
      subject: 'ประสานข้อมูลการช่วยเหลือผู้ประสบอัคคีภัยและอุปกรณ์กู้ภัยทางน้ำ',
      detail: 'ขอให้สรุปรายงานยอดการสงเคราะห์และบัญชีความพร้อมเรือกู้ภัยประจำไตรมาสส่งกลับ ปภ.จังหวัด',
      handlerName: 'นางสาวณัฐชยา สารบรรณ',
      ocrText: 'ปภ สมุทรปราการ อัคคีภัย เรือกู้ภัย อุปกรณ์กู้ภัยทางน้ำ รายงานผล',
      workflowStep: 4,
      trackingStatus: 'รับเรื่องแล้ว',
      assignedDept: 'ฝ่ายกู้ภัย',
      dueDate: addDaysIso(-1),
      createdBy,
    },
    {
      id: `inc_sample_${Date.now()}_3`,
      orgId: ORG_ID,
      docNumber: `รก.สป/รับ/${beYear}/0003`,
      docDate: isoToday,
      receiveTime: '10:30',
      sourceDocNo: 'บมจ.รพ.เอกชน/2569-18',
      sourceDocDate: isoToday,
      documentCategory: 'ภายนอก',
      documentSubType: 'หนังสือเชิญประชุม',
      receiveChannel: 'PDF',
      priority: 'ปกติ',
      confidentiality: 'ปกติ',
      fromOrg: 'เครือข่ายโรงพยาบาลจังหวัดสมุทรปราการ',
      senderName: 'ศูนย์ประสานงานส่งต่อผู้ป่วย',
      toOrg: 'มูลนิธิร่วมกุศลสมุทรปราการ',
      subject: 'ขอเชิญเข้าร่วมประชุมหารือแนวทางส่งต่อผู้ป่วยฉุกเฉินและผู้ยากไร้',
      detail: 'เชิญผู้จัดการมูลนิธิฯ หรือผู้แทนเข้าร่วมประชุมเครือข่ายส่งต่อผู้ป่วยประจำเดือน',
      handlerName: 'นางสาวณัฐชยา สารบรรณ',
      ocrText: 'ประชุมเครือข่ายส่งต่อผู้ป่วยฉุกเฉิน ผู้ยากไร้ โรงพยาบาลสมุทรปราการ',
      workflowStep: 8,
      trackingStatus: 'ปิดงานแล้ว',
      assignedDept: 'ฝ่ายสาธารณกุศล',
      assignedToName: 'เจ้าหน้าที่ประสานงานเครือข่าย',
      dueDate: addDaysIso(5),
      instructionType: 'เพื่อทราบ',
      instructionText: 'รับทราบและมอบฝ่ายสาธารณกุศลเข้าร่วมประชุมตามวันเวลาดังกล่าว',
      actionResultNote: 'ประสานยืนยันรายชื่อผู้เข้าร่วมประชุมเรียบร้อยแล้ว',
      closedAt: new Date().toISOString(),
      closedBy: 'นางสาวศาตพร ภูมิโคกรักษ์',
      createdBy,
    },
  ];
}
