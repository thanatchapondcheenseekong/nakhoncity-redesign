import { useMemo, useState } from "react";

const BASE_OLD_SITE = "https://www.nakhoncity.org/";

const buildHref = (path) =>
  path.startsWith("http") ? path : `${BASE_OLD_SITE}${path}`;

const DownloadIcon = () => (
  <svg
    className="h-4 w-4 sm:h-5 sm:w-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg
    className="h-4 w-4 sm:h-5 sm:w-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const isDownloadLink = (item) =>
  Boolean(item.type) ||
  /\.(pdf|docx?|xlsx?|pptx?|zip|csv)(\?|#|$)/i.test(item.href);

const LINK_CATEGORIES = [
  {
    id: "services",
    name: "บริการประชาชน",
    items: [
      { id: 44, title: "คู่มือประชาชน", href: "citizen-guide.php" },
      { id: 2, title: "คู่มือติดต่อราชการ เทศบาลนครนครศรีฯ", href: "document/2565/83652_compressed.pdf", type: "PDF" },
      { id: 29, title: "E-Service (บริการออนไลน์ / ชำระค่าน้ำ)", href: "Paywaterbills.php" },
      { id: 15, title: "ดูการจราจรผ่านกล้อง CCTV", href: "https://nstcctv.nakhoncity.org/" },
      { id: 50, title: "แบบบัญชีราคาประเมินทุนทรัพย์ของที่ดินและสิ่งปลูกสร้าง", href: "exam.php" },
      { id: 45, title: "งานกองสวัสดิการสังคม", href: "benefit67.php" },
      { id: 36, title: "การรับฟังความคิดเห็น", href: "comment.php" },
      { id: 37, title: "การเปิดโอกาสให้เกิดการมีส่วนร่วม", href: "participate.php" },
      { id: 16, title: "สำรวจความพึงพอใจ", href: "satisfaction1.php" },
      { id: 25, title: "คำถามที่พบบ่อย (FAQs)", href: "q&a.php" },
    ],
  },
  {
    id: "plans",
    name: "แผนงานและบุคลากร",
    items: [
      { id: 18, title: "แผนพัฒนาเทศบาลนครนครศรีธรรมราช", href: "new-plan.php" },
      { id: 7, title: "แผนการดำเนินงานประจำปีงบประมาณ", href: "planyear.php" },
      { id: 1, title: "รายงานการติดตามและประเมินผลแผนพัฒนาฯ", href: "follow.php" },
      { id: 3, title: "รายงานผลสัมฤทธิ์ภารกิจของเทศบาลประจำปี", href: "reportr.php" },
      { id: 13, title: "รายงานผลการดำเนินงานประจำปี", href: "performance.php" },
      { id: 21, title: "รายงานการติดตามผลการแก้ไขปัญหาเร่งด่วน", href: "Troubleshooting.php" },
      { id: 31, title: "แผนการบริหารจัดการความเสี่ยง", href: "risk.php" },
      { id: 35, title: "คู่มือการปฏิบัติงาน", href: "manual.php" },
      { id: 30, title: "การบริหารทรัพยากรบุคคล", href: "HRManagement.php" },
      { id: 42, title: "แผนอัตรากำลัง", href: "powerplan.php" },
      { id: 43, title: "แผนพัฒนาบุคลากร", href: "personneldevelopmentplan.php" },
    ],
  },
  {
    id: "budget",
    name: "งบประมาณและการเงิน",
    items: [
      { id: 11, title: "เทศบัญญัติงบประมาณรายจ่ายประจำปี", href: "new-ordinance67.php" },
      { id: 4, title: "การบริหารเงินงบประมาณ", href: "spend.php" },
      { id: 47, title: "ประกาศรายงานการรับ - จ่ายเงิน", href: "Income-expenses.php" },
      { id: 48, title: "ประกาศการใช้เงินสะสม", href: "stackmoney.php" },
      { id: 8, title: "แผนปฏิบัติการจัดซื้อ จัดจ้าง", href: "planmany.php" },
      { id: 17, title: "สรุปผลการจัดซื้อจัดจ้าง", href: "Purchase_report.php" },
    ],
  },
  {
    id: "transparency",
    name: "ความโปร่งใสและกฎหมาย",
    items: [
      { id: 9, title: "ร้องเรียนการทุจริต", href: "corrupt.php" },
      { id: 19, title: "การป้องกันการทุจริต", href: "suppress.php" },
      { id: 24, title: "เจตจำนงสุจริตของผู้บริหาร", href: "intent.php" },
      { id: 39, title: "มาตรการความโปร่งใส", href: "transparent.php" },
      { id: 40, title: "No Gift Policy งดรับ งดให้", href: "nogiftPolicy1.php" },
      { id: 26, title: "การส่งเสริมคุณธรรม จริยธรรม หน่วยงานในองค์กร", href: "promote_virtue.php" },
      { id: 12, title: "นโยบายคุ้มครองข้อมูลส่วนบุคคล", href: "personal_information.php" },
      { id: 10, title: "กฎหมายน่ารู้", href: "law.php" },
      { id: 32, title: "เทศบัญญัติ", href: "ordinance1.php" },
    ],
  },
  {
    id: "culture",
    name: "ท่องเที่ยวและการศึกษา",
    items: [
      { id: 6, title: "ท่องเที่ยวเมืองนคร", href: "traval.php" },
      { id: 14, title: "นั่งรถชมเมือง", href: "document/2565/252651.pdf", type: "PDF" },
      { id: 20, title: "พิพิธภัณฑ์เมืองนครศรีธรรมราช", href: "http://museum.nakhoncity.org/" },
      { id: 33, title: "ฐานข้อมูลภูมิปัญญาท้องถิ่น", href: "local_wisdom.php" },
      { id: 34, title: "ผลงานวิชาการครูเทศบาล", href: "technical.php" },
      { id: 46, title: "ลานกีฬาชุมชน", href: "sport67.php" },
      { id: 49, title: "สนามฟุตซอลเทศบาลนครนครศรีธรรมราช", href: "futsal69.php" },
    ],
  },
  {
    id: "community",
    name: "ข่าวสารและข้อมูลเมือง",
    items: [
      { id: 23, title: "เอกสารประชาสัมพันธ์", href: "warasan.php" },
      { id: 27, title: "ข้อมูลข่าวสารเพื่อสารการรับรู้สู่ชุมชน", href: "http://www.pr.moi.go.th/index-pr.htm" },
      { id: 38, title: "ข้อมูลตลาดในเทศบาลนครนครศรีธรรมราช", href: "document/2565/24365.pdf", type: "PDF" },
      { id: 22, title: "ฐานข้อมูลแหล่งรองรับมลพิษด้านน้ำเสีย", href: "document/270661.pdf", type: "PDF" },
      { id: 41, title: "การใช้พลังงานไฟฟ้า", href: "document/2565/2946522.pdf", type: "PDF" },
      { id: 5, title: "หลักปรัชญาเศรษฐกิจพอเพียง", href: "sufficiency.php" },
      {
        id: 28,
        title: "ร่วมคิด ร่วมทำ ร่วมปรับเปลี่ยน สู่ความยั่งยืนของไทยและโลกเรา (คลังข้อมูล)",
        href: "https://drive.google.com/drive/folders/1xnQPAhZgRREklMUM2eMWK5C7FAHmCKRY",
      },
    ],
  },
];

function AllLinks() {
  const [activeTab, setActiveTab] = useState(LINK_CATEGORIES[0].id);
  const [searchQuery, setSearchQuery] = useState("");

  const currentCategory = useMemo(
    () => LINK_CATEGORIES.find((cat) => cat.id === activeTab) || LINK_CATEGORIES[0],
    [activeTab]
  );

  const displayedItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return currentCategory.items;
    return LINK_CATEGORIES.flatMap((cat) =>
      cat.items.filter((item) => item.title.toLowerCase().includes(q))
    );
  }, [currentCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-6 xl:py-14">
      <div className="mx-auto max-w-[1140px]">
        <div className="mb-8 text-center xl:mb-10">
          <h1 className="mt-4 text-center text-lg font-semibold text-gray-900 underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:text-xl xl:mt-8 xl:text-2xl xl:underline-offset-[15px]">
            รวม Link บริการ
          </h1>
        </div>

        {/* ช่องค้นหาลิงก์แบบเรียบง่าย */}
        <div className="mb-4 flex justify-end">
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาลิงก์หรือบริการ..."
              className="w-full rounded-xl border border-gray-200 bg-white py-2 pr-4 pl-9 text-xs text-gray-700 outline-none transition focus:border-[#1EAA44] focus:ring-2 focus:ring-[#1EAA44]/20 sm:text-sm"
            />
            <svg
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M16.65 10.5a6.15 6.15 0 11-12.3 0 6.15 6.15 0 0112.3 0z"
              />
            </svg>
          </div>
        </div>

        {/* กล่อง Tab สีเขียวแบบเดียวกับหน้าข่าว / ดาวน์โหลดคำร้อง */}
        <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_6px_24px_rgba(0,0,0,0.08)] sm:rounded-[28px]">
          <div className="flex overflow-x-auto bg-[#1EAA44] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {LINK_CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id && !searchQuery.trim();
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(cat.id);
                    setSearchQuery("");
                  }}
                  className={`shrink-0 cursor-pointer whitespace-nowrap px-4 py-3 text-[11px] transition-colors sm:flex-1 sm:px-3 sm:py-3.5 sm:text-xs xl:px-4 xl:py-4 xl:text-[15px] ${
                    isActive
                      ? "rounded-t-2xl bg-white font-medium text-[#1EAA44]"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          <div className="min-h-[280px] px-5 py-3 sm:px-10 sm:py-5 xl:px-12 xl:py-6">
            {displayedItems.length > 0 ? (
              <ul className="divide-y divide-gray-200">
                {displayedItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={buildHref(item.href)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-3.5 text-left text-xs text-gray-800 transition-colors hover:text-[#1EAA44] sm:py-4 sm:text-sm xl:py-5 xl:text-base"
                    >
                      <span className="min-w-0 flex-1 break-words">
                        {item.title}
                      </span>
                      <span className="flex shrink-0 items-center text-gray-400 transition-colors group-hover:text-[#1EAA44]">
                        {isDownloadLink(item) ? (
                          <DownloadIcon />
                        ) : (
                          <ExternalLinkIcon />
                        )}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex h-[220px] items-center justify-center text-xs text-gray-400 sm:text-sm">
                ไม่พบลิงก์ที่ตรงกับคำค้นหา "{searchQuery}"
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default AllLinks;