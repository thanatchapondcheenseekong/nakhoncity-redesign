import pr1Img from "../assets/pr1.png";
import pr2Img from "../assets/pr2.png";
import pr3Img from "../assets/pr3.png";
import pr4Img from "../assets/pr4.png";

export const homeBannersData = [
  {
    id: 1,
    zone: "hero_banner",
    badge_label: null,
    title_th: "ช่องทางการติดตามข้อมูลข่าวสาร เทศบาลนครนครศรีธรรมราช",
    media_url: pr1Img,
    link_url: "/contact",
    sort_order: 1,
    is_active: true,
  },
  {
    id: 2,
    zone: "hero_banner",
    badge_label: null,
    title_th: "แบนเนอร์ที่ 2",
    media_url: pr2Img,
    link_url: "/news",
    sort_order: 2,
    is_active: true,
  },
  {
    id: 3,
    zone: "ticker_bar",
    badge_label: "กิจกรรม",
    title_th:
      'เทศบาลนครนครศรีธรรมราช จัดกิจกรรม "ตลาดสร้างสุขเมืองคอน" อาหารพื้นถิ่น ทุกวันเสาร์ 15.00 - 21.00 น. ณ ริมกำแพงเมือง',
    media_url: null,
    link_url: "/news/1",
    sort_order: 1,
    is_active: true,
  },
  {
    id: 4,
    zone: "pr_left",
    badge_label: null,
    title_th: "ช่องทางการติดตามข้อมูลข่าวสาร",
    media_url: pr3Img, 
    link_url: "/contact",
    sort_order: 1,
    is_active: true,
  },
  {
    id: 5,
    zone: "pr_left",
    badge_label: null,
    title_th: "เทศกาลบุญสารทเดือนสิบ ประจำปี 2569",
    media_url: pr4Img,
    link_url: "/news/2",
    sort_order: 2,
    is_active: true,
  },
];

export const homeMultimediaPost = {
  id: 101,
  doc_no: "PR-2569/01",
  category: "multimedia",
  title_th: "วิดีทัศน์แนะนำเทศบาลนครนครศรีธรรมราช",
  content_html:
    "ติดตามข่าวสาร กิจกรรม และโครงการพัฒนาเมืองของเทศบาลนครนครศรีธรรมราช พร้อมสาระความรู้และบริการประชาชนผ่านช่องทางสื่อมัลติมีเดียของเรา เพื่อความสะดวกและเข้าถึงข้อมูลได้อย่างรวดเร็ว",
  youtube_url: "https://www.youtube.com/watch?v=OW_DRi8WraU",
  is_pinned: true,
  published_at: "2026-12-17 09:00:00",
};

export const homeServiceLinks = [
  {
    id: 1,
    section: "box6",
    tab_name: "service",
    title_th: "CCTV Traffic",
    subtitle: "กล้องวงจรปิดจราจร เทศบาลนครฯ",
    url: "https://nstcctv.nakhoncity.org/",
    sort_order: 1,
  },
  {
    id: 2,
    section: "box6",
    tab_name: "service",
    title_th: "แจ้งเรื่องร้องเรียน",
    subtitle: "แจ้งปัญหา ความเดือดร้อน",
    url: "/complaints",
    sort_order: 2,
  },
  {
    id: 3,
    section: "box6",
    tab_name: "service",
    title_th: "รวม Link",
    subtitle: "รวมลิงก์บริการ ของเทศบาลนครฯ",
    url: "/links",
    sort_order: 3,
  },
  {
    id: 4,
    section: "box6",
    tab_name: "service",
    title_th: "ดาวน์โหลดคำร้อง",
    subtitle: "คำร้องสำหรับติดต่อ บริการจากเทศบาลนครฯ",
    url: "/downloads",
    sort_order: 4,
  },
  {
    id: 5,
    section: "box6",
    tab_name: "service",
    title_th: "City Radio",
    subtitle: "วิทยุเทศบาลนครฯ FM 88.50 MHz",
    url: "https://www.nakhoncity.org/radio.php",
    sort_order: 5,
  },
  {
    id: 6,
    section: "box6",
    tab_name: "service",
    title_th: "บริการ/หน่วยงาน",
    subtitle: "บริการและหน่วยงาน ในสังกัดเทศบาลนครฯ",
    url: "/services-directory",
    sort_order: 6,
  },
];

