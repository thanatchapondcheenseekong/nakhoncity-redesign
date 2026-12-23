import { useState, useEffect } from "react";
import { downloadTabs, downloadItemsData } from "../../Data/downloadsData";
import { apiFetch, mediaUrl } from "../../api/client";

function Downloads() {
  const [activeTab, setActiveTab] = useState(downloadTabs[0]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiFetch("get_downloads.php")
      .then((data) => {
        if (active) setItems(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (active) setItems(downloadItemsData);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const filteredItems = items.filter(
    (item) => (item.tab_category || item.category) === activeTab
  );

  const handleDownload = (item) => {
    const target = item.file_path || item.file_url;
    if (!target) return;

    apiFetch("track_download.php", {
      method: "POST",
      body: JSON.stringify({ id: item.id }),
    }).catch(() => {});

    window.open(mediaUrl(target), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-white px-4 py-8 sm:px-6 xl:py-14">
      <div className="mx-auto max-w-[1140px]">
        <div className="mb-8 text-center xl:mb-12">
          <h1 className="mt-4 text-center text-lg font-semibold text-gray-900 underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:text-xl xl:mt-8 xl:text-2xl xl:underline-offset-[15px]">
            ดาวน์โหลดคำร้อง
          </h1>
        </div>

        <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_6px_24px_rgba(0,0,0,0.08)] sm:rounded-[28px]">
          <div className="flex overflow-x-auto bg-[#1EAA44] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {downloadTabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap px-4 py-3 text-[11px] transition-colors sm:flex-1 sm:px-3 sm:py-3.5 sm:text-xs xl:px-4 xl:py-4 xl:text-[15px] ${
                    isActive
                      ? "rounded-t-2xl bg-white font-medium text-[#1EAA44]"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="min-h-[280px] px-5 py-3 sm:px-10 sm:py-5 xl:px-12 xl:py-6">
            {loading ? (
              <div className="flex h-[220px] items-center justify-center text-xs text-gray-400 sm:text-sm">
                กำลังโหลดรายการแบบฟอร์ม...
              </div>
            ) : filteredItems.length > 0 ? (
              <ul className="divide-y divide-gray-200">
                {filteredItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleDownload(item)}
                      aria-label={`ดาวน์โหลด ${item.title || item.title_th}`}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left text-xs text-gray-800 transition-colors hover:text-[#1EAA44] sm:py-4 sm:text-sm xl:py-5 xl:text-base"
                    >
                      <span>{item.title || item.title_th}</span>
                      <span className="shrink-0 text-gray-400 transition-colors group-hover:text-[#1EAA44]">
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
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex h-[220px] items-center justify-center text-xs text-gray-400 sm:text-sm">
                ยังไม่มีเอกสารคำร้องในหมวดหมู่นี้
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Downloads;
