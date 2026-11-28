export type TripMeta = {
  title: string;
  destination: string;
  dateRange: string;
  nights: number;
  travelersCount: number;
};

export type Flight = {
  direction: "inbound" | "outbound";
  airline: string;
  flightNo: string;
  route: string;
  date: string;
  depart: string;
  arrive: string;
  duration: string;
  terminal?: string;
  baggage?: string;
};

export type Accommodation = {
  name: string;
  stars: number;
  address: string;
  tel: string;
  checkIn: string;
  checkOut: string;
  transportNote: string;
  lat: number;
  lng: number;
};

export type Traveler = { name: string };

export type EmergencyContact = { label: string; value: string };

export type Activity = {
  time: string;
  title: string;
  address?: string;
  transportation?: string;
  duration?: string;
  lat?: number;
  lng?: number;
  note?: string;
  mapsQuery?: string;
  /** Key into `placePhotos` (src/lib/photos.ts) */
  photo?: string;
};

export type DayBudget = {
  transport: string;
  entrance: string;
  meals: string;
  total: string;
};

export type TransportLeg = {
  mode: string;
  ticket: string;
  price: string;
  time: string;
  reservation: "ต้องจอง" | "แนะนำจอง" | "ไม่ต้องจอง";
  note?: string;
};

export type Day = {
  day: number;
  date: string;
  weekday: string;
  title: string;
  color: string;
  activities: Activity[];
  transportLegs: TransportLeg[];
  budget: DayBudget;
};

export type TrainGuideEntry = {
  name: string;
  usedOn: string;
  type: string;
  reservation: string;
  seating: string;
  cards: string;
  note?: string;
};

export type TransitCard = {
  id: string;
  name: string;
  brand: string;
  kind: "ic" | "ticket" | "pass";
  colorFrom: string;
  colorTo: string;
  usedFor: string;
  whereToBuy: string;
  price: string;
  topUp?: string;
  note?: string;
};

export type PackingCategory = {
  id: string;
  title: string;
  icon: string;
  items: string[];
};

export type ClimateInfo = {
  avgHigh: string;
  avgLow: string;
  rainfall: string;
  sunset: string;
  summary: string;
};

export const tripMeta: TripMeta = {
  title: "โตเกียว & คามาคุระ ญี่ปุ่น",
  destination: "โตเกียว & คามาคุระ ญี่ปุ่น",
  dateRange: "5 – 9 ธันวาคม 2569 (2026)",
  nights: 4,
  travelersCount: 3,
};

export const flights: Flight[] = [
  {
    direction: "inbound",
    airline: "ZIPAIR",
    flightNo: "ZG52",
    route: "กรุงเทพฯ (BKK) → นาริตะ (NRT)",
    date: "ศุกร์ 4 ธันวาคม 2569",
    depart: "23:45 น. (เวลาไทย)",
    arrive: "07:30 น. (เวลาญี่ปุ่น) เสาร์ 5 ธ.ค.",
    duration: "5 ชม. 45 นาที",
    terminal: "นาริตะ Terminal 1 (North Wing)",
    baggage: "ถือขึ้นเครื่องคนละ 7 กก.",
  },
  {
    direction: "outbound",
    airline: "ZIPAIR",
    flightNo: "ZG51",
    route: "นาริตะ (NRT) → กรุงเทพฯ (BKK)",
    date: "พุธ 9 ธันวาคม 2569",
    depart: "17:00 น. (เวลาญี่ปุ่น)",
    arrive: "22:15 น. (เวลาไทย)",
    duration: "7 ชม. 15 นาที",
    terminal: "นาริตะ Terminal 1 (North Wing)",
    baggage: "ถือขึ้นเครื่องคนละ 7 กก. + กระเป๋าโหลดคนละ 30 กก. (3 คนรวม 90 กก.)",
  },
];

export const accommodation: Accommodation = {
  name: "Hotel MYSTAYS Ueno East",
  stars: 3,
  address: "5-5-6 Higashiueno, Taito-ku, Tokyo 110-0015, Japan",
  tel: "+81-3-5806-2420",
  checkIn: "15:00 น.",
  checkOut: "11:00 น.",
  transportNote:
    "นั่ง Keisei Skyliner จากสนามบินนาริตะ มาลงสถานี Keisei Ueno (ประมาณ 41 นาที) แล้วเดินอีก 4 นาทีถึงโรงแรม",
  lat: 35.7128,
  lng: 139.7825,
};

export const travelers: Traveler[] = [
  { name: "CHATCHON YODKHEW" },
  { name: "WARAYUT SANGSUK" },
  { name: "KARN PUNPERM" },
];

export const emergencyContacts: EmergencyContact[] = [
  { label: "ตำรวจ", value: "110" },
  { label: "รถพยาบาล / ดับเพลิง", value: "119" },
  { label: "Japan Visitor Hotline", value: "+81-50-3816-2787" },
  { label: "สถานทูตไทยในโตเกียว", value: "+81-3-5789-2433" },
  { label: "โรงแรม (MYSTAYS Ueno East)", value: "+81-3-5806-2420" },
];

export const feasibilityAssessment = {
  verdict: "เป็นไปได้จริง แต่ตารางค่อนข้างแน่น (fast-paced)",
  points: [
    "Day 3 (คามาคุระ): ออกจากอุเอโนะ 07:45 น. และออกจากคามาคุระ 17:00 น. เดินทางไป-กลับรวม ~2.5 ชม. เหลือเวลาเที่ยวจริง ~6.5–7 ชม. สำหรับ 5 จุด ควรออกจากโรงแรมให้ตรงเวลา",
    "Day 2 และ Day 4: จุดหมายอยู่ห่างกันพอสมควร (ชินจุกุ-ชิบูย่า-นากาเมกุโระ / สกายทรี-อากิฮาบาระ-โอไดบะ) ควรเผื่อเวลาเดินทางเพิ่มจุดละ 15-30 นาที เพราะเวลาต่อรถจริงมักช้ากว่าที่แผนที่ประเมิน",
    "Day 5: เช็กเอาต์ฝากกระเป๋าไว้ที่โรงแรม เที่ยวอุเอโนะครึ่งวัน แล้วกลับมารับกระเป๋า 12:40 น. — อย่าเลยเวลา เพราะต้องถึงนาริตะ 14:00 น. เพื่อทำเรื่องคืนภาษีและเช็กอิน",
    "แนะนำซื้อ Tokyo Subway 72-hour Ticket ตั้งแต่วันแรกที่สนามบิน จะสะดวกและประหยัดกว่าซื้อตั๋วเที่ยวเดียวทุกวัน",
    "ควรเผื่อเวลา Buffer วันละ 30-60 นาที สำหรับรถไฟล่าช้าหรือคิวร้านอาหาร/สถานที่ท่องเที่ยว",
    "ตารางนี้เหมาะกับกลุ่มที่ชอบเที่ยวเยอะและเดินไหว มากกว่ากลุ่มที่ต้องการพักผ่อนสบายๆ",
  ],
};