export const homeHighlightNews = [
  {
    id: 201,
    category: "ข่าวประชาสัมพันธ์",
    title_th:
      "เทศบาลนครนครศรีธรรมราช ลงพื้นที่ตรวจเยี่ยมและซ่อมแซมระบบไฟฟ้าส่องสว่างเพื่อความปลอดภัย",
    cover_media_url: "/assets/news-1.png",
    is_pinned: true,
    published_at: "19 พ.ย. 2569",
  },
  {
    id: 202,
    category: "ข่าวประชาสัมพันธ์",
    title_th:
      "เร่งซ่อมแซมไฟฟ้าชำรุด เพิ่มแสงสว่าง สร้างความปลอดภัยในชุมชนเขตเทศบาลนครฯ",
    cover_media_url: "/assets/news-2.png",
    is_pinned: true,
    published_at: "19 พ.ย. 2569",
  },
  {
    id: 203,
    category: "ข่าวประชาสัมพันธ์",
    title_th:
      "โครงการประชุมประชาคมนครศรีธรรมราช รับฟังความคิดเห็นเพื่อพัฒนาเมืองอย่างยั่งยืน",
    cover_media_url: "/assets/news-3.png",
    is_pinned: true,
    published_at: "19 พ.ย. 2569",
  },
];

export const newsTabs = [
  "ข่าวประชาสัมพันธ์",
  "ข่าวประกวดราคา",
  "ข่าวฝาก",
  "ข่าวรับสมัครงาน",
  "ข่าวเลือกตั้ง",
];

export const homeTabNews = [
  // ข่าวประชาสัมพันธ์
  { id: 301, category: "ข่าวประชาสัมพันธ์", title_th: "ประชาสัมพันธ์กำหนดการฉีดวัคซีนป้องกันโรคพิษสุนัขบ้า ประจำปี 2569", published_at: "19 พ.ย. 2569" },
  { id: 302, category: "ข่าวประชาสัมพันธ์", title_th: "แจ้งปิดปรับปรุงระบบประปาชั่วคราว บริเวณถนนราชดำเนิน วันที่ 25 พ.ย. 2569", published_at: "19 พ.ย. 2569" },
  { id: 303, category: "ข่าวประชาสัมพันธ์", title_th: "ขอเชิญร่วมงานประเพณีลอยกระทงเทศบาลนครนครศรีธรรมราช ประจำปี 2569", published_at: "19 พ.ย. 2569" },
  { id: 304, category: "ข่าวประชาสัมพันธ์", title_th: "เปิดรับลงทะเบียนเบี้ยยังชีพผู้สูงอายุ ประจำปีงบประมาณ 2570", published_at: "19 พ.ย. 2569" },
  { id: 305, category: "ข่าวประชาสัมพันธ์", title_th: "สรุปผลการดำเนินงานโครงการพัฒนาพื้นที่สีเขียวและสวนสาธารณะ", published_at: "19 พ.ย. 2569" },
  // ข่าวประกวดราคา
  { id: 306, category: "ข่าวประกวดราคา", title_th: "ประกาศประกวดราคาจ้างก่อสร้างปรับปรุงผิวจราจรแอสฟัลต์คอนกรีต", published_at: "18 พ.ย. 2569" },
  { id: 307, category: "ข่าวประกวดราคา", title_th: "ประกาศผู้ชนะการเสนอราคา จัดซื้อรถบรรทุกขยะมูลฝอยแบบอัดท้าย", published_at: "17 พ.ย. 2569" },
  // ข่าวฝาก
  { id: 308, category: "ข่าวฝาก", title_th: "ขอเชิญร่วมบริจาคโลหิต ณ ศาลาประชาคมเทศบาลนครนครศรีธรรมราช", published_at: "16 พ.ย. 2569" },
  // ข่าวรับสมัครงาน
  { id: 309, category: "ข่าวรับสมัครงาน", title_th: "ประกาศรับสมัครพนักงานจ้างตามภารกิจ ตำแหน่งผู้ช่วยเจ้าพนักงานธุรการ", published_at: "15 พ.ย. 2569" },
  // ข่าวเลือกตั้ง
  { id: 310, category: "ข่าวเลือกตั้ง", title_th: "ประกาศรายชื่อผู้มีสิทธิเลือกตั้งสมาชิกสภาเทศบาลนครนครศรีธรรมราช", published_at: "14 พ.ย. 2569" },
];

export const homeVisitorStats = {
  today: 67,
  this_week: 568,
  this_month: 3109,
  total: 442387,
};

export const prActivitiesData = Array.from({ length: 64 }, (_, index) => ({
  id: 400 + index + 1,
  category: "ข่าวประชาสัมพันธ์",
  title_th:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor",
  cover_media_url: null, // เมื่อต่อ API จริงให้ดึงจาก media_files.file_path
  published_at: "19 พ.ย. 2569",
}));