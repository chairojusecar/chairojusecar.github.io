// ข้อมูลร้านและรายการรถ แก้ไฟล์นี้ไฟล์เดียว หน้าเว็บจะเปลี่ยนตาม
// ช่องไหนเว้นว่างไว้ '' หน้าเว็บจะไม่แสดงช่องนั้น

const SHOP = {
  phone: '062-243-8965',
  // เบอร์ผู้ติดต่อแต่ละคน แสดงท้ายเว็บ
  people: [
    { name: 'คุณชัยโรจน์', phone: '062-243-8965' },
    { name: 'คุณซันม่า', phone: '082-268-2849' },
  ],
  line: '',      // ไลน์ไอดี เช่น '@xxxx'
  email: 'chaiyarot8965@icloud.com',
  address: '137/10 ม.5 ต.เกาะแต้ว อ.เมือง จ.สงขลา 90000',
  // ตำแหน่งบนแผนที่: ใส่ที่อยู่ หรือพิกัดจาก Google Maps เช่น '7.1234,100.5678' ซึ่งแม่นกว่า
  // วิธีดูพิกัด: คลิกขวาที่หมุดร้านใน Google Maps แล้วกดตัวเลขบรรทัดแรกเพื่อคัดลอก
  location: '137/10 หมู่ 5 ตำบลเกาะแต้ว อำเภอเมืองสงขลา จังหวัดสงขลา 90000',
  reviews: 'แนะนำ 100% จาก 6 รีวิวบน Facebook', // ตัวเลขจากเพจ อัปเดตเองเมื่อเปลี่ยน
  hours: '',     // เวลาเปิดปิด
  years: 6,      // ประสบการณ์มากกว่ากี่ปี
  greeting: '',  // ไฟล์เสียงทักทายของน้องนิ้วโป้ง เช่น 'salam.mp3' ถ้าว่างจะใช้เสียงอ่านของเครื่องลูกค้า
  company: 'บริษัท ชัยโรจน์ ยูสด์คาร์ จำกัด',
};

// บริการของร้าน
const SERVICES = ['รับซื้อรถมือสอง', 'รับเทิร์นรถยนต์', 'แลกเปลี่ยนรถยนต์', 'จัดไฟแนนซ์', 'เช็กสภาพรถทั่วไป', 'ต่อ พ.ร.บ.', 'งานทะเบียนรถ', 'จักรยานยนต์มือสอง'];

// โปรโมชั่น หมดโปรแล้วเปลี่ยน show เป็น false
const PROMO = {
  show: true,
  title: 'โปรส่งท้ายปีเก่า\nต้อนรับปีใหม่',
  detail: 'ซื้อรถยนต์มือสองคันที่ร่วมรายการ เลือกรับโปรโมชั่นจากร้าน',
  gifts: ['มอเตอร์ไซค์ 1 คัน พร้อมเล่มทะเบียน', 'สร้อยคอทองคำหนัก 1 สลึง', 'เงินช่วยเหลือสูงสุด 30,000 บาท'],
  extra: 'รถบางคันมีราคาพิเศษ',
  terms: 'เฉพาะรถที่ร่วมรายการ ของแถมมีจำนวนจำกัด จนกว่าของแถมจะหมด สอบถามเงื่อนไขกับร้านก่อนจอง',
  photo: 'promo-cars.webp?v=3',
};
// รถที่ร่วมรายการแถมมอเตอร์ไซค์ ให้ใส่ promo: true ในรถคันนั้น

// ภาพลูกค้ารับรถ ลงเฉพาะรูปที่ลูกค้าอนุญาตแล้ว ถ้าว่างไว้ ส่วนนี้จะไม่แสดง
const THANKS = [
  { photo: 'reviews/1.jpg', label: 'ส่งมอบรถถึงบ้าน' },
  { photo: 'reviews/14.jpg', label: 'ขอบคุณลูกค้า' },
  { photo: 'reviews/3.jpg', label: 'ขอบคุณลูกค้า' },
  { photo: 'reviews/16.jpg', label: 'ขอบคุณลูกค้า' },
  { photo: 'reviews/4.jpg', label: 'จองเงินสด' },
  { photo: 'reviews/10.jpg', label: 'ขอบคุณลูกค้า' },
  { photo: 'reviews/6.jpg', label: 'ขอบคุณลูกค้า' },
  { photo: 'reviews/2.jpg', label: 'ปิดการขายเงินสด' },
  { photo: 'reviews/11.jpg', label: 'ขอบคุณลูกค้า' },
  { photo: 'reviews/7.jpg', label: 'ขอบคุณลูกค้า' },
  { photo: 'reviews/8.jpg', label: 'ขอบคุณลูกค้า' },
  { photo: 'reviews/12.jpg', label: 'ปิดการขายเงินสด' },
  { photo: 'reviews/15.jpg', label: 'ขอบคุณลูกค้า' },
  { photo: 'reviews/13.jpg', label: 'ขอบคุณลูกค้า' },
  { photo: 'reviews/9.jpg', label: 'ขอบคุณลูกค้า' },
  { photo: 'reviews/5.jpg', label: 'ขอบคุณลูกค้า' },
];