export const itinerary: Day[] = [
  {
    day: 1,
    date: "5 ธ.ค.",
    weekday: "เสาร์",
    title: "โตเกียว / อาซากุสะ",
    color: "#e11d48",
    transportLegs: [
      {
        mode: "Keisei Skyliner (สนามบินนาริตะ → Keisei Ueno)",
        ticket: "ตั๋ว Skyliner (ที่นั่งกำหนด)",
        price: "2,570 เยน (~590 บาท) เที่ยวเดียว",
        time: "09:30 น. (รถออกทุก 20–40 นาที)",
        reservation: "แนะนำจอง",
        note: "ซื้อออนไลน์ล่วงหน้าหรือที่เคาน์เตอร์ Keisei ในสนามบินได้ทันที ไม่บังคับจองแต่ช่วงเร่งด่วนอาจเต็ม",
      },
      {
        mode: "Tokyo Metro สาย Ginza (Ueno → Asakusa)",
        ticket: "บัตร IC (Suica/Pasmo) หรือตั๋วเที่ยวเดียว",
        price: "180 เยน (~42 บาท)",
        time: "~11:10 น. (รถทุก 3–5 นาที)",
        reservation: "ไม่ต้องจอง",
      },
      {
        mode: "Tokyo Metro สาย Ginza (Asakusa → Ueno, ไปตลาดอาเมะโยโกะ)",
        ticket: "บัตร IC (Suica/Pasmo) หรือตั๋วเที่ยวเดียว",
        price: "180 เยน (~42 บาท)",
        time: "~14:50 น.",
        reservation: "ไม่ต้องจอง",
      },
    ],
    budget: {
      transport: "~670 บาท (Keisei Skyliner 590 + รถไฟใต้ดินไป-กลับ Asakusa 80)",
      entrance: "ฟรี (วัดเซ็นโซจิไม่เก็บค่าเข้า)",
      meals: "~1,500 บาท",
      total: "~2,170 บาท/คน",
    },
    activities: [
      { time: "07:30 น.", title: "ถึงสนามบินนาริตะ (NRT)", photo: "narita", lat: 35.772, lng: 140.3929 },
      {
        time: "09:30 น.",
        title: "นั่ง Keisei Skyliner ไปอุเอโนะ",
        transportation: "Keisei Skyliner",
        duration: "41 นาที",
      },
      {
        time: "10:30 น.",
        title: "ฝากกระเป๋าที่ Hotel MYSTAYS Ueno East",
        address: "5-5-6 Higashiueno, Taito-ku, Tokyo",
        transportation: "เดิน",
        duration: "4 นาที",
        lat: 35.7128,
        lng: 139.7825,
      },
      {
        time: "11:30 น.",
        title: "วัดเซ็นโซจิ (อาซากุสะ)",
        photo: "sensoji",
        address: "2-3-1 Asakusa, Taito-ku, Tokyo",
        transportation: "Tokyo Metro (สาย Ginza)",
        duration: "15 นาที",
        lat: 35.7148,
        lng: 139.7967,
      },
      {
        time: "12:45 น.",
        title: "ถนนนากามิเสะ & มื้อเที่ยง",
        photo: "nakamise",
        transportation: "เดิน",
        lat: 35.7139,
        lng: 139.7966,
        note: "แถวนี้มีของกินเล่นขึ้นชื่อเรียงราย เช่น Asakusa Menchi (โครเก็ตเนื้อทอด) และร้านเทมปุระเก่าแก่ Daikokuya",
        mapsQuery: "restaurants near Nakamise-dori Asakusa Tokyo",
      },
      {
        time: "15:15 น.",
        title: "ตลาดอาเมะโยโกะ",
        photo: "ameyoko",
        address: "4 Chome-10-11 Ueno, Taito-ku, Tokyo",
        transportation: "Tokyo Metro (สาย Ginza) + เดิน",
        duration: "20 นาที",
        lat: 35.7099,
        lng: 139.7746,
      },
      {
        time: "16:15 น.",
        title: "เช็กอินโรงแรม / พักผ่อน",
        transportation: "เดิน",
        duration: "10 นาที",
        lat: 35.7128,
        lng: 139.7825,
      },
      {
        time: "18:30 น.",
        title: "อาหารเย็นย่านอุเอโนะ",
        transportation: "เดิน",
        note: "ย่านนี้มีร้านให้เลือกเยอะ เช่น Ueno Yokocho (ตรอกอิซากายะใต้ทางรถไฟ) หรือ Torikizoku (ยากิโทริราคาประหยัด)",
        mapsQuery: "restaurants near Ueno Station Tokyo",
      },
    ],
  },
  {
    day: 2,
    date: "6 ธ.ค.",
    weekday: "อาทิตย์",
    title: "โตเกียวฝั่งตะวันตก",
    color: "#2563eb",
    transportLegs: [
      {
        mode: "JR Yamanote Line (Ueno → Harajuku, Shinjuku → Shibuya)",
        ticket: "บัตร IC (Suica/Pasmo) — เป็นรถไฟ JR ตั๋วรถไฟใต้ดิน 72 ชม. ใช้ไม่ได้",
        price: "150–200 เยน (~35–46 บาท) ต่อเที่ยว รวม 2 เที่ยว ~83 บาท",
        time: "~08:30 น. และ ~13:45 น.",
        reservation: "ไม่ต้องจอง",
      },
      {
        mode: "Tokyo Metro สาย Hibiya (Shibuya → Nakameguro)",
        ticket: "บัตร IC หรือ Tokyo Subway 72-hr Ticket",
        price: "180 เยน (~42 บาท)",
        time: "~15:15 น.",
        reservation: "ไม่ต้องจอง",
      },
      {
        mode: "Tokyo Metro สาย Hibiya (Nakameguro → Ueno, ขากลับที่พัก)",
        ticket: "บัตร IC หรือ Tokyo Subway 72-hr Ticket",
        price: "250 เยน (~58 บาท)",
        time: "หลังมื้อเย็น",
        reservation: "ไม่ต้องจอง",
        note: "เส้นทางนี้อยู่บนสาย Hibiya เส้นเดียวกัน ไม่ต้องเปลี่ยนสาย (~35 นาที)",
      },
    ],
    budget: {
      transport: "~180 บาท (จ่ายเป็นเที่ยว) หรือถูกกว่านี้ถ้าใช้ Tokyo Subway 72-hr Ticket ครอบคลุมขา Metro",
      entrance: "500 เยน (~115 บาท) สวนชินจูกุเกียวเอ็น",
      meals: "~1,500 บาท",
      total: "~1,800 บาท/คน",
    },
    activities: [
      {
        time: "09:00 น.",
        title: "ศาลเจ้าเมจิ",
        photo: "meiji",
        address: "1-1 Yoyogikamizonocho, Shibuya-ku, Tokyo",
        transportation: "JR Yamanote Line",
        duration: "30 นาที",
        lat: 35.6764,
        lng: 139.6993,
      },
      {
        time: "10:40 น.",
        title: "สวนชินจูกุเกียวเอ็น",
        photo: "gyoen",
        address: "11 Naitomachi, Shinjuku City, Tokyo",
        transportation: "เดิน / JR",
        duration: "15 นาที",
        lat: 35.6852,
        lng: 139.71,
      },
      {
        time: "12:15 น.",
        title: "มื้อเที่ยงย่านชินจูกุ",
        transportation: "เดิน",
        note: "ลองร้านดังอย่าง Fuunji (สึเกเมงชื่อดัง) หรือย่าน Omoide Yokocho (ตรอกยากิโทริบรรยากาศย้อนยุค)",
        mapsQuery: "restaurants near Shinjuku Station Tokyo",
      },
      {
        time: "14:00 น.",
        title: "ห้าแยกชิบูย่า",
        photo: "shibuya",
        address: "2 Chome-24-12 Shibuya, Shibuya-ku, Tokyo",
        transportation: "JR Yamanote Line",
        duration: "15 นาที",
        lat: 35.6595,
        lng: 139.7004,
      },
      {
        time: "15:30 น.",
        title: "ย่านนากาเมกุโระ (ริมแม่น้ำ ร้านค้า & คาเฟ่)",
        photo: "nakameguro",
        address: "1 Chome-23-3 Kamimeguro, Meguro-ku, Tokyo",
        transportation: "Tokyo Metro สาย Hibiya",
        duration: "15 นาที",
        lat: 35.6446,
        lng: 139.6989,
      },
      {
        time: "18:30 น.",
        title: "อาหารเย็น",
        transportation: "เดิน",
        note: "กินแถวนากาเมกุโระก่อนกลับ หรือนั่งสาย Hibiya กลับไปกินแถวอุเอโนะ (สายเดียวถึง ~35 นาที)",
        mapsQuery: "restaurants near Naka-meguro Station Tokyo",
      },
    ],
  },
  {
    day: 3,
    date: "7 ธ.ค.",
    weekday: "จันทร์",
    title: "เดย์ทริปคามาคุระ",
    color: "#16a34a",
    transportLegs: [
      {
        mode: "JR (Ueno → Tokyo → Kamakura) สาย Ueno-Tokyo + Yokosuka",
        ticket: "บัตร IC หรือตั๋วเที่ยวเดียว",
        price: "~1,000 เยน (~230 บาท) เที่ยวเดียว",
        time: "07:45 น.",
        reservation: "ไม่ต้องจอง",
        note: "เป็นรถไฟธรรมดา ไม่มีที่นั่งกำหนด ยกเว้นอยากซื้อ Green Car เสริม",
      },
      {
        mode: "รถไฟสาย Enoden (เที่ยวในคามาคุระ)",
        ticket: "บัตร IC หรือ Enoden 1-Day Pass",
        price: "200–260 เยน/เที่ยว หรือเหมา 800 เยน/วัน",
        time: "~09:30 น.",
        reservation: "ไม่ต้องจอง",
      },
      {
        mode: "JR (Kamakura → Tokyo → Ueno) สาย Yokosuka + Ueno-Tokyo",
        ticket: "บัตร IC หรือตั๋วเที่ยวเดียว",
        price: "~1,000 เยน (~230 บาท) เที่ยวเดียว",
        time: "17:00 น.",
        reservation: "ไม่ต้องจอง",
      },
    ],
    budget: {
      transport: "~520 บาท (JR ไป-กลับ ~460 + Enoden 60)",
      entrance: "600 เยน (~140 บาท) วัดโงคุราคุจิ + พระใหญ่",
      meals: "~1,500 บาท",
      total: "~2,160 บาท/คน",
    },
    activities: [
      {
        time: "07:45 น.",
        title: "ออกจากอุเอโนะไปคามาคุระ",
        transportation: "JR Ueno-Tokyo Line + Yokosuka Line",
        duration: "~1 ชม. 15 นาที",
      },
      {
        time: "09:45 น.",
        title: "วัดโงคุราคุจิ",
        photo: "gokurakuji",
        address: "4-2-7 Gokurakuji, Kamakura",
        transportation: "รถไฟสาย Enoden",
        duration: "10 นาที",
        lat: 35.3117,
        lng: 139.5334,
      },
      {
        time: "11:15 น.",
        title: "พระใหญ่คามาคุระ (วัดโคโตคุอิน)",
        photo: "daibutsu",
        address: "4-2-28 Hase, Kamakura",
        transportation: "เดิน / รถไฟสาย Enoden",
        duration: "10 นาที",
        lat: 35.3167,
        lng: 139.5359,
      },
      {
        time: "12:15 น.",
        title: "มื้อเที่ยง",
        transportation: "เดิน",
        note: "แถวพระใหญ่และสถานีฮาเสะมีร้านอาหารหลายร้าน เมนูขึ้นชื่อของคามาคุระคือ Shirasu-don (ข้าวหน้าปลาไซสด)",
        mapsQuery: "restaurants near Hase Station Kamakura",
      },
      {
        time: "13:45 น.",
        title: "ถนนโคมะจิ (ร้านค้า & ขนมท้องถิ่น)",
        address: "1 Chome Komachi, Kamakura",
        transportation: "รถไฟสาย Enoden + เดิน",
        duration: "15 นาที",
        lat: 35.3213,
        lng: 139.5563,
      },
      {
        time: "15:20 น.",
        title: "ศาลเจ้าทสึรุงะโอกะ ฮาจิมังงู",
        photo: "hachimangu",
        address: "2 Chome-1-31 Yukinoshita, Kamakura",
        transportation: "เดิน",
        duration: "10 นาที",
        lat: 35.3258,
        lng: 139.5564,
      },
      {
        time: "17:00 น.",
        title: "เดินทางกลับโตเกียว",
        transportation: "JR Yokosuka Line + Ueno-Tokyo Line",
        duration: "~1 ชม. 15 นาที",
      },
      {
        time: "18:30 น.",
        title: "อาหารเย็น",
        transportation: "เดิน",
        note: "กลับถึงอุเอโนะแล้วหาร้านแถวสถานี หรือแวะกินแถวสถานีโตเกียวระหว่างทาง",
        mapsQuery: "restaurants near Ueno Station Tokyo",
      },
    ],
  },
  {
    day: 4,
    date: "8 ธ.ค.",
    weekday: "อังคาร",
    title: "โตเกียว / โอไดบะ",
    color: "#d97706",
    transportLegs: [
      {
        mode: "Tokyo Metro / Toei Asakusa Line (Ueno → Skytree)",
        ticket: "บัตร IC หรือ Tokyo Subway 72-hr Ticket",
        price: "180–210 เยน (~42–48 บาท)",
        time: "~09:30 น.",
        reservation: "ไม่ต้องจอง",
      },
      {
        mode: "รถไฟ (Skytree → Akihabara)",
        ticket: "บัตร IC",
        price: "~150–300 เยน (~35–70 บาท)",
        time: "~12:55 น.",
        reservation: "ไม่ต้องจอง",
      },
      {
        mode: "Yurikamome Line (Akihabara → Odaiba)",
        ticket: "บัตร IC หรือ Yurikamome 1-Day Pass",
        price: "330–400 เยน/เที่ยว หรือเหมา 820 เยน/วัน",
        time: "~15:10 น.",
        reservation: "ไม่ต้องจอง",
        note: "เป็นรถไฟไร้คนขับ วิ่งอัตโนมัติ ไม่มีการจองที่นั่ง (ต่อจากสถานี Shimbashi)",
      },
      {
        mode: "Yurikamome + รถไฟใต้ดิน (Odaiba → Ueno, ขากลับที่พัก)",
        ticket: "บัตร IC หรือ Yurikamome 1-Day Pass ต่อด้วยบัตร IC",
        price: "~400 เยน (Yurikamome) + ~250 เยน (ต่อรถใต้ดิน) รวม ~650 เยน (~150 บาท)",
        time: "~18:30 น.",
        reservation: "ไม่ต้องจอง",
      },
    ],
    budget: {
      transport: "~320 บาท (Metro ~45 + ไปอากิฮาบาระ ~35 + Yurikamome ไป-กลับ ~235)",
      entrance: "2,100 เยน (~480 บาท) ขึ้นชมวิวสกายทรี",
      meals: "~1,500 บาท",
      total: "~2,300 บาท/คน",
    },
    activities: [
      {
        time: "10:00 น.",
        title: "โตเกียวสกายทรี (จุดชมวิว)",
        photo: "skytree",
        address: "1 Chome-1-2 Oshiage, Sumida-ku, Tokyo",
        transportation: "รถไฟใต้ดิน / Toei Asakusa Line",
        duration: "25 นาที",
        lat: 35.7101,
        lng: 139.8107,
      },
      {
        time: "12:15 น.",
        title: "มื้อเที่ยงย่านสกายทรี",
        transportation: "เดิน",
        note: "ที่ Tokyo Solamachi ใต้สกายทรีมีร้านอาหารและฟู้ดคอร์ทให้เลือกหลายร้าน",
        mapsQuery: "restaurants Tokyo Solamachi",
      },
      {
        time: "13:15 น.",
        title: "ย่านอากิฮาบาระ (เครื่องใช้ไฟฟ้า & อนิเมะ)",
        photo: "akihabara",
        address: "1 Chome Sotokanda, Chiyoda-ku, Tokyo",
        transportation: "รถไฟ",
        duration: "20 นาที",
        lat: 35.6984,
        lng: 139.7731,
      },
      {
        time: "15:45 น.",
        title: "Gundam Base Tokyo (ที่ DiverCity)",
        photo: "gundam",
        address: "1 Chome-1-10 Aomi, Koto-ku, Tokyo",
        transportation: "Yurikamome Line",
        duration: "30 นาที",
        lat: 35.6255,
        lng: 139.7758,
      },
      {
        time: "17:15 น.",
        title: "DiverCity Tokyo Plaza (ช้อปปิ้ง)",
        transportation: "เดิน (ตึกเดียวกับ Gundam Base)",
      },
      {
        time: "19:15 น.",
        title: "อาหารเย็นย่านอุเอโนะ",
        transportation: "Yurikamome + รถไฟใต้ดิน",
        duration: "45 นาที",
        note: "ลองร้านยากินิกุอย่าง Gyukaku หรือกลับไปเดินเล่น Ueno Yokocho อีกรอบ",
        mapsQuery: "restaurants near Ueno Station Tokyo",
      },
    ],
  },
  {
    day: 5,
    date: "9 ธ.ค.",
    weekday: "พุธ",
    title: "อุเอโนะ - วันเดินทางกลับ",
    color: "#7c3aed",
    transportLegs: [
      {
        mode: "Keisei Skyliner (Keisei Ueno → สนามบินนาริตะ)",
        ticket: "ตั๋ว Skyliner (ที่นั่งกำหนด)",
        price: "2,570 เยน (~590 บาท) เที่ยวเดียว",
        time: "~13:00 น. (รถออกทุก 20–40 นาที)",
        reservation: "แนะนำจอง",
        note: "ถ้าซื้อคู่กับขาไปเป็นตั๋วไป-กลับตั้งแต่วันแรก จะถูกกว่าซื้อแยก (~4,480 เยน ไป-กลับ)",
      },
    ],
    budget: {
      transport: "~590 บาท (Keisei Skyliner เที่ยวเดียว)",
      entrance: "600 เยน (~140 บาท) สวนสัตว์อุเอโนะ",
      meals: "~750 บาท (ครึ่งวัน)",
      total: "~1,480 บาท/คน",
    },
    activities: [
      {
        time: "08:15 น.",
        title: "เช็กเอาต์ & ฝากกระเป๋าที่โรงแรม",
        lat: 35.7128,
        lng: 139.7825,
      },
      {
        time: "09:30 น.",
        title: "สวนสัตว์อุเอโนะ",
        photo: "uenozoo",
        address: "9-83 Uenokoen, Taito-ku, Tokyo",
        transportation: "เดิน",
        duration: "15 นาที",
        lat: 35.7166,
        lng: 139.7713,
      },
      {
        time: "11:00 น.",
        title: "ช้อปปิ้งตลาดอาเมะโยโกะ (รอบสุดท้าย)",
        photo: "ameyoko",
        note: "ถ้ากระเป๋าไม่พอใส่ของฝาก แถวนี้มีร้านขายกระเป๋าเดินทาง (ดูส่วน “ซื้อกระเป๋าเดินทางที่ไหน”)",
        address: "4 Chome-10-11 Ueno, Taito-ku, Tokyo",
        transportation: "เดิน",
        lat: 35.7099,
        lng: 139.7746,
      },
      {
        time: "11:35 น.",
        title: "มื้อเที่ยง",
        transportation: "เดิน",
        note: "ทานง่ายๆ ที่ตลาดอาเมะโยโกะก่อนออกเดินทาง มีทั้งของกินเล่นและร้านอาหารเล็กๆ",
        mapsQuery: "restaurants near Ameyoko Ueno Tokyo",
      },
      {
        time: "12:40 น.",
        title: "รับกระเป๋าที่โรงแรม",
        transportation: "เดิน",
        lat: 35.7128,
        lng: 139.7825,
      },
      {
        time: "14:00 น.",
        title: "ถึงสนามบินนาริตะ (NRT) Terminal 1",
        photo: "narita",
        transportation: "Keisei Skyliner",
        duration: "41 นาที",
        lat: 35.772,
        lng: 140.3929,
      },
      {
        time: "14:10 น.",
        title: "ยืนยันคืนภาษี (Tax Refund) กับศุลกากร — ต้องทำก่อนโหลดกระเป๋า",
        note: "ใช้ตู้ Kiosk Tax Refund หรือ Visit Japan Web เตรียมพาสปอร์ต ใบเสร็จ และของที่ซื้อให้พร้อม",
      },
      {
        time: "14:30 น.",
        title: "เช็กอิน & ผ่านตรวจคนเข้าเมือง",
      },
      {
        time: "17:00 น.",
        title: "ออกเดินทางจากนาริตะ - เที่ยวบิน ZIPAIR ZG51 กลับกรุงเทพฯ",
      },
      { time: "22:15 น.", title: "ถึงกรุงเทพฯ (BKK)" },
    ],
  },
];

