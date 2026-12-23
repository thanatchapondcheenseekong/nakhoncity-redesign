import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  budgetYearsData,
  complaintStatsData,
  complaintArchive2564Data,
} from "../../Data/dashboardData";
import { apiFetch } from "../../api/client";

const DownloadIcon = () => (
  <svg
    className="h-4 w-4 shrink-0 text-gray-400 transition-colors group-hover:text-[#1EAA44] sm:h-5 sm:w-5"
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
    className="h-4 w-4 shrink-0 text-gray-400 transition-colors group-hover:text-[#1EAA44] sm:h-5 sm:w-5"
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

const DocumentActionIcon = ({ fileType = "", href = "" }) => {
  const isDownloadable =
    /\b(pdf|doc|docx|xls|xlsx|ppt|pptx|zip|csv)\b/i.test(fileType) ||
    /\.(pdf|docx?|xlsx?|pptx?|zip|csv)(\?|#|$)/i.test(href);

  return isDownloadable ? <DownloadIcon /> : <ExternalLinkIcon />;
};

// เพิ่มหมวดหมู่แดชบอร์ดใหม่ในอนาคตได้ที่นี่
const TABS = [
  { id: "budget", label: "งบประมาณเทศบาล" },
  { id: "complaints", label: "สถิติเรื่องร้องเรียน" },
];

function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("budget");
  const [yearsList, setYearsList] = useState(budgetYearsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [showArchive2564, setShowArchive2564] = useState(false);

  useEffect(() => {
    apiFetch("get_budgets.php")
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setYearsList(data);
        }
      })
      .catch(() => {});
  }, []);

  const sortedBudgetYears = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...yearsList]
      .sort((a, b) => Number(b.fiscal_year) - Number(a.fiscal_year))
      .filter(
        (item) =>
          item.fiscal_year.toString().includes(q) ||
          (item.period_label || "").toLowerCase().includes(q) ||
          (item.status_label || "").toLowerCase().includes(q),
      );
  }, [yearsList, searchQuery]);

  const filteredComplaints = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return complaintStatsData;
    return complaintStatsData.filter(
      (item) =>
        (item.title || "").toLowerCase().includes(q) ||
        (item.year || "").toString().includes(q),
    );
  }, [searchQuery]);

  const latestYear = useMemo(
    () => yearsList.find((y) => y.is_latest) || yearsList[0],
    [yearsList],
  );

  const latestDisbursedRatio = useMemo(() => {
    if (!latestYear || !latestYear.total_est_expense) return 0;
    return (
      Math.round(
        Math.min(
          100,
          (Number(latestYear.total_act_expense) /
            Number(latestYear.total_est_expense)) *
            100,
        ) * 10,
      ) / 10
    );
  }, [latestYear]);

  const allocatedMillion = latestYear
    ? (Number(latestYear.total_est_expense) / 1_000_000).toLocaleString(
        "th-TH",
        {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        },
      )
    : "0.00";

  const disbursedMillion = latestYear
    ? (Number(latestYear.total_act_expense) / 1_000_000).toLocaleString(
        "th-TH",
        {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        },
      )
    : "0.00";

  return (
    <main className="min-h-screen bg-[#F5F8F6] px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-[1000px]">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            แดชบอร์ด
          </h1>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#1EAA44]" />
          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-600 sm:text-base">
            รายงานข้อมูลปีงบประมาณ สถิติเรื่องร้องเรียน
            และข้อมูลเปิดเผยของเทศบาลนครนครศรีธรรมราช
          </p>
        </header>

        {/* กรอบสรุปตัวเลขสำคัญ 3 ช่อง (ล็อกแนวนอนให้ตรงกันทุกใบ) */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* การ์ดที่ 1 */}
          <div className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
            <div className="flex min-h-[24px] items-center justify-between">
              <span className="text-xs font-medium text-gray-500">
                ปีงบประมาณล่าสุด
              </span>
              <span className="rounded-full bg-[#EAF6ED] px-2.5 py-0.5 text-[11px] font-medium text-[#1EAA44]">
                ล่าสุด
              </span>
            </div>

            <div className="my-2 flex min-h-[36px] items-center">
              <p className="text-2xl font-bold leading-none text-gray-900">
                ปี {latestYear?.fiscal_year}
              </p>
            </div>

            <p className="text-xs text-gray-500">
              {latestYear?.status_label}
            </p>
          </div>

          {/* การ์ดที่ 2 */}
          <div className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
            <div className="flex min-h-[24px] items-center justify-between">
              <span className="text-xs font-medium text-gray-500">
                สัดส่วนเบิกจ่ายปี {latestYear?.fiscal_year}
              </span>
              <span className="text-sm font-semibold text-[#1EAA44]">
                {latestDisbursedRatio}%
              </span>
            </div>

            <div className="my-2 flex min-h-[36px] items-center">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-[#1EAA44] transition-all duration-500"
                  style={{ width: `${latestDisbursedRatio}%` }}
                />
              </div>
            </div>

            <p className="text-xs text-gray-500">
              {disbursedMillion} / {allocatedMillion} ล้านบาท
            </p>
          </div>

          {/* การ์ดที่ 3 */}
          <div className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
            <div className="flex min-h-[24px] items-center justify-between">
              <span className="text-xs font-medium text-gray-500">
                รายงานสถิติเรื่องร้องเรียน
              </span>
            </div>

            <div className="my-2 flex min-h-[36px] items-center">
              <p className="text-2xl font-bold leading-none text-gray-900">
                {complaintStatsData.length + complaintArchive2564Data.length} รายการ
              </p>
            </div>

            <p className="text-xs text-gray-500">เอกสารเผยแพร่ทั้งหมด</p>
          </div>
        </section>

        {/* แถบ Tabs + ช่องค้นหา (อยู่นอกการ์ด) */}
        <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSearchQuery("");
                  }}
                  className={`shrink-0 cursor-pointer rounded-xl px-4 py-2 text-sm transition-all ${
                    isActive
                      ? "bg-[#1EAA44] font-medium text-white shadow-xs"
                      : "bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-[#EAF6ED] hover:text-[#1EAA44]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeTab === "budget"
                  ? "ค้นหาปีงบประมาณ..."
                  : "ค้นหาชื่อเอกสาร..."
              }
              className="w-full rounded-xl border border-gray-200 bg-white py-2 pr-4 pl-9 text-sm text-gray-700 outline-none transition focus:border-[#1EAA44] focus:ring-2 focus:ring-[#1EAA44]/20"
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

        {/* กรอบหลักเฉพาะรายการข้อมูล */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* เนื้อหาภายในกรอบ: งบประมาณเทศบาล */}
          {activeTab === "budget" && (
            <div>
              <div className="hidden grid-cols-[110px_minmax(0,1fr)_170px] items-center border-b border-gray-100 bg-gray-50/70 px-6 py-3 text-xs font-medium text-gray-500 sm:grid">
                <span className="text-center">ปีงบประมาณ</span>
                <span>ช่วงระยะเวลา</span>
                <span className="text-center">สถานะ</span>
              </div>

              <div className="divide-y divide-gray-100 p-2 sm:p-0">
                {sortedBudgetYears.length > 0 ? (
                  sortedBudgetYears.map((year) => (
                    <button
                      key={year.id}
                      type="button"
                      onClick={() => navigate(`/dashboard/${year.fiscal_year}`)}
                      className="group grid w-full cursor-pointer grid-cols-1 items-center gap-2 rounded-xl px-4 py-4 text-left text-sm transition-colors hover:bg-[#F3FAF5] sm:grid-cols-[110px_minmax(0,1fr)_170px] sm:gap-0 sm:rounded-none sm:px-6"
                    >
                      <span className="text-sm font-medium text-gray-900 transition-colors group-hover:text-[#1EAA44] sm:text-center">
                        {year.fiscal_year}
                      </span>

                      <span className="flex flex-wrap items-center gap-2 text-sm font-normal text-gray-700 transition-colors group-hover:text-[#1EAA44]">
                        <span>{year.period_label}</span>
                        {year.is_latest && (
                          <span className="rounded-full bg-[#B5E8C5] px-2.5 py-0.5 text-[11px] font-medium text-[#246F3D]">
                            ล่าสุด
                          </span>
                        )}
                      </span>

                      <span className="inline-flex w-fit items-center justify-center rounded-full bg-[#EAF6ED] px-3 py-1 text-xs font-medium text-[#246F3D] transition-colors group-hover:bg-[#D7F0DE] group-hover:text-[#1EAA44] sm:mx-auto">
                        {year.status_label}
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="py-12 text-center text-sm text-gray-500">
                    ไม่พบข้อมูลปีงบประมาณ "{searchQuery}"
                  </p>
                )}
              </div>
            </div>
          )}

          {/* เนื้อหาภายในกรอบ: สถิติเรื่องร้องเรียน */}
          {activeTab === "complaints" && (
            <div>
              <div className="hidden grid-cols-[110px_minmax(0,1fr)_170px] items-center border-b border-gray-100 bg-gray-50/70 px-6 py-3 text-xs font-medium text-gray-500 sm:grid">
                <span className="text-center">ปี พ.ศ.</span>
                <span>รายการเอกสาร</span>
                <span className="text-center">เอกสาร</span>
              </div>

              <ul className="divide-y divide-gray-100">
                {filteredComplaints.length > 0 ? (
                  filteredComplaints.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group grid grid-cols-1 items-center gap-2 px-4 py-4 text-sm transition-colors hover:bg-[#F3FAF5] sm:grid-cols-[110px_minmax(0,1fr)_170px] sm:gap-0 sm:px-6"
                      >
                        <span className="text-sm font-medium text-gray-900 transition-colors group-hover:text-[#1EAA44] sm:text-center">
                          {item.year}
                        </span>
                        <span className="text-sm font-normal text-gray-700 transition-colors group-hover:text-[#1EAA44]">
                          {item.title}
                        </span>
                        <span className="inline-flex w-fit items-center justify-center sm:mx-auto">
                          <DocumentActionIcon
                            fileType={item.fileType}
                            href={item.href}
                          />
                        </span>
                      </a>
                    </li>
                  ))
                ) : (
                  <p className="py-12 text-center text-sm text-gray-500">
                    ไม่พบเอกสาร "{searchQuery}"
                  </p>
                )}
              </ul>

              {/* แถบข้อมูลย้อนหลัง 2564 */}
              <div className="border-t border-gray-200 bg-gray-50/60">
                <button
                  type="button"
                  onClick={() => setShowArchive2564((prev) => !prev)}
                  aria-expanded={showArchive2564}
                  className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-left text-sm font-medium text-gray-600 transition-colors hover:bg-[#F3FAF5] hover:text-[#1EAA44] sm:px-6"
                >
                  <span>ข้อมูลย้อนหลัง ปี พ.ศ. 2564</span>
                  <svg
                    className={`h-4 w-4 transition-transform duration-200 ${
                      showArchive2564 ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {showArchive2564 && (
                  <ul className="divide-y divide-gray-100 border-t border-gray-200 bg-white">
                    {complaintArchive2564Data.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group grid grid-cols-1 items-center gap-2 px-4 py-4 text-sm transition-colors hover:bg-[#F3FAF5] sm:grid-cols-[110px_minmax(0,1fr)_170px] sm:gap-0 sm:px-6"
                        >
                          <span className="text-sm font-medium text-gray-400 transition-colors group-hover:text-[#1EAA44] sm:text-center">
                            {item.year || "2564"}
                          </span>
                          <span className="text-sm font-normal text-gray-700 transition-colors group-hover:text-[#1EAA44]">
                            {item.title}
                          </span>
                          <span className="inline-flex w-fit items-center justify-center sm:mx-auto">
                            <DocumentActionIcon
                              fileType={item.fileType}
                              href={item.href}
                            />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Dashboard;