// จักรยานยนต์ หนึ่งคันคือหนึ่งก้อน { ... } เหมือนรายการรถยนต์
// คันที่ยังขายอยู่ให้ sold: false แล้วใส่ price, model (ปีรถ), km ถ้ามี ช่องที่เว้นว่างจะไม่แสดง
// years คือช่วงปีที่รุ่นโฉมนี้ขายในไทย ไม่ใช่ปีจดทะเบียนของคันนั้น
const BIKES = [
  {
    id: 'wave-red', name: 'Honda Wave110i', type: 'รถครอบครัว', cc: '110', gear: '4 สปีด ไม่ใช้คลัตช์มือ',
    color: 'แดงดำ', model: '', years: '', km: '', price: '',
    points: ['ตะกร้าหน้า', 'ล้อซี่ลวด', 'ดิสก์เบรกหน้า'],
    sold: true, photos: ['bikes/wave-red.jpg'],
  },
  {
    id: 'wave-blue', name: 'Honda Wave110i', type: 'รถครอบครัว', cc: '110', gear: '4 สปีด ไม่ใช้คลัตช์มือ',
    color: 'ขาวน้ำเงิน', model: '', years: '', km: '', price: '',
    points: ['ตะกร้าหน้า', 'ตาข่ายกันของตกกลางรถ', 'ล้อซี่ลวด', 'ดิสก์เบรกหน้า'],
    sold: true, photos: ['bikes/wave-blue.jpg'],
  },
  {
    id: 'msx-black', name: 'Honda MSX125', type: 'มินิไบค์', cc: '125', gear: '4 สปีด ใช้คลัตช์มือ',
    color: 'ดำ ล้อทอง', model: '', years: '2013–2015', km: '', price: '',
    points: ['ล้อแม็กสีทอง', 'โช้คหน้าหัวกลับสีทอง', 'ดิสก์เบรกหน้าและหลัง'],
    sold: true, photos: ['bikes/msx-black.jpg'],
  },
  {
    id: 'pcx-red', name: 'Honda PCX150', type: 'สกู๊ตเตอร์', cc: '150', gear: 'อัตโนมัติ',
    color: 'แดง ล้อทอง', model: '', years: '2018–2020', km: '', price: '',
    points: ['ล้อแม็กสีทอง', 'ดิสก์เบรกหน้า', 'ชิลด์หน้าสีดำ'],
    sold: true, photos: ['bikes/pcx-red.jpg'],
  },
];

// คลิปจาก Facebook เพิ่มคลิปใหม่ได้โดยใส่ลิงก์ reel อีกบรรทัด จะเล่นในหน้าเว็บได้เลย ใส่ title เป็นชื่อคลิปได้
const VIDEOS = [
  { url: 'https://www.facebook.com/reel/1012748541882792/', title: '' },
  { url: 'https://www.facebook.com/reel/1566612075154650/', title: '' },
  { url: 'https://www.facebook.com/reel/2190749841508756/', title: '' },
  { url: 'https://www.facebook.com/reel/1008752898904108/', title: '' },
  { url: 'https://www.facebook.com/reel/1039889855342028/', title: '' },
];

