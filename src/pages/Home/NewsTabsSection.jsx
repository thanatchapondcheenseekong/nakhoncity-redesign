import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { newsTabs } from "../../Data/homeData";
import { apiFetch, formatThaiDate } from "../../api/client";

const TAB_TO_CATEGORY = {
  ข่าวประชาสัมพันธ์: "news",
  ข่าวประกวดราคา: "procurement",
  ข่าวฝาก: "external",
  ข่าวรับสมัครงาน: "job",
  ข่าวเลือกตั้ง: "election",
};

function NewsTabsSection() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(newsTabs[0]);
  const [tabNews, setTabNews] = useState([]);
  const [loadedCat, setLoadedCat] = useState("");

  const dbCategory = TAB_TO_CATEGORY[activeTab] || "news";
  const loading = loadedCat !== dbCategory;

  useEffect(() => {
    let active = true;
    apiFetch(`get_posts.php?category=${encodeURIComponent(dbCategory)}&limit=5`)
      .then((data) => {
        if (active) setTabNews(Array.isArray(data) ? data.slice(0, 5) : []);
      })
      .catch((err) => {
        console.error("ดึงข้อมูลข่าวไม่สำเร็จ:", err);
        if (active) setTabNews([]);
      })
      .finally(() => {
        if (active) setLoadedCat(dbCategory);
      });
    return () => { active = false; };
  }, [dbCategory]);

  return (
    <section className="mx-auto max-w-[1040px] px-4 pb-12 sm:px-6 lg:pb-16">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#F8F9FA] shadow-xs">
        <div className="flex overflow-x-auto bg-[#1EAA44] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {newsTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`flex-1 shrink-0 whitespace-nowrap px-3.5 py-3 text-[11px] transition-colors sm:px-4 sm:py-3.5 sm:text-xs xl:px-5 xl:text-sm ${
                  isActive
                    ? "rounded-t-xl bg-white text-[#1EAA44] font-medium"
                    : "text-white hover:bg-[#189139]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="divide-y divide-gray-200 bg-white px-4 sm:px-6">
          {loading ? (
            <p className="py-8 text-center text-xs text-gray-400 sm:text-sm">
              กำลังโหลดข้อมูล...
            </p>
          ) : tabNews.length > 0 ? (
            tabNews.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(`/news/${item.id}`)}
                className="flex w-full cursor-pointer flex-col items-start justify-between gap-1 py-3.5 text-left transition-colors hover:bg-gray-50 sm:flex-row sm:items-center sm:gap-4"
              >
                <span className="line-clamp-1 text-[11px] text-gray-800 sm:text-xs xl:text-sm">
                  {item.title_th}
                </span>
                <span className="flex shrink-0 items-center gap-1.5 text-[11px] text-gray-400 sm:text-xs">
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {formatThaiDate(item.published_at)}
                </span>
              </button>
            ))
          ) : (
            <p className="py-8 text-center text-xs text-gray-400 sm:text-sm">
              ยังไม่มีข่าวในหมวดหมู่นี้
            </p>
          )}
        </div>

        <div className="flex justify-end bg-white px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigate(`/news?category=${encodeURIComponent(dbCategory)}`)}
            className="rounded-full bg-[#1EAA44] px-6 py-2 text-[11px] text-white transition-colors hover:bg-[#189139] sm:text-xs xl:px-7 xl:text-sm"
          >
            ดูข่าวทั้งหมด
          </button>
        </div>
      </div>
    </section>
  );
}

export default NewsTabsSection;
