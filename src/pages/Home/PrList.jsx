import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch, mediaUrl } from "../../api/client";

const ITEMS_PER_PAGE = 16;

function PrList() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let active = true;
    apiFetch("get_posts.php?category=news&limit=100")
      .then((data) => {
        if (active) setItems(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (active) setItems([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const totalPages = Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE));

  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return items.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [items, currentPage]);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-white pb-16">
      <div className="mx-auto max-w-[1120px] px-4 py-6 sm:px-6 lg:px-8">
        <header className="mt-6 mb-8 text-center sm:mt-8 sm:mb-10 xl:mt-10 xl:mb-12">
          <h1 className="text-lg font-semibold text-gray-900 sm:text-xl xl:text-3xl">
            ประชาสัมพันธ์
          </h1>
          <div className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-[#1EAA44]" />
        </header>

        {loading ? (
          <p className="py-14 text-center text-sm text-gray-400">
            กำลังโหลดข้อมูลประชาสัมพันธ์...
          </p>
        ) : currentItems.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
            {currentItems.map((item) => (
              <article
                key={item.id}
                onClick={() => navigate(`/news/${item.id}`)}
                className="cursor-pointer transition-opacity duration-300 hover:opacity-80"
              >
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-[#D9D9D9]">
                  {item.file_path && (
                    <img
                      src={mediaUrl(item.file_path)}
                      alt={item.alt_text || item.title_th}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <p className="mt-2.5 line-clamp-2 text-justify text-[11px] leading-relaxed text-gray-800 sm:text-xs xl:text-[13px]">
                  {item.title_th}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="py-14 text-center text-sm text-gray-400">
            ยังไม่มีภาพกิจกรรมประชาสัมพันธ์
          </p>
        )}

        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-end gap-2 sm:mt-14 sm:gap-3">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const isActive = currentPage === page;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => handlePageChange(page)}
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs transition-colors sm:h-8 sm:w-8 sm:text-sm ${
                    isActive
                      ? "bg-[#1B6E33] font-medium text-white"
                      : "text-gray-700 underline underline-offset-4 hover:text-[#1EAA44]"
                  }`}
                >
                  {page}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

export default PrList;