// รถหนึ่งคันคือหนึ่งก้อน { ... } คั่นแต่ละคันด้วยจุลภาค
// id คือชื่อในลิงก์ของรถคันนั้น ใช้ภาษาอังกฤษและห้ามซ้ำกัน เช่น .../#car-yaris-2015
// อัปโหลดรูปไว้ในโฟลเดอร์ cars/ แล้วใส่ชื่อไฟล์ใน photos รูปแรกคือรูปใหญ่
// จุดเด่นของรถใส่ใน points ได้หลายข้อ
// ขายแล้วให้เปลี่ยน sold เป็น true
const CARS = [
  {
    id: 'dmax-2018',
    name: 'Isuzu D-Max Cab4 1.9 Ddi',
    type: 'กระบะ 4 ประตู',  // ใช้กับปุ่มเลือกแบบรถ
    engine: '1.9 ลิตร ดีเซล',
    gear: 'ธรรมดา',
    color: '',
    price: '385,000',
    model: '2018',
    registered: '',
    km: '78,818',       // จากรูปหน้าปัด
    warranty: '',
    points: ['รถบ้าน มือเดียวป้ายแดง', 'รถจอดที่สงขลา'],
    finance: 'ดาวน์ 50,000 บาท ผ่อนเดือนละ 5,000 กว่าบาท',  // ตัวอย่างค่างวดจากร้าน
    promo: true,
    sold: false,
    photos: ['cars/dmax-front.jpg', 'cars/dmax-front-right.jpg', 'cars/dmax-left.jpg', 'cars/dmax-rear-left.jpg', 'cars/dmax-rear-right.jpg', 'cars/dmax-rear.jpg', 'cars/dmax-nose.jpg', 'cars/dmax-driver.jpg', 'cars/dmax-dash.jpg', 'cars/dmax-odometer.jpg', 'cars/dmax-gear.jpg', 'cars/dmax-cabin.jpg', 'cars/dmax-cabin-2.jpg', 'cars/dmax-back-seat.jpg', 'cars/dmax-back-seat-2.jpg'],
  },
  {
    id: 'mirage-2021',
    name: 'Mitsubishi Mirage 1.2',
    type: 'แฮทช์แบ็ก',
    engine: '1.2 ลิตร',
    gear: 'อัตโนมัติ',
    color: 'เทา',
    price: '329,000',
    model: '2021',
    registered: '2022',
    km: '23,934',
    warranty: 'เครื่องยนต์และเกียร์ 6 เดือน หรือ 10,000 กม.',
    points: ['รถประวัติดี มือเดียวป้ายแดง', 'ประหยัดน้ำมัน คล่องตัว จอดง่าย เหมาะกับการใช้งานในเมือง', 'มีวารันตีจากศูนย์บริการตั้งแต่ออกป้ายแดง', 'เล่มทะเบียนพร้อมโอน'],
    promo: true,
    sold: false,
    photos: ['cars/mirage-front-left.jpg', 'cars/mirage-front-right.jpg', 'cars/mirage-front.jpg', 'cars/mirage-left.jpg', 'cars/mirage-right.jpg', 'cars/mirage-rear-left.jpg', 'cars/mirage-rear-right.jpg', 'cars/mirage-rear.jpg', 'cars/mirage-wheel.jpg', 'cars/mirage-engine.jpg', 'cars/mirage-cabin.jpg', 'cars/mirage-driver.jpg', 'cars/mirage-gear.jpg', 'cars/mirage-front-seat.jpg', 'cars/mirage-odometer.jpg'],
  },
  {
    id: 'vios-2015',
    name: 'Toyota Vios 1.5 E',
    type: 'รถเก๋ง',
    engine: '1.5 ลิตร',
    gear: 'อัตโนมัติ',
    color: 'ดำ',
    price: '259,000',
    model: '2015',
    registered: '2016',
    km: '163,000',
    warranty: 'เครื่องยนต์และเกียร์ 3 เดือน',
    points: ['แต่งทรงสปอร์ต ขับง่าย ดูแลง่าย', 'สเกิร์ตรอบคัน พร้อมล้อแม็ก', 'รับประกันไม่มีน้ำท่วม พลิกคว่ำ ชนหนัก หรือติดแก๊ส'],
    promo: true,
    sold: false,
    photos: ['cars/vios-black-front-left.jpg', 'cars/vios-black-front-right.jpg', 'cars/vios-black-front.jpg', 'cars/vios-black-left.jpg', 'cars/vios-black-right.jpg', 'cars/vios-black-rear-left.jpg', 'cars/vios-black-rear-right.jpg', 'cars/vios-black-rear.jpg', 'cars/vios-black-engine.jpg', 'cars/vios-black-cabin.jpg', 'cars/vios-black-driver.jpg', 'cars/vios-black-gear.jpg', 'cars/vios-black-front-seat.jpg', 'cars/vios-black-front-seat-2.jpg', 'cars/vios-black-back-seat.jpg', 'cars/vios-black-back-seat-2.jpg'],
  },
  {
    id: 'yaris-2016',
    name: 'Toyota Yaris 1.2 E เกียร์ AT',
    type: 'แฮทช์แบ็ก',
    engine: '1.2 ลิตร',
    gear: 'อัตโนมัติ',
    color: 'เทา',
    price: '299,000',
    model: '2016',
    registered: '2017',
    km: '132,169',
    warranty: '',
    points: ['แต่งทรงสปอร์ต ประหยัดน้ำมัน คล่องตัว จุของเยอะ', 'สเกิร์ตรอบคัน แต่งขอบแดง', 'ล้อแม็กซิ่ง', 'แอร์เย็นฉ่ำ'],
    promo: true,
    sold: false,
    photos: ['cars/yaris-grey-front-left.jpg', 'cars/yaris-grey-front-right.jpg', 'cars/yaris-grey-front.jpg', 'cars/yaris-grey-left.jpg', 'cars/yaris-grey-right.jpg', 'cars/yaris-grey-rear-left.jpg', 'cars/yaris-grey-rear-right.jpg', 'cars/yaris-grey-rear.jpg', 'cars/yaris-grey-cabin.jpg', 'cars/yaris-grey-driver.jpg', 'cars/yaris-grey-driver-2.jpg', 'cars/yaris-grey-gear.jpg', 'cars/yaris-grey-front-seat.jpg', 'cars/yaris-grey-front-seat-2.jpg', 'cars/yaris-grey-back-seat.jpg', 'cars/yaris-grey-odometer.jpg'],
  },
  {
    id: 'city-2012',
    name: 'Honda City V+',
    type: 'รถเก๋ง',
    engine: '1.5 ลิตร',
    gear: 'อัตโนมัติ',
    color: 'ขาว',
    price: '239,000',
    model: '2012',
    registered: '2013',
    km: '225,925',
    warranty: '',
    points: ['รถบ้าน มือเดียว', 'ขับง่าย ห้องโดยสารกว้าง นั่งสบาย', 'เบาะหนังสีดำ', 'เครื่องเสียงเดิมจากโรงงาน', 'แอร์เย็นฉ่ำ'],
    promo: true,
    sold: false,
    photos: ['cars/city-front.jpg', 'cars/city-front-right.jpg', 'cars/city-nose.jpg', 'cars/city-left.jpg', 'cars/city-right.jpg', 'cars/city-rear-left.jpg', 'cars/city-rear-right.jpg', 'cars/city-rear.jpg', 'cars/city-engine.jpg', 'cars/city-cabin.jpg', 'cars/city-driver.jpg', 'cars/city-gear.jpg', 'cars/city-front-seat.jpg', 'cars/city-back-seat.jpg', 'cars/city-back-seat-2.jpg', 'cars/city-odometer.jpg'],
  },
  {
    id: 'yaris-2015',
    name: 'Toyota Yaris 1.2 เกียร์ AT',
    type: 'แฮทช์แบ็ก',  // ใช้กับปุ่มเลือกแบบรถ
    engine: '1.2 ลิตร',
    gear: 'อัตโนมัติ',
    color: 'ขาว',
    price: '249,000',
    model: '2015',      // รุ่นปี
    registered: '2016', // ปีที่จดทะเบียน
    km: '140,000',
    warranty: 'เครื่องยนต์และเกียร์ 3 เดือน',
    sold: false,
    photos: ['cars/yaris-front.jpg', 'cars/yaris-side.jpg', 'cars/yaris-rear-left.jpg', 'cars/yaris-rear.jpg', 'cars/yaris-front-wheel.jpg', 'cars/yaris-engine.jpg', 'cars/yaris-cabin.jpg', 'cars/yaris-door.jpg'],
  },
  {
    id: 'vios-e-2011',  // ทะเบียน 4321
    name: 'Toyota Vios E',
    type: 'รถเก๋ง',
    engine: '1.5 ลิตร',
    gear: 'อัตโนมัติ',
    color: 'ขาว',
    price: '169,000',
    model: '2011',
    registered: '',
    km: '166,959',      // ตามหน้าปัดในรูป
    warranty: '',
    points: ['เบาะหนังสีดำ', 'สเกิร์ตรอบคัน พร้อมล้อแม็ก', 'อะไหล่หาง่าย ดูแลไม่ยุ่งยาก'],
    promo: true,
    sold: false,
    photos: ['cars/vios-e-front-right.jpg', 'cars/vios-e-front.jpg', 'cars/vios-e-front-left.jpg', 'cars/vios-e-left.jpg', 'cars/vios-e-right.jpg', 'cars/vios-e-rear-right.jpg', 'cars/vios-e-rear-left.jpg', 'cars/vios-e-rear.jpg', 'cars/vios-e-engine.jpg', 'cars/vios-e-cabin.jpg', 'cars/vios-e-driver.jpg', 'cars/vios-e-front-seats.jpg', 'cars/vios-e-passenger.jpg', 'cars/vios-e-back-seat.jpg', 'cars/vios-e-odometer.jpg'],
  },
  {
    id: 'vios-2011',
    name: 'Toyota Vios 1.5 E เกียร์ออโต้',
    type: 'รถเก๋ง',
    engine: '1.5 ลิตร',
    gear: 'อัตโนมัติ',
    color: 'ขาว',
    price: '',          // ทะเบียน 8899 รอยืนยันราคา: ข้อความเดิม 159,000 โปสเตอร์เดิม 169,000
    model: '2011',
    registered: '',
    km: '',             // ยังไม่ได้รับเลขไมล์
    warranty: '',
    points: ['รถบ้าน ประวัติดี', 'ไม่มีชนหนักหรือน้ำท่วม', 'น็อตไม่ขยับ', 'ขับดี ไม่มีสะดุด', 'เครื่องเสียงหน้าจอสัมผัส', 'เบาะหนังสีดำ แอร์เย็น', 'สเกิร์ตรอบคัน พร้อมล้อแม็ก', 'ต่อ พ.ร.บ. และภาษีเรียบร้อย'],
    sold: false,
    photos: ['cars/vios-front.jpg', 'cars/vios-front-right.jpg', 'cars/vios-left.jpg', 'cars/vios-right.jpg', 'cars/vios-rear-left.jpg', 'cars/vios-rear-right.jpg', 'cars/vios-rear.jpg', 'cars/vios-wheel.jpg', 'cars/vios-engine.jpg', 'cars/vios-cabin.jpg', 'cars/vios-driver.jpg', 'cars/vios-back-seat.jpg'],
  },
  {
    id: 'dmax-2013',
    name: 'Isuzu D-Max X-Series',
    type: 'กระบะแค็บ',
    engine: '',
    gear: 'ธรรมดา',
    color: 'ขาว',
    price: '329,000',
    model: '2013',
    registered: '',
    km: '',             // ยังไม่ได้รับเลขไมล์
    warranty: '',
    promo: true,
    sold: false,
    photos: ['cars/dmax-x-front.jpg', 'cars/dmax-x-nose.jpg', 'cars/dmax-x-rear.jpg', 'cars/dmax-x-cabin.jpg'],
  },
  {
    id: 'dmax-2015',
    name: 'Isuzu D-Max S Spacecab',
    type: 'กระบะแค็บ',
    engine: '',
    gear: '',
    color: 'ขาว',
    price: '299,000',
    model: '2015',
    registered: '',
    km: '',
    warranty: '',
    points: ['รถสวยเดิม น็อตไม่ขยับ'],
    promo: true,
    sold: false,
    photos: ['cars/dmax-s-front.jpg', 'cars/dmax-s-rear.jpg', 'cars/dmax-s-cabin.jpg'],
  },
  {
    id: 'dmax-2010',
    name: 'Isuzu D-Max Hi-Lander Space Cab 2.5 i-TEQ',
    type: 'กระบะแค็บ',
    engine: '2.5 ลิตร',
    gear: '',
    color: 'ขาว',
    price: '255,000',
    model: '2010',
    registered: '',
    km: '230,000',
    warranty: '',
    points: ['ล้อแม็ก ยางใหม่'],
    sold: false,
    photos: ['cars/hilander-front.jpg', 'cars/hilander-rear.jpg', 'cars/hilander-cabin.jpg'],
  },
  {
    id: 'vios-2013',
    name: 'Toyota Vios 1.5 E',
    type: 'รถเก๋ง',
    engine: '1.5 ลิตร',
    gear: '',
    color: 'เงิน',
    price: '239,000',
    model: '',
    registered: '2013',
    km: '',
    warranty: '',
    points: ['ล้อแม็ก ยางใหม่', 'รับประกันไม่มีประวัติน้ำท่วม พลิกคว่ำ หรือชนหนัก'],
    sold: false,
    photos: ['cars/vios-silver-front.jpg', 'cars/vios-silver-rear.jpg', 'cars/vios-silver-cabin.jpg'],
  },
  {
    id: 'civic-fd-2010',  // ทะเบียน 8911
    name: 'Honda Civic FD',
    type: 'รถเก๋ง',
    engine: '',
    gear: 'อัตโนมัติ',
    color: 'ดำ',
    price: '199,000',
    model: '2010',
    registered: '',
    km: '',             // ยังไม่ได้รับเลขไมล์
    warranty: '',
    promo: true,
    sold: false,
    photos: ['cars/civic-fd-front.jpg', 'cars/civic-fd-side.jpg', 'cars/civic-fd-rear.jpg', 'cars/civic-fd-cabin.jpg'],
  },
  {
    id: 'civic-2010',
    name: 'Honda Civic Top',
    type: 'รถเก๋ง',
    engine: '',
    gear: '',
    color: 'ดำ',
    price: '199,000',
    model: '2010',
    registered: '',
    km: '150,000',
    warranty: '',
    points: ['ขายเงินสด', 'รถบ้าน ประวัติดี', 'น็อตไม่ขยับ'],
    cash: true,  // ขายเงินสด ไม่แสดงปุ่มคำนวณค่างวด
    sold: false,
    photos: ['cars/civic-front.jpg', 'cars/civic-rear.jpg'],
  },
  {
    id: 'attrage-2014',
    name: 'Mitsubishi Attrage 1.2 GLX',
    type: 'รถเก๋ง',
    engine: '1.2 ลิตร',
    gear: 'อัตโนมัติ',
    color: 'เงิน',
    price: '169,000',
    model: '2014',
    registered: '2015',
    km: '121,293',      // ตามหน้าปัดในรูป
    warranty: '',
    points: ['รถบ้าน มือเดียวป้ายแดง', 'บุ๊กเซอร์วิสครบ', 'ปุ่มสตาร์ต', 'ประหยัดน้ำมัน', 'ห้องโดยสารกว้าง', 'จุของได้เยอะ'],
    promo: true,
    sold: false,
    photos: ['cars/attrage-front-left.jpg', 'cars/attrage-front.jpg', 'cars/attrage-front-right.jpg', 'cars/attrage-right.jpg', 'cars/attrage-rear-right.jpg', 'cars/attrage-rear-left.jpg', 'cars/attrage-rear.jpg', 'cars/attrage-cabin.jpg', 'cars/attrage-driver.jpg', 'cars/attrage-wheel.jpg', 'cars/attrage-gear.jpg', 'cars/attrage-front-seats.jpg', 'cars/attrage-passenger-seats.jpg', 'cars/attrage-back-seat.jpg', 'cars/attrage-back-seat-left.jpg', 'cars/attrage-odometer.jpg'],
  },
  {
    id: 'jazz-2009',
    name: 'Honda Jazz SV',
    type: 'แฮทช์แบ็ก',
    engine: '',
    gear: '',
    color: 'ดำ',
    price: '169,000',
    model: '2009',
    registered: '',
    km: '180,000',
    warranty: '',
    // ทะเบียน 8881 ร้านยืนยัน 31 ธ.ค. ว่ายังไม่ขาย
    photos: ['cars/jazz-rear.jpg', 'cars/jazz-front.jpg', 'cars/jazz-cabin.jpg'],
  },
  {
    id: 'altis-2009',
    name: 'Toyota Corolla Altis 1.6 E',
    type: 'รถเก๋ง',
    engine: '1.6 ลิตร',
    gear: 'อัตโนมัติ',
    color: 'ดำ',
    price: '159,000',
    model: '2009',
    registered: '2010',
    km: '130,519',      // ตามหน้าปัดในรูป
    warranty: '',
    points: ['เดิม น็อตไม่ขยับ', 'รถบ้าน ประวัติดี', 'กุญแจสำรองครบ', 'จอ Android ระบบทัชสกรีน', 'แอร์เย็นฉ่ำ', 'ห้องโดยสารกว้าง', 'อะไหล่หาง่าย ดูแลไม่ยุ่งยาก'],
    promo: true,
    sold: false,
    photos: ['cars/altis-front-right.jpg', 'cars/altis-front.jpg', 'cars/altis-front-left.jpg', 'cars/altis-right.jpg', 'cars/altis-left.jpg', 'cars/altis-rear-right.jpg', 'cars/altis-rear-left.jpg', 'cars/altis-rear.jpg', 'cars/altis-cabin.jpg', 'cars/altis-driver.jpg', 'cars/altis-passenger.jpg', 'cars/altis-wheel.jpg', 'cars/altis-front-seats.jpg', 'cars/altis-passenger-seats.jpg', 'cars/altis-cabin-2.jpg', 'cars/altis-odometer.jpg'],
  },
];