export const trainGuide: TrainGuideEntry[] = [
  {
    name: "Keisei Skyliner",
    usedOn: "วันที่ 1, วันที่ 5",
    type: "รถไฟด่วนพิเศษ (Limited Express)",
    reservation: "ต้องจอง",
    seating: "นั่งอย่างเดียว ที่นั่งกำหนดทุกที่ ไม่มียืน",
    cards: "ตั๋ว Skyliner เฉพาะเท่านั้น (แตะบัตร IC ขึ้นไม่ได้)",
    note: "ซื้อออนไลน์ล่วงหน้าหรือที่เคาน์เตอร์ Keisei ในสนามบิน",
  },
  {
    name: "Tokyo Metro (สาย Ginza / Hibiya)",
    usedOn: "วันที่ 1, วันที่ 2",
    type: "รถไฟใต้ดินธรรมดา",
    reservation: "ไม่ต้องจอง",
    seating: "ยืนปกติ ที่นั่งแบบใครมาก่อนได้ก่อน",
    cards: "บัตร IC (Suica/Pasmo), Tokyo Subway 72-hr Ticket, ตั๋วเที่ยวเดียว",
  },
  {
    name: "Toei Asakusa Line",
    usedOn: "วันที่ 4",
    type: "รถไฟใต้ดินธรรมดา",
    reservation: "ไม่ต้องจอง",
    seating: "ยืนปกติ ที่นั่งแบบใครมาก่อนได้ก่อน",
    cards: "บัตร IC (Suica/Pasmo), Tokyo Subway 72-hr Ticket, ตั๋วเที่ยวเดียว",
  },
  {
    name: "JR Yamanote Line",
    usedOn: "วันที่ 2, วันที่ 4",
    type: "รถไฟธรรมดา (สายวงกลม)",
    reservation: "ไม่ต้องจอง",
    seating: "ยืนปกติ ช่วงเร่งด่วนแน่นมาก",
    cards: "บัตร IC (Suica/Pasmo), ตั๋ว JR เที่ยวเดียว — Tokyo Subway Ticket ใช้ไม่ได้ (เป็นสาย JR ไม่ใช่ Metro)",
  },
  {
    name: "JR Yokosuka Line",
    usedOn: "วันที่ 3",
    type: "รถไฟธรรมดา (Rapid)",
    reservation: "ไม่ต้องจอง (มีอัพเกรดจ่ายเพิ่ม)",
    seating: "ยืนปกติในตู้ธรรมดา หรืออัพเกรดตู้ Green Car จ่ายเพิ่มเพื่อรับรองที่นั่ง",
    cards: "บัตร IC (Suica/Pasmo), ตั๋ว JR เที่ยวเดียว",
    note: "Green Car ไม่ใช่การจองล่วงหน้า แต่ซื้อตั๋วเสริมหน้างานหรือแตะบัตร IC ที่เครื่องอ่าน Green Car",
  },
  {
    name: "Enoden (Enoshima Electric Railway)",
    usedOn: "วันที่ 3",
    type: "รถไฟท้องถิ่นคล้ายรถราง",
    reservation: "ไม่ต้องจอง",
    seating: "ยืนปกติ มักแน่นช่วงท่องเที่ยว/วันหยุด",
    cards: "บัตร IC (Suica/Pasmo), Enoden 1-Day Pass",
  },
  {
    name: "Yurikamome",
    usedOn: "วันที่ 4",
    type: "รถไฟไร้คนขับ (วิ่งอัตโนมัติ)",
    reservation: "ไม่ต้องจอง",
    seating: "ยืนปกติ",
    cards: "บัตร IC (Suica/Pasmo), Yurikamome 1-Day Pass — Tokyo Subway Ticket ใช้ไม่ได้",
  },
];

