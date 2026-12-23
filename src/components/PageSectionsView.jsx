import { useState, useEffect } from "react";
import { apiFetch, mediaUrl } from "../api/client";

/**
 * Shared component displaying sections stored in `page_sections` (`role`, `about`, etc.) cleanly without nested heavy boxes.
 */
function PageSectionsView({ pageSlug, pageTitle, subtitle, children }) {
  const [sections, setSections] = useState([]);
  const [loadedSlug, setLoadedSlug] = useState("");
  const loading = loadedSlug !== pageSlug;

  useEffect(() => {
    let active = true;
    apiFetch(`get_page_sections.php?page_slug=${encodeURIComponent(pageSlug)}`)
      .then((data) => {
        if (active) setSections(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error(`โหลดข้อมูลหน้า ${pageSlug} ไม่สำเร็จ:`, err);
        if (active) setSections([]);
      })
      .finally(() => {
        if (active) setLoadedSlug(pageSlug);
      });
    return () => { active = false; };
  }, [pageSlug]);

  return (
    <main className="min-h-[60vh] bg-white px-4 py-8 sm:px-8 xl:py-14">
      <div className="mx-auto max-w-[1000px]">
        <header className="mb-8 text-center xl:mb-10">
          <h1 className="text-lg font-semibold text-gray-900 underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:text-xl xl:text-2xl xl:underline-offset-[15px]">
            {pageTitle}
          </h1>
          {subtitle && (
            <p className="mt-5 text-xs text-gray-600 sm:text-sm xl:text-base">
              {subtitle}
            </p>
          )}
        </header>

        {loading ? (
          <p className="py-12 text-center text-xs text-gray-400 sm:text-sm">
            กำลังโหลดข้อมูล...
          </p>
        ) : sections.length > 0 ? (
          <div className="space-y-7">
            {sections.map((sec) => (
              <section key={sec.id}>
                <h2 className="rounded-lg bg-[#1EAA44] px-4 py-2.5 text-xs font-medium text-white sm:px-5 sm:py-3 sm:text-sm xl:text-base">
                  {sec.section_title}
                </h2>

                <div className="mt-3.5 space-y-3 px-1">
                  {sec.file_path && (
                    <img
                      src={mediaUrl(sec.file_path)}
                      alt={sec.alt_text || sec.section_title}
                      className="mx-auto max-h-[600px] w-full object-contain"
                    />
                  )}

                  {sec.content_html && (
                    <div
                      className="text-justify text-xs leading-relaxed text-gray-700 sm:text-sm xl:text-base [&_li]:mb-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5"
                      dangerouslySetInnerHTML={{ __html: sec.content_html }}
                    />
                  )}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-xs text-gray-400 sm:text-sm">
            ยังไม่มีข้อมูลในส่วนนี้
          </p>
        )}

        {children}
      </div>
    </main>
  );
}

export default PageSectionsView;
