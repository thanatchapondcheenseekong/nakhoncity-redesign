import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api/client";

const DIRECTORY_TABS = [
  "ข่าวประกาศ",
  "หน่วยงาน",
  "5 สำนัก 5 กอง",
  "โรงเรียนในสังกัดเทศบาล",
  "บริการ",
  "รายงาน",
];

function ServicesDirectory() {
  const navigate = useNavigate();
  const [directoryLinks, setDirectoryLinks] = useState([]);
  const [activeTab, setActiveTab] = useState(DIRECTORY_TABS[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiFetch("get_links.php?section=directory")
      .then((links) => {
        if (active) setDirectoryLinks(Array.isArray(links) ? links : []);
      })
      .catch(() => {
        if (active) setDirectoryLinks([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const currentLinks = directoryLinks.filter(
    (item) => item.tab_name === activeTab
  );

  const handleLinkClick = (url) => {
    if (!url || url === "#") return;
    if (url.startsWith("http")) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      navigate(url);
    }
  };

  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-8 xl:py-14">
      <div className="mx-auto max-w-[1140px]">
        <header className="mb-8 text-center xl:mb-10">
          <h1 className="mt-4 text-lg font-semibold text-gray-900 underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:text-xl xl:text-2xl xl:underline-offset-[15px]">
            บริการ / หน่วยงาน
          </h1>
        </header>

        <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_6px_24px_rgba(0,0,0,0.06)] sm:rounded-[28px]">
          <div className="flex overflow-x-auto bg-[#1EAA44] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {DIRECTORY_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap px-4 py-3 text-[11px] transition-colors sm:flex-1 sm:px-3 sm:py-3.5 sm:text-xs xl:py-4 xl:text-sm ${
                    isActive
                      ? "rounded-t-2xl bg-white font-semibold text-[#1EAA44]"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="min-h-[260px] px-5 py-4 sm:px-10 sm:py-5">
            {loading ? (
              <p className="py-12 text-center text-xs text-gray-400 sm:text-sm">
                กำลังโหลดข้อมูล...
              </p>
            ) : currentLinks.length > 0 ? (
              <ul className="divide-y divide-gray-200">
                {currentLinks.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.url)}
                      className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left text-xs text-gray-800 transition-colors hover:text-[#1EAA44] sm:py-4 sm:text-sm xl:py-5 xl:text-base"
                    >
                      <span>{item.title_th}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-12 text-center text-xs text-gray-400 sm:text-sm">
                ยังไม่มีรายการในหมวดหมู่นี้
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default ServicesDirectory;
