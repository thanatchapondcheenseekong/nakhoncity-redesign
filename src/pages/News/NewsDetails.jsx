import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { apiFetch, mediaUrl, formatThaiDate } from "../../api/client";

const getYouTubeEmbedUrl = (url) => {
  if (!url) return "";
  if (url.includes("/embed/")) return url;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
};

function NewsDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loadedId, setLoadedId] = useState("");
  const [error, setError] = useState("");
  const loading = loadedId !== String(id);

  useEffect(() => {
    let active = true;

    // ดึงรายละเอียดข่าวหลัก
    apiFetch(`get_posts.php?id=${encodeURIComponent(id)}`)
      .then((data) => {
        if (active) {
          setPost(data);
          setError("");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      })
      .catch((err) => {
        if (active) setError(err.message || "ไม่พบข้อมูลข่าว");
      })
      .finally(() => {
        if (active) setLoadedId(String(id));
      });

    // ดึงข่าวล่าสุด 3 ข่าว (เรียงจาก published_at ใหม่ไปเก่า และกรองข่าวปัจจุบันออก)
    apiFetch("get_posts.php")
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : data?.data || [];
        const latestThree = [...list]
          .filter((item) => String(item.id) !== String(id))
          .sort(
            (a, b) =>
              new Date(b.published_at || 0).getTime() -
              new Date(a.published_at || 0).getTime()
          )
          .slice(0, 3);
        setRelatedPosts(latestThree);
      })
      .catch(() => {
        if (active) setRelatedPosts([]);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-[60vh] px-4 py-16 text-center text-xs text-gray-400 sm:text-sm">
        กำลังโหลดรายละเอียดข่าว...
      </main>
    );
  }

  if (error || !post) {
    return (
      <main className="min-h-[60vh] px-4 py-16 text-center text-xs text-red-600 sm:text-sm">
        {error || "ไม่พบข้อมูลข่าว"}
      </main>
    );
  }

  const embedUrl = getYouTubeEmbedUrl(post.youtube_url);

  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-8 xl:py-14">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
        {/* คอลัมน์ซ้าย: เนื้อหาข่าวหลัก */}
        <article className="min-w-0">
          <header className="border-b border-gray-200 pb-5">
            <h1 className="text-base font-semibold leading-snug text-gray-900 sm:text-xl xl:text-2xl">
              {post.title_th}
            </h1>
            <p className="mt-2.5 text-[11px] text-gray-500 sm:text-xs xl:text-sm">
              เผยแพร่เมื่อ {formatThaiDate(post.published_at, true)}
              {post.department_name ? ` • ${post.department_name}` : ""}
            </p>
          </header>

          <div className="mt-6 space-y-6">
            {post.file_path && (
              <div className="overflow-hidden rounded-xl bg-gray-50">
                <img
                  src={mediaUrl(post.file_path)}
                  alt={post.alt_text || post.title_th}
                  className="mx-auto max-h-[540px] w-full object-contain"
                />
              </div>
            )}

            {embedUrl && (
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                <iframe
                  src={embedUrl}
                  title={post.title_th}
                  className="absolute inset-0 h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}

            {post.content_html && (
              <div
                className="text-justify text-xs leading-relaxed text-gray-800 sm:text-sm xl:text-base [&_p]:mb-3"
                dangerouslySetInnerHTML={{ __html: post.content_html }}
              />
            )}

            {post.pdf_file_path && (
              <div className="pt-2">
                <a
                  href={mediaUrl(post.pdf_file_path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1EAA44] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#189139] xl:text-sm"
                >
                  <svg
                    className="h-4 w-4"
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
                  <span>{post.pdf_original_name || "เปิดอ่านเอกสารแนบ (PDF)"}</span>
                </a>
              </div>
            )}
          </div>
        </article>

        {/* คอลัมน์ขวา: ข่าวล่าสุด 3 ข่าว */}
        {relatedPosts.length > 0 && (
          <aside className="lg:border-l lg:border-gray-100 lg:pl-8">
            <div className="lg:sticky lg:top-24">
              <h2 className="mb-4 border-b-2 border-[#1EAA44] pb-2 text-sm font-semibold text-gray-900 sm:text-base">
                ข่าวล่าสุด
              </h2>

              <div className="flex flex-col gap-4">
                {relatedPosts.map((item) => (
                  <Link
                    key={item.id}
                    to={`/news/${item.id}`}
                    className="group flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-[#F3FAF5]"
                  >
                    <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                      {item.file_path ? (
                        <img
                          src={mediaUrl(item.file_path)}
                          alt={item.alt_text || item.title_th}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[10px] text-gray-400">
                          ไม่มีรูป
                        </div>
                      )}
                    </div>

                    <h3 className="line-clamp-3 min-w-0 flex-1 text-xs font-medium leading-snug text-gray-800 transition-colors group-hover:text-[#1EAA44] sm:text-sm">
                      {item.title_th}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>
    </main>
  );
}

export default NewsDetails;