export const transitCards: TransitCard[] = [
  {
    id: "suica",
    name: "Suica",
    brand: "IC CARD",
    kind: "ic",
    colorFrom: "#0a8f4a",
    colorTo: "#065f34",
    usedFor:
      "แตะเข้า-ออกรถไฟ/รถบัสได้เกือบทุกสายในโตเกียว-คามาคุระ และจ่ายเงินในร้านสะดวกซื้อ/ตู้กดน้ำได้ด้วย",
    whereToBuy: "ตู้จำหน่ายตั๋วในสถานี JR หรือแอป Suica (เพิ่มลงมือถือได้ถ้าเป็น iPhone)",
    price:
      "บัตรใหม่ 2,000 เยน (มัดจำ 500 + เงินใช้จริง 1,500) หรือ Welcome Suica ไม่มีมัดจำ ใช้ได้ 28 วัน",
    topUp: "แนะนำเติมเพิ่มอีก 2,000–3,000 เยน/คน เติมขั้นต่ำครั้งละ 1,000 เยนที่ตู้เติมเงิน",
    note: "คืนบัตร+รับมัดจำคืนได้ที่เคาน์เตอร์ JR ก่อนกลับ (Welcome Suica คืนเงินไม่ได้)",
  },
  {
    id: "pasmo",
    name: "PASMO",
    brand: "IC CARD",
    kind: "ic",
    colorFrom: "#e6007e",
    colorTo: "#8a1a63",
    usedFor: "ใช้แทน Suica ได้ทุกอย่าง แตะรถไฟ/รถบัส/ร้านสะดวกซื้อ เลือกใช้ใบใดใบหนึ่งก็พอ",
    whereToBuy: "ตู้จำหน่ายตั๋วในสถานี Toei/Metro หรือแอป PASMO",
    price:
      "บัตรใหม่ 2,000 เยน (มัดจำ 500 + เงินใช้จริง 1,500) หรือ PASMO PASSPORT สำหรับนักท่องเที่ยว",
    topUp: "แนะนำเติมเพิ่มอีก 2,000–3,000 เยน/คน เติมขั้นต่ำครั้งละ 1,000 เยนที่ตู้เติมเงิน",
  },
  {
    id: "skyliner",
    name: "Keisei Skyliner",
    brand: "ตั๋วรถไฟ (ที่นั่งกำหนด)",
    kind: "ticket",
    colorFrom: "#1c3157",
    colorTo: "#0d1a33",
    usedFor: "สนามบินนาริตะ ↔ Keisei Ueno (ใช้วันที่ 1 และวันที่ 5)",
    whereToBuy: "เคาน์เตอร์ Keisei ที่สนามบิน หรือจองที่นั่งออนไลน์ล่วงหน้า",
    price: "2,570 เยน/เที่ยว หรือตั๋วไป-กลับ 4,480 เยน (ถูกกว่าซื้อแยก)",
    note: "แนะนำจองล่วงหน้าช่วงเร่งด่วน ไม่บังคับแต่ที่นั่งมีจำนวนจำกัด",
  },
  {
    id: "subway72",
    name: "Tokyo Subway Ticket",
    brand: "ตั๋วเหมา 72 ชม.",
    kind: "pass",
    colorFrom: "#0f766e",
    colorTo: "#0b4f4a",
    usedFor:
      "ขึ้น Tokyo Metro + Toei Subway ไม่จำกัดเที่ยวใน 72 ชม. เหมาะกับวันที่ 2 และวันที่ 4",
    whereToBuy: "เคาน์เตอร์นักท่องเที่ยวที่สนามบิน หรือเครื่องจำหน่ายตั๋วในสถานีรถไฟใต้ดิน",
    price: "1,500 เยน/คน (ราคาเดียว ไม่ต้องเติม)",
  },
  {
    id: "enoden",
    name: "Enoden 1-Day Pass",
    brand: "のりおりくん",
    kind: "pass",
    colorFrom: "#b45309",
    colorTo: "#7c3a08",
    usedFor: "นั่งรถไฟสาย Enoden เที่ยวรอบคามาคุระได้ไม่จำกัดเที่ยว (วันที่ 3)",
    whereToBuy: "เครื่องจำหน่ายตั๋วที่สถานี Enoden (เช่น สถานี Kamakura หรือ Fujisawa)",
    price: "800 เยน/คน (ราคาเดียว ไม่ต้องเติม)",
  },
  {
    id: "yurikamome",
    name: "Yurikamome 1-Day Pass",
    brand: "ตั๋วเหมาวัน",
    kind: "pass",
    colorFrom: "#2563eb",
    colorTo: "#1e3a8a",
    usedFor: "นั่งรถไฟไร้คนขับสาย Yurikamome ไป-กลับโอไดบะ (วันที่ 4)",
    whereToBuy: "เครื่องจำหน่ายตั๋วที่สถานี Shimbashi หรือ Toyosu",
    price: "820 เยน/คน (ราคาเดียว ไม่ต้องเติม)",
  },
];

