import {
  AppSettings,
  FireReliefAttachment,
  InspectionCheckItem,
  PavilionAttachment,
  StaffMember,
  StandardVehicleType,
} from '../types/eoffice';
import { DEFAULT_PIN_SEED_HASH } from '../utils/crypto';

export const ORG_ID = 'ruamkuson_samutprakan';
export const FOUNDATION_NAME = 'มูลนิธิร่วมกุศลสมุทรปราการ';
export const FOUNDATION_LOGO_PATH =
  '/assets/aistudio/1734847510450__1_-Photoroom_ca75eb46_ca75eb46.png';
export const ADMIN_BOOTSTRAP_EMAIL = 'emsrkl1669@gmail.com';
export const MANAGER_NAME = 'นางสาวศาตพร ภูมิโคกรักษ์';
export const MANAGER_POSITION = 'ผู้จัดการมูลนิธิร่วมกุศลสมุทรปราการ';

export const DEFAULT_APP_SETTINGS: AppSettings = {
  id: `settings_${ORG_ID}`,
  orgId: ORG_ID,
  leaveApprovalSteps: ['supervisor', 'manager'],
  customVehicleTypes: [],
  updatedBy: 'system',
};

export const SEED_STAFF: StaffMember[] = [
  {
    id: 'staff_01',
    orgId: ORG_ID,
    employeeCode: 'ADM0001',
    citizenId: '1100000000001',
    prefix: 'นาย',
    firstName: 'กริชพิพัฒน์',
    lastName: 'สลับทอง',
    fullName: 'นายกริชพิพัฒน์ สลับทอง',
    gender: 'ชาย',
    birthDate: '1990-01-01',
    hireDate: '2024-01-01',
    email: ADMIN_BOOTSTRAP_EMAIL,
    phone: '02-000-1669',
    address: 'มูลนิธิร่วมกุศลสมุทรปราการ',
    emergencyContact: 'ศูนย์กู้ชีพ 1669',
    department: 'ฝ่ายบริหารและอำนวยการ',
    position: 'Admin / System Administrator',
    startDate: '2024-01-01',
    username: 'krisphipat.admin',
    role: 'Admin',
    rbacRole: 'SUPER_ADMIN',
    status: 'Active',
    rbacStatus: 'ACTIVE',
    pinHash: DEFAULT_PIN_SEED_HASH,
    createdBy: 'system',
  },
  {
    id: 'staff_02',
    orgId: ORG_ID,
    employeeCode: '2',
    citizenId: '1100000000002',
    prefix: 'นางสาว',
    firstName: 'ศาตพร',
    lastName: 'ภูมิโคกรักษ์',
    fullName: 'นางสาวศาตพร ภูมิโคกรักษ์',
    gender: 'หญิง',
    birthDate: '1988-05-15',
    hireDate: '2024-01-01',
    email: 'manager@ruamkuson-sp.org',
    phone: '02-000-1669',
    department: 'ฝ่ายบริหารและอำนวยการ',
    position: 'ผู้จัดการมูลนิธิร่วมกุศลสมุทรปราการ',
    startDate: '2024-01-01',
    username: 'sataporn.mgr',
    role: 'Manager',
    rbacRole: 'MANAGER',
    status: 'Active',
    rbacStatus: 'ACTIVE',
    pinHash: DEFAULT_PIN_SEED_HASH,
    createdBy: 'system',
  },
];

export const STANDARD_VEHICLE_TYPES: StandardVehicleType[] = [
  'ALS',
  'BLS',
  'FR',
  'RESCUE',
  'COMMAND',
  'MOTORLANCE',
  'WATER RESCUE',
];

