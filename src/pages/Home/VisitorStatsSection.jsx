import { useState, useEffect } from "react";
import { homeVisitorStats } from "../../Data/homeData";
import { apiFetch } from "../../api/client";

function VisitorStatsSection() {
  const [stats, setStats] = useState(homeVisitorStats);

  useEffect(() => {
    const visitKey = "nakhoncity_visited_session";
    const isNewSession = !sessionStorage.getItem(visitKey);
    if (isNewSession) {
      sessionStorage.setItem(visitKey, "1");
    }

    apiFetch("visitor_stats.php", {
      method: "POST",
      body: JSON.stringify({ unique: isNewSession }),
    })
      .then((data) => {
        if (data && typeof data.total === "number") {
          setStats(data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="mx-auto max-w-[920px] px-3 pb-12 sm:px-6 xl:pb-16">
      <div className="flex flex-row items-center justify-between gap-2 rounded-2xl bg-[#999999] px-3.5 py-4 text-white sm:gap-6 sm:px-8 sm:py-6 xl:px-10 xl:py-8">
        <div className="shrink-0 text-left">
          <h3 className="text-xs font-semibold sm:text-base xl:text-xl">
            ผู้เข้าชม
          </h3>
          <div className="mt-1 h-0.5 w-8 bg-white/80 sm:w-12 xl:w-16" />
        </div>

        <div className="flex flex-1 items-center justify-end gap-3 text-center sm:w-auto sm:flex-none sm:gap-8 xl:gap-14">
          <div>
            <p className="text-xs font-semibold sm:text-lg xl:text-2xl">
              {Number(stats.today || 0).toLocaleString("th-TH")}
            </p>
            <p className="mt-0.5 text-[9px] text-white/90 sm:text-[11px] xl:text-xs">
              วันนี้
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold sm:text-lg xl:text-2xl">
              {Number(stats.this_week || 0).toLocaleString("th-TH")}
            </p>
            <p className="mt-0.5 text-[9px] text-white/90 sm:text-[11px] xl:text-xs">
              สัปดาห์นี้
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold sm:text-lg xl:text-2xl">
              {Number(stats.this_month || 0).toLocaleString("th-TH")}
            </p>
            <p className="mt-0.5 text-[9px] text-white/90 sm:text-[11px] xl:text-xs">
              เดือนนี้
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold sm:text-lg xl:text-2xl">
              {Number(stats.total || 0).toLocaleString("th-TH")}
            </p>
            <p className="mt-0.5 text-[9px] text-white/90 sm:text-[11px] xl:text-xs">
              ยอดรวมทั้งหมด
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VisitorStatsSection;
