import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch, formatThaiDate } from "../../api/client";

const fallbackTopics = [
  {
    id: 1,
    title: "เสนอแนะเรื่องการซ่อมแซมไฟส่องสว่างบริเวณถนนราชดำเนิน",
    content:
      "อยากให้ทางเทศบาลช่วยตรวจสอบเสาไฟฟ้าส่องสว่างช่วงหน้าวัดพระมหาธาตุ เนื่องจากดับหลายดวงในช่วงกลางคืนครับ",
    author_name: "สมชาย ใจดี",
    post_date: "2026-12-15",
    view_count: 142,
    replies_count: 3,
    status: "รับเรื่องแล้ว",
  },
];

function Webboard() {
  const navigate = useNavigate();
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;
    apiFetch("get_webboard.php")
      .then((data) => {
        if (active) setTopics(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (active) setTopics(fallbackTopics);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const filteredTopics = topics.filter(
    (topic) =>
      (topic.title || "").toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      (topic.author_name || "")
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case "ตอบกลับแล้ว":
        return "bg-emerald-100 text-emerald-700";
      case "รับเรื่องแล้ว":
        return "bg-amber-100 text-amber-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <main className="min-h-[500px] px-4 py-8 sm:px-10 lg:px-20">
      <h1 className="mt-4 text-center text-lg font-semibold underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:mt-8 sm:text-xl xl:mt-10 xl:text-2xl xl:underline-offset-[15px]">
        เว็บบอร์ด
      </h1>

      <div className="mx-auto mt-8 max-w-[1200px] sm:mt-10 lg:mt-14">
        <div className="flex flex-row items-center justify-between gap-2 sm:gap-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาหัวข้อกระทู้"
            className="min-w-0 flex-1 rounded-xl border border-gray-300 px-3.5 py-2 text-xs outline-none focus:border-[#1EAA44] sm:max-w-xs sm:px-4 sm:text-sm"
          />

          <button
            type="button"
            onClick={() => navigate("/webboard/new")}
            className="shrink-0 whitespace-nowrap rounded-xl bg-[#1EAA44] px-3.5 py-2 text-center text-xs font-medium text-white transition-colors hover:bg-[#1a8c38] active:scale-95 sm:px-4 sm:text-[15px]"
          >
            <span className="sm:hidden">+ ตั้งกระทู้</span>
            <span className="hidden sm:inline">+ ตั้งกระทู้ใหม่</span>
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:gap-4">
          {loading ? (
            <div className="rounded-2xl border border-gray-200 bg-white py-12 text-center text-sm text-gray-400">
              กำลังโหลดกระทู้...
            </div>
          ) : filteredTopics.length > 0 ? (
            filteredTopics.map((topic) => (
              <div
                key={topic.id}
                onClick={() => navigate(`/webboard/${topic.id}`)}
                className="cursor-pointer rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-200 hover:border-[#1EAA44] hover:shadow-md sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    {topic.status && (
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-light sm:px-2.5 sm:text-xs ${getStatusBadge(
                            topic.status
                          )}`}
                        >
                          {topic.status}
                        </span>
                      </div>
                    )}

                    <h2 className="mt-2 line-clamp-2 text-sm font-semibold text-gray-800 transition-colors hover:text-[#1EAA44] sm:mt-2.5 sm:line-clamp-none sm:text-lg">
                      {topic.title}
                    </h2>

                    <p className="mt-1.5 hidden line-clamp-2 text-sm text-gray-500 sm:block">
                      {topic.content}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2 text-xs text-gray-500 sm:text-sm">
                    <span
                      className="hidden items-center gap-1.5 sm:flex"
                      title="จำนวนการเข้าชม"
                    >
                      <svg
                        className="h-4 w-4 text-gray-400"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      {topic.view_count}
                    </span>

                    <span
                      className="flex items-center gap-1 font-medium text-[#246F3D] sm:gap-1.5"
                      title="จำนวนความคิดเห็น"
                    >
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                      {topic.replies_count}
                    </span>
                  </div>
                </div>

                <div className="mt-4 hidden items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-400 sm:flex">
                  <span>โดย: {topic.author_name}</span>
                  <span>โพสต์เมื่อ: {formatThaiDate(topic.post_date)}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 py-16 text-center text-sm text-gray-400">
              ไม่พบกระทู้ที่ค้นหา
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default Webboard;
