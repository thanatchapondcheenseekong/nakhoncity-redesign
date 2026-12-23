import { useState, useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { apiFetch, formatThaiDate } from "../../api/client";

const CATEGORY_OPTIONS = [
  { key: "all", label: "ทั้งหมด" },
  { key: "news", label: "ข่าวประชาสัมพันธ์" },
  { key: "procurement", label: "ข่าวประกวดราคา" },
  { key: "external", label: "ข่าวฝาก" },
  { key: "job", label: "ข่าวรับสมัครงาน" },
  { key: "election", label: "ข่าวเลือกตั้ง" },
  { key: "multimedia", label: "มัลติมีเดีย" },
];

const ITEMS_PER_PAGE = 10;

function News() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "all";
  const initialQ = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [posts, setPosts] = useState([]);
  const [loadedCat, setLoadedCat] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const loading = loadedCat !== category;

  useEffect(() => {
    let active = true;
    const qs = new URLSearchParams({ limit: "100" });
    if (category && category !== "all") qs.set("category", category);

    apiFetch(`get_posts.php?${qs.toString()}`)
      .then((data) => {
        if (active) setPosts(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("โหลดข่าวทั้งหมดไม่สำเร็จ:", err);
        if (active) setPosts([]);
      })
      .finally(() => {
        if (active) {
          setLoadedCat(category);
          setCurrentPage(1);
        }
      });
    return () => { active = false; };
  }, [category]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (p) =>
        (p.title_th || "").toLowerCase().includes(q) ||
        (p.doc_no || "").toLowerCase().includes(q)
    );
  }, [posts, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / ITEMS_PER_PAGE));
  const currentItems = filteredPosts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCategoryChange = (key) => {
    setCurrentPage(1);
    if (key === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: key });
    }
  };

  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-8 xl:py-14">
      <div className="mx-auto max-w-[1140px]">
        <header className="mb-8 text-center">
          <h1 className="text-lg font-semibold text-gray-900 underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:text-xl xl:text-2xl xl:underline-offset-[15px]">
            ข่าวทั้งหมด
          </h1>
        </header>

        {/* แถบกรองหมวดหมู่และค้นหา (เรียบง่าย ไม่ครอบกล่องซ้อน) */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {CATEGORY_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => handleCategoryChange(opt.key)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-colors sm:text-xs xl:text-sm ${
                  category === opt.key
                    ? "bg-[#1EAA44] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="ค้นหาเลขฉบับ หรือหัวข้อข่าว..."
              className="w-full rounded-xl border border-gray-200 py-2 pr-4 pl-9 text-xs outline-none focus:border-[#1EAA44] xl:text-sm"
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

        {/* ตารางข่าว (ฉบับ / เรื่อง / วันที่ประกาศ) */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
          <div className="hidden grid-cols-[90px_minmax(0,1fr)_140px] items-center bg-[#246F3D] px-6 py-3.5 text-xs font-medium text-white md:grid xl:text-sm">
            <span className="text-center">ฉบับ</span>
            <span className="pl-2">เรื่อง</span>
            <span className="text-right">วันที่ประกาศ</span>
          </div>

          {loading ? (
            <p className="py-12 text-center text-xs text-gray-400 sm:text-sm">
              กำลังโหลดข่าว...
            </p>
          ) : currentItems.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {currentItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(`/news/${item.id}`)}
                  className="grid w-full cursor-pointer grid-cols-1 gap-1 px-4 py-3.5 text-left transition-colors hover:bg-[#F4FAF5] md:grid-cols-[90px_minmax(0,1fr)_140px] md:items-center md:gap-3 md:px-6 md:py-4"
                >
                  <span className="text-[11px] font-medium text-[#246F3D] md:text-center md:text-xs xl:text-sm">
                    {item.doc_no || `#${item.id}`}
                  </span>

                  <p className="line-clamp-2 text-xs text-gray-800 sm:text-[13px] xl:text-sm">
                    {item.title_th}
                  </p>

                  <span className="text-[11px] text-gray-400 md:text-right xl:text-xs">
                    {formatThaiDate(item.published_at)}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="py-12 text-center text-xs text-gray-400 sm:text-sm">
              ไม่พบข่าวหรือประกาศในหมวดหมู่นี้
            </p>
          )}
        </div>

        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-end gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setCurrentPage(p)}
                className={`h-7 w-7 rounded-full text-[11px] transition-colors sm:h-8 sm:w-8 sm:text-xs ${
                  currentPage === p
                    ? "bg-[#1EAA44] font-semibold text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default News;