export const climateInfo: ClimateInfo = {
  avgHigh: "~12°C",
  avgLow: "~5°C",
  rainfall: "น้อย (ธันวาคมเป็นฤดูแล้ง ท้องฟ้าโปร่งเกือบทุกวัน)",
  sunset: "~16:30 น. (มืดเร็ว)",
  summary:
    "อ้างอิงจากค่าเฉลี่ยภูมิอากาศย้อนหลัง ไม่ใช่พยากรณ์อากาศจริงของทริป (เดือนธันวาคมยังไม่มีพยากรณ์ล่วงหน้าไกลขนาดนี้) ควรเช็กพยากรณ์จริงอีกครั้งประมาณ 1 สัปดาห์ก่อนเดินทาง",
};

export const packingChecklist: PackingCategory[] = [
  {
    id: "clothing",
    title: "เสื้อผ้ากันหนาว",
    icon: "🧥",
    items: [
      "เสื้อโค้ทกันหนาว/กันลม (สำคัญที่สุด)",
      "เสื้อไหมพรมหรือฟลีซใส่ซ้อนข้างใน",
      "เสื้อกันหนาวชั้นใน (Heattech หรือเทียบเท่า)",
      "กางเกงขายาวเนื้อหนา",
      "ถุงเท้าหนา 5-6 คู่",
      "ผ้าพันคอ + หมวกไหมพรม + ถุงมือ",
      "รองเท้าใส่เดินสบาย กันน้ำได้เล็กน้อย",
    ],
  },
  {
    id: "docs",
    title: "เอกสารสำคัญ",
    icon: "📄",
    items: [
      "พาสปอร์ต (อายุเหลือ > 6 เดือน)",
      "ใบจองตั๋วเครื่องบิน + โรงแรม (ปริ้นท์หรือเซฟไฟล์ในมือถือ)",
      "Visit Japan Web QR Code",
      "ประกันการเดินทาง",
      "เงินสดเยน + บัตรเครดิต/เดบิต",
    ],
  },
  {
    id: "electronics",
    title: "อุปกรณ์อิเล็กทรอนิกส์",
    icon: "🔌",
    items: [
      "มือถือ + สายชาร์จ",
      "Power bank (พกขึ้นเครื่องเท่านั้น ห้ามโหลดใต้ท้องเครื่อง)",
      "eSIM หรือ Pocket WiFi",
      "ปลั๊กไฟ (ญี่ปุ่นใช้ปลั๊กแบบเดียวกับไทย แต่ไฟ 100V ตรวจสอบอุปกรณ์ก่อน)",
    ],
  },
  {
    id: "personal",
    title: "ของใช้ส่วนตัว",
    icon: "🧴",
    items: [
      "ยาประจำตัว + ยาสามัญ (แก้หวัด/แก้ปวด)",
      "ลิปมันและมอยส์เจอร์ไรเซอร์ (อากาศแห้งมาก)",
      "ครีมกันแดด",
      "อุปกรณ์อาบน้ำแบบพกพา",
    ],
  },
  {
    id: "misc",
    title: "อื่นๆ",
    icon: "🎒",
    items: [
      "กระเป๋าเป้ใบเล็กสำหรับเดินเที่ยวแต่ละวัน",
      "ร่มพับหรือเสื้อกันฝนบางเบา",
      "ถุงผ้าสำหรับใส่ของที่ซื้อ",
    ],
  },
];

