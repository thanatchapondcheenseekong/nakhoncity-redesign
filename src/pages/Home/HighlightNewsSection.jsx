import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch, mediaUrl } from "../../api/client";

function HighlightNewsSection() {
  const navigate = useNavigate();
  const [highlightNews, setHighlightNews] = useState([]);

  useEffect(() => {
    apiFetch("get_posts.php?category=news&limit=3")
      .then((data) => {
        if (Array.isArray(data)) {
          setHighlightNews(data.slice(0, 3));
        }
      })
      .catch((err) => console.error("ดึงข้อมูลข่าวเด่นไม่สำเร็จ:", err));
  }, []);

  return (
    <section className="mx-auto max-w-[1040px] px-4 py-10 sm:px-6 xl:py-16">
      <div className="text-center">
        <h2 className="text-lg font-semibold text-gray-900 sm:text-xl xl:text-2xl">
          ข่าวเด่นประจำวัน
        </h2>
        <div className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-[#1EAA44]" />
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-3 xl:gap-8">
        {highlightNews.map((news, idx) => (
          <article
            key={news.id}
            onClick={() => navigate(`/news/${news.id}`)}
            className={`cursor-pointer transition-opacity duration-300 hover:opacity-85 ${
              idx > 0 ? "hidden sm:block" : ""
            }`}
          >
            <div className="aspect-[3/4] w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
              {news.file_path && (
                <img
                  src={mediaUrl(news.file_path)}
                  alt={news.alt_text || news.title_th}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <p className="mt-3 line-clamp-2 text-justify text-[11px] leading-relaxed text-gray-700 sm:text-xs xl:text-sm">
              {news.title_th}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-7 text-center">
        <button
          type="button"
          onClick={() => navigate("/news")}
          className="rounded-full bg-[#1EAA44] px-7 py-2 text-[11px] text-white transition-colors hover:bg-[#189139] sm:text-xs xl:px-8 xl:text-sm"
        >
          ดูข่าวทั้งหมด
        </button>
      </div>
    </section>
  );
}

export default HighlightNewsSection;