export const VEHICLE_INSPECTION_TEMPLATE: Omit<InspectionCheckItem, 'status' | 'remark'>[] = [
  { no: 1, label: 'น้ำมันเครื่อง / น้ำยาหล่อเย็น / น้ำมันเบรก' },
  { no: 2, label: 'ระบบไฟหน้า ไฟท้าย ไฟเลี้ยว และไฟฉุกเฉิน (ไซเรน)' },
  { no: 3, label: 'สัญญาณเสียงไซเรนและระบบวิทยุสื่อสารประจำรถ' },
  { no: 4, label: 'สภาพยางรถยนต์ทั้ง 4 ล้อ และยางอะไหล่' },
  { no: 5, label: 'ระบบเบรก เบรกมือ และระบบช่วงล่าง' },
  { no: 6, label: 'แบตเตอรี่และระบบไฟฟ้าในห้องโดยสารผู้ป่วย' },
  { no: 7, label: 'ระบบปรับอากาศห้องคนขับและห้องผู้ป่วย' },
  { no: 8, label: 'ถังออกซิเจนหลักและออกซิเจนพกพา (แรงดันพร้อมใช้งาน)' },
  { no: 9, label: 'เครื่อง AED และอุปกรณ์ช่วยชีวิตขั้นพื้นฐาน/ขั้นสูง' },
  { no: 10, label: 'เปลพยาบาล (Stretcher), KED, Collar และอุปกรณ์ดามกระดูก' },
  { no: 11, label: 'ถังดับเพลิงประจำรถ และอุปกรณ์ตัดถ่าง/กู้ภัย (ถ้ามี)' },
  { no: 12, label: 'ความสะอาดภายใน-ภายนอกห้องโดยสารและการฆ่าเชื้อ' },
];

export const OFFICE_REPAIR_SUBCATEGORIES: string[] = [
  'เครื่องคอมพิวเตอร์ / โน้ตบุ๊ก',
  'เครื่องพิมพ์ (Printer) / สแกนเนอร์',
  'ระบบเครือข่าย / อินเทอร์เน็ต / Wi-Fi',
  'เครื่องปรับอากาศสำนักงาน',
  'โต๊ะ / เก้าอี้ / ตู้เอกสาร',
  'ระบบโทรศัพท์ / กล้องวงจรปิด',
];

export const BUILDING_REPAIR_SUBCATEGORIES: string[] = [
  'ระบบไฟฟ้า / แสงสว่าง',
  'ระบบประปา / ท่อน้ำ / สุขาภิบาล',
  'หลังคา / ฝ้าเพดาน / ผนัง',
  'ประตู / หน้าต่าง / มุ้งลวด',
  'ศาลาสวดอภิธรรม / ห้องครัว / ลานจอดรถ',
  'งานซ่อมบำรุงอาคารทั่วไป',
];

export const PAVILION_RULES: string[] = [
  '1. การขออนุญาตใช้ศาลาสวดอภิธรรมฟรีไม่มีค่าใช้จ่าย (มีบริการรับศพฟรี-บริการโลงฟรี)',
  '2. เจ้าภาพต้องมาเขียนขอใบอนุญาตด้วยตัวเองหรือเป็นญาติเท่านั้น พร้อมแนบสำเนาบัตรประชาชนผู้ยืมใช้ศาลาด้วยทุกครั้ง',
  '3. กรณียืมของใช้อุปกรณ์ครัวต่างๆ (ยืมให้เพียงพอต่อการใช้งาน) โปรดติดต่อเจ้าหน้าที่ธุรการตั้งแต่เวลา (08.00-16.00 น.) ทุกวัน ***ในการยืมภาชนะอุปกรณ์ครัวทุกครั้งต้องเขียนใบยืมที่ห้องธุรการ',
  '4. อุปกรณ์เครื่องครัวต่างๆ หลังใช้งานเสร็จโปรดทำความสะอาดทุกครั้ง เพื่อความสะอาดและสุขอนามัย',
  '5. ทำความสะอาดพื้นและห้องครัวทุกวัน หลังเลิกประกอบอาหาร',
  '6. ขยะของแต่ละวันเจ้าภาพต้องนำไปทิ้งถังขยะของมูลนิธิที่เตรียมไว้ให้ (อยู่บริเวณนอกรั้วด้านหลังมูลนิธิ)',
  '7. หลังเลิกประกอบอาหารต้องปิดวาล์วแก๊สทุกครั้ง เพื่อความปลอดภัย',
  '8. เมื่อแก๊สหมดถังเจ้าภาพต้องเป็นผู้เติมแก๊สเอง หากขัดข้องโปรดติดต่อเจ้าหน้าที่ธุรการ',
  '9. เจ้าภาพต้องเป็นผู้จัดหาแม่ครัวเองในการประกอบอาหาร รวมทั้งงานด้านอื่นๆ และในครัว',
  '10. การส่งคืนของใช้ และภาชนะอุปกรณ์ครัวต่างๆ ที่ใช้ในการประกอบอาหาร สามารถส่งคืนได้หลังจากเสร็จงานแล้ว โดยแจ้งให้เจ้าหน้าที่ธุรการทราบ (เพื่อตรวจนับส่งคืน ต้องมีใบยืม-คืนสิ่งของทุกครั้ง)',
  '11. ห้ามนำสิ่งของมึนเมาและยาเสพติด ห้ามเล่นการพนันการละเล่นที่ผิดกฎหมายเข้ามาภายในมูลนิธิโดยเด็ดขาด ***หากฝ่าฝืนมูลนิธิจะดำเนินคดีตามกฎหมายให้ถึงที่สุด',
  '12. น้ำ-ไฟโปรดปิดทุกครั้งหลังจากหยุดใช้งานแล้ว',
];