export const budgetGrandTotal = {
  perPersonExcludingFlightHotel: "~9,900 บาท/คน (ไม่รวมค่าช้อปปิ้งส่วนตัว)",
  shoppingBudgetSuggestion: "~5,000–10,000 บาท/คน (ตามความต้องการส่วนตัว)",
  note: "ผลรวมนี้คำนวณจากยอด 'รวม/วัน' ของแต่ละวันด้านล่างโดยตรง (ค่าโดยสารรถไฟไป-กลับครบทุกขา + ค่าเข้าชมสถานที่ + ค่าอาหารวันละ ~1,500 บาท) ไม่รวมตั๋วเครื่องบินและค่าโรงแรม อัตราแลกเปลี่ยนโดยประมาณ 1 เยน ≈ 0.23 บาท",
};

export const transportationSummary = [
  { label: "สนามบิน ↔ อุเอโนะ", value: "Keisei Skyliner (41 นาที)" },
  { label: "เดินทางในเมือง", value: "JR Yamanote Line, Tokyo Metro, Toei Subway" },
  { label: "เดินทางไปคามาคุระ", value: "JR Yokosuka Line + Enoden Line" },
  { label: "เดินทางไปโอไดบะ", value: "Yurikamome Line" },
];

export const importantNotes = [
  "ควรถึงสนามบินอย่างน้อย 3 ชั่วโมงก่อนเที่ยวบินระหว่างประเทศ",
  "พกพาสปอร์ต ใบจองโรงแรม และตั๋วเครื่องบินขากลับติดตัวตลอดทริป",
  "กำหนดการนี้จัดทำเพื่อการท่องเที่ยวเท่านั้น อาจเปลี่ยนแปลงได้",
  "ทุกกิจกรรมขึ้นอยู่กับสภาพอากาศและเวลาทำการจริง ณ วันเดินทาง",
  "ของที่ซื้อแบบ Tax-Free ต้องยืนยันกับศุลกากรที่สนามบินก่อนโหลดกระเป๋า ไม่อย่างนั้นจะไม่ได้เงินภาษีคืน",
];

