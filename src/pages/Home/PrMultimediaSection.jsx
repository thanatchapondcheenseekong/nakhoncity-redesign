import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { homeBannersData, homeMultimediaPost } from "../../Data/homeData";
import { apiFetch, mediaUrl } from "../../api/client";

const getYouTubeEmbedUrl = (url) => {
  if (!url) return "";
  if (url.includes("/embed/")) return url;

  const regExp =
    /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regExp);

  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
};

function PrMultimediaSection() {
  const navigate = useNavigate();
  const [prLeftList, setPrLeftList] = useState(
    homeBannersData.filter((b) => b.is_active && b.zone === "pr_left")
  );
  const [multimedia, setMultimedia] = useState(homeMultimediaPost);

  useEffect(() => {
    apiFetch("get_banners.php?zone=pr_left")
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setPrLeftList(
            data.map((b) => ({
              ...b,
              media_url: b.file_path ? mediaUrl(b.file_path) : "",
            }))
          );
        }
      })
      .catch(() => {});

    apiFetch("get_posts.php?category=multimedia&limit=1")
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setMultimedia(data[0]);
        }
      })
      .catch(() => {});
  }, []);

  const embedUrl = getYouTubeEmbedUrl(multimedia.youtube_url);
  const plainDesc = (multimedia.content_html || "").replace(/<[^>]+>/g, "");

  const handleLinkClick = (url) => {
    if (!url || url === "#") return;
    if (url.startsWith("http")) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      navigate(url);
    }
  };

  return (
    <section className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6 xl:py-14">
      <div className="grid grid-cols-1 gap-10 xl:grid-cols-[1.65fr_1fr] xl:gap-12">
        {/* ฝั่งซ้าย: ประชาสัมพันธ์ (มือถือ/iPad เหลือ 1 รูป) */}
        <div className="flex min-w-0 flex-col items-center">
          <h1 className="mt-4 text-center text-lg font-semibold text-gray-900 underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:text-xl xl:mt-6 xl:text-2xl xl:underline-offset-[15px]">
            ประชาสัมพันธ์
          </h1>

          <div className="mt-6 flex w-full flex-col gap-4">
            {prLeftList.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => handleLinkClick(item.link_url)}
                className={`cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-xs transition-opacity duration-300 hover:opacity-85 ${
                  idx > 0 ? "hidden xl:block" : ""
                }`}
              >
                <img
                  src={item.media_url}
                  alt={item.alt_text || item.title_th}
                  className="h-auto w-full object-cover"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigate("/pr")}
            className="mt-6 rounded-full bg-[#1EAA44] px-6 py-2 text-[11px] text-white transition-colors hover:bg-[#189139] sm:text-xs xl:px-7 xl:text-sm"
          >
            ดูภาพกิจกรรมทั้งหมด
          </button>
        </div>

        {/* ฝั่งขวา: มัลติมีเดีย (แสดงเฉพาะหน้าจอ Desktop ไม่แสดงบนมือถือและ iPad) */}
        <div className="hidden min-w-0 flex-col items-center xl:flex">
          <h1 className="mt-6 text-center text-2xl font-semibold text-gray-900 underline decoration-[#1EAA44] decoration-4 underline-offset-[15px]">
            มัลติมีเดีย
          </h1>

          <div className="mt-6 flex w-full flex-col items-center">
            <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#9E9E9E]">
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={multimedia.title_th}
                  className="absolute inset-0 h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : multimedia.file_path ? (
                <img
                  src={mediaUrl(multimedia.file_path)}
                  alt={multimedia.title_th}
                  className="h-full w-full object-cover"
                />
              ) : null}
            </div>

            <p className="mt-5 text-justify text-sm leading-relaxed text-gray-700">
              {plainDesc}
            </p>

            <button
              type="button"
              onClick={() =>
                navigate(
                  multimedia.id ? `/news/${multimedia.id}` : "/news?category=multimedia"
                )
              }
              className="mt-4 rounded-full bg-[#1EAA44] px-8 py-1.5 text-sm text-white transition-colors hover:bg-[#189139]"
            >
              อ่านเพิ่มเติม
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PrMultimediaSection;