export const DEFAULT_PAVILION_ATTACHMENTS: PavilionAttachment[] = [
  {
    key: 'applicant_id_card',
    label: 'สำเนาบัตรประชาชนผู้ขอใช้ศาลา (พร้อมรับรองสำเนา)',
    required: true,
    verified: false,
  },
  {
    key: 'death_certificate',
    label: 'สำเนาใบมรณบัตร / หนังสือรับรองการตาย',
    required: true,
    verified: false,
  },
  {
    key: 'deceased_house_reg',
    label: 'สำเนาทะเบียนบ้านผู้เสียชีวิต (ถ้ามี)',
    required: false,
    verified: false,
  },
];

export const FIRE_RELIEF_DAMAGED_NOTES: string[] = [
  '1. สำเนาบัตรประชาชน 2 ฉบับ (รับรองสำเนา)',
  '2. สำเนาทะเบียนบ้าน 2 ฉบับ (รับรองสำเนา)',
];

export const FIRE_RELIEF_DECEASED_NOTES: string[] = [
  '1. สำเนาใบมรณบัตร (สำเนา) พร้อมฉบับจริง (ขอดู) รับรองสำเนา',
  '2. สำเนาบัตรประชาชน 2 ฉบับ (รับรองสำเนา)',
  '3. สำเนาทะเบียนบ้าน 2 ฉบับ (รับรองสำเนา)',
];

export const DEFAULT_FIRE_RELIEF_ATTACHMENTS: FireReliefAttachment[] = [
  {
    key: 'damaged_id_card',
    label: 'สำเนาบัตรประชาชน 2 ฉบับ (รับรองสำเนา)',
    caseGroup: 'damaged',
    required: true,
    verified: false,
  },
  {
    key: 'damaged_house_reg',
    label: 'สำเนาทะเบียนบ้าน 2 ฉบับ (รับรองสำเนา)',
    caseGroup: 'damaged',
    required: true,
    verified: false,
  },
  {
    key: 'deceased_cert',
    label: 'สำเนาใบมรณบัตร พร้อมฉบับจริง (ขอดู) รับรองสำเนา',
    caseGroup: 'deceased',
    required: false,
    verified: false,
  },
  {
    key: 'deceased_id_card',
    label: 'สำเนาบัตรประชาชนผู้เสียชีวิต/ทายาท 2 ฉบับ (รับรองสำเนา)',
    caseGroup: 'deceased',
    required: false,
    verified: false,
  },
  {
    key: 'deceased_house_reg',
    label: 'สำเนาทะเบียนบ้านกรณีเสียชีวิต 2 ฉบับ (รับรองสำเนา)',
    caseGroup: 'deceased',
    required: false,
    verified: false,
  },
];