export type LocatedActivity = Activity & { lat: number; lng: number };

export function hasCoords(a: Activity): a is LocatedActivity {
  return typeof a.lat === "number" && typeof a.lng === "number";
}

/** Stops shown as numbered pins on the map (the hotel has its own pin). */
export function mapStops(day: Day): LocatedActivity[] {
  return day.activities
    .filter(hasCoords)
    .filter((a) => !(a.lat === accommodation.lat && a.lng === accommodation.lng));
}

export type TaxGuideSection = {
  id: string;
  icon: string;
  title: string;
  tone: "sky" | "amber" | "emerald" | "rose";
  items: string[];
};

/**
 * Tax refund guide. Japan switched to a "pay first, refund at departure" system for
 * purchases from 1 Nov 2026, so this trip (5–9 Dec 2026) falls under the new rules.
 * Info as of Nov 2026 — confirm details with each shop and the airport before travel.
 */
export const taxRefundGuide: TaxGuideSection[] = [
  {
    id: "new-system",
    icon: "🆕",
    title: "ระบบใหม่ (ใช้กับทริปนี้)",
    tone: "sky",
    items: [
      "ตั้งแต่ 1 พ.ย. 2569 ญี่ปุ่นเปลี่ยนเป็น “จ่ายก่อน คืนทีหลัง” — ร้านเก็บภาษีบริโภค 10% (อาหาร 8%) เต็มราคาก่อน แล้วค่อยได้เงินคืนหลังศุลกากรยืนยันที่สนามบินตอนขากลับ",
      "ซื้อขั้นต่ำ ¥5,000 (ไม่รวมภาษี) ต่อร้าน ต่อวัน — ของกินกับของใช้รวมยอดกันได้แล้ว",
      "ไม่มีถุงซีลแล้ว แกะใช้ได้ แต่ของที่กิน/ใช้หมดในญี่ปุ่นจะไม่ได้เงินคืน",
      "ต้องแสดงพาสปอร์ตตัวจริงตอนจ่ายเงิน (ร้านที่มีป้าย Tax-Free / 免税)",
    ],
  },
  {
    id: "shopping",
    icon: "🛍️",
    title: "ตอนช้อปปิ้ง",
    tone: "emerald",
    items: [
      "ถามร้านก่อนจ่ายว่าคืนเงินช่องทางไหน — บัตรเครดิต / โอนเงิน / แอป / เงินสดที่สนามบิน แล้วแต่ร้าน และบางเจ้ามีหักค่าธรรมเนียม",
      "เก็บใบเสร็จและเอกสาร Tax-Free ทุกใบไว้ด้วยกัน",
      "เงินคืนคิดเป็นรายใบเสร็จ — ถ้าของในใบเสร็จหายไปชิ้นเดียวอาจไม่ได้คืนทั้งใบ ของที่ตั้งใจจะใช้ระหว่างทริปให้แยกบิล",
      "ต้องมีเงิน/วงเงินบัตรพอจ่ายภาษีล่วงหน้า ~10% ของยอดซื้อ",
      "ร้านที่คนไทยนิยม: Don Quijote, Bic Camera, Yodobashi, Uniqlo, Matsumoto Kiyoshi, ห้างใหญ่ย่านชินจูกุ/กินซ่า",
    ],
  },
  {
    id: "airport",
    icon: "🛫",
    title: "ที่สนามบินนาริตะ (วันกลับ 9 ธ.ค.)",
    tone: "amber",
    items: [
      "ต้องยืนยันกับศุลกากร “ก่อนเช็กอินโหลดกระเป๋า” — โหลดไปแล้วทำไม่ได้ เพราะเจ้าหน้าที่อาจขอดูของ",
      "ทำได้ที่ตู้ Kiosk Tax Refund ในอาคารผู้โดยสาร หรือทำผ่าน Visit Japan Web ในมือถือ (ต้องลงทะเบียนไว้ก่อน)",
      "เผื่อเวลาเพิ่ม 30–60 นาที ก่อนเที่ยวบิน ZG51 (17:00 น.) — ตามแผนถึงสนามบิน 14:00 น. มีเวลาทำขั้นตอนนี้ก่อนเช็กอิน",
      "เงินคืนเข้าตามช่องทางที่เลือกไว้ตอนซื้อ อาจใช้เวลาหลายวันหลังกลับถึงไทย",
    ],
  },
  {
    id: "thai-customs",
    icon: "🇹🇭",
    title: "ขากลับเข้าไทย (ศุลกากรไทย)",
    tone: "rose",
    items: [
      "ของใช้ส่วนตัวรวมไม่เกิน 20,000 บาท/คน ได้รับยกเว้นอากร — เกินกว่านั้นต้องเดินช่องแดงและสำแดง",
      "เครื่องดื่มแอลกอฮอล์ไม่เกิน 1 ลิตร และบุหรี่ไม่เกิน 200 มวน ต่อคน",
      "ยา อาหารเสริม เครื่องสำอาง นำเข้าได้ในปริมาณใช้เอง ห้ามนำมาขาย",
      "ของแบรนด์เนม/อุปกรณ์อิเล็กทรอนิกส์ราคาสูง เก็บใบเสร็จไว้เผื่อเจ้าหน้าที่ขอดู",
    ],
  },
];

export type LuggageShop = {
  name: string;
  area: string;
  nearDay: string;
  tier: "ประหยัด" | "ปานกลาง" | "ปานกลาง–สูง" | "สูง";
  description: string;
  mapsQuery: string;
};

/** Where to buy an extra suitcase along the route (search links rather than fixed branches). */
export const luggageShops: LuggageShop[] = [
  {
    name: "Don Quijote (ดองกี้)",
    area: "อุเอโนะ / อาซากุสะ / อากิฮาบาระ",
    nearDay: "ทุกวัน (ใกล้โรงแรม)",
    tier: "ประหยัด",
    description:
      "ร้านลดราคาที่มีเกือบทุกย่าน หลายสาขาเปิดดึกหรือ 24 ชม. มีกระเป๋าเดินทางหลายขนาดให้เลือก และทำ Tax-Free ได้",
    mapsQuery: "Don Quijote near Ueno Station Tokyo",
  },
  {
    name: "ร้านกระเป๋าย่านอาเมะโยโกะ",
    area: "อุเอโนะ (เดินจากโรงแรมได้)",
    nearDay: "วันที่ 1 และ 5",
    tier: "ประหยัด",
    description: "ในตลาดมีร้านขายกระเป๋าและของใช้เดินทาง สะดวกซื้อเช้าวันกลับก่อนไปสนามบิน",
    mapsQuery: "suitcase shop Ameyoko Ueno Tokyo",
  },
  {
    name: "Akky (Duty Free)",
    area: "อากิฮาบาระ",
    nearDay: "วันที่ 4",
    tier: "ประหยัด",
    description: "ร้านดิวตี้ฟรีสำหรับนักท่องเที่ยวย่านอากิฮาบาระ มีกระเป๋าเดินทางราคาถูกรวมอยู่กับของอื่นๆ",
    mapsQuery: "Akky duty free Akihabara",
  },
  {
    name: "Yodobashi Akiba / Bic Camera",
    area: "อากิฮาบาระ / ชินจูกุ / อุเอโนะ",
    nearDay: "วันที่ 2 และ 4",
    tier: "ปานกลาง–สูง",
    description:
      "ห้างเครื่องใช้ไฟฟ้าที่มีแผนกกระเป๋าเดินทางแบรนด์ญี่ปุ่นและแบรนด์สากล ได้แต้มสะสม และทำ Tax-Free ได้",
    mapsQuery: "Yodobashi Akiba suitcase",
  },
  {
    name: "MUJI",
    area: "หลายสาขาในโตเกียว",
    nearDay: "ระหว่างทริป",
    tier: "ปานกลาง",
    description: "กระเป๋าเดินทางล้อลื่นแบบเรียบๆ ที่คนไทยนิยม ดูของจริงก่อนซื้อได้ (สต๊อกแต่ละสาขาไม่เท่ากัน)",
    mapsQuery: "MUJI store near Ueno Tokyo",
  },
  {
    name: "ร้านในสนามบินนาริตะ",
    area: "สนามบินนาริตะ",
    nearDay: "วันที่ 5 (ทางเลือกสุดท้าย)",
    tier: "สูง",
    description: "มีขาย แต่ตัวเลือกน้อยและแพงกว่าในเมือง ถ้าซื้อที่นี่ต้องย้ายของก่อนเช็กอินและก่อนทำเรื่องคืนภาษี",
    mapsQuery: "luggage store Narita Airport",
  },
];

export const luggageTips: string[] = [
  "ขากลับ (ZG51) โหลดกระเป๋าได้คนละ 30 กก. (3 คนรวม 90 กก.) — แต่ละคนอย่าให้เกิน ถ้าเกินต้องจ่ายค่าน้ำหนักเพิ่มที่สนามบิน ซึ่งมักแพงกว่าซื้อเพิ่มออนไลน์ล่วงหน้า",
  "ถือขึ้นเครื่องได้อีกคนละ 2 ใบ รวมไม่เกิน 7 กก. — ของหนักแต่เล็ก (เช่น ขนม/เครื่องสำอาง) ย้ายมาใส่กระเป๋าถือได้ แต่ของเหลวเกิน 100 มล. ต้องอยู่ในกระเป๋าโหลด",
  "ชั่งกระเป๋าก่อนออกจากโรงแรม — ถามขอยืมตาชั่งที่ฟรอนต์ได้ หรือซื้อตาชั่งกระเป๋าแบบพกพาที่ Don Quijote",
  "น้ำหนักนับเป็นรายคน — ถ้าใครของเยอะ ให้ย้ายไปใส่กระเป๋าเพื่อนที่ยังเหลือน้ำหนัก แทนการจ่ายค่าน้ำหนักเกิน",
  "ถ้าซื้อกระเป๋าใบที่ 2 มาโหลด น้ำหนักรวมทุกใบของคนนั้นยังต้องไม่เกิน 30 กก. — เช็กในหน้าการจองว่าโหลดได้คนละกี่ใบ",
  "ซื้อกระเป๋าใบใหม่ช่วงเย็นวันที่ 4 หรือเช้าวันที่ 5 ใกล้โรงแรม จะได้ไม่ต้องลากไปทั้งทริป",
  "กระเป๋าเดินทางนับรวมยอด Tax-Free ได้ — ถ้าซื้อพร้อมของอื่นในร้านเดียวกัน วันเดียวกัน ให้ครบ ¥5,000 ก็ขอคืนภาษีได้",
  "แพ็กของที่ขอคืนภาษีให้หยิบง่าย เพราะต้องยืนยันกับศุลกากรก่อนเช็กอิน",
];
