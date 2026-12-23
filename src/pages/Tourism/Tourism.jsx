import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { tourismRoutesData } from "../../Data/tourismData";
import { apiFetch, mediaUrl } from "../../api/client";

function Tourism() {
  const navigate = useNavigate();
  const [routes, setRoutes] = useState(tourismRoutesData);

  useEffect(() => {
    apiFetch("get_tourism.php")
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setRoutes(
            data.map((r) => ({
              ...r,
              map_image_url: r.map_image_path
                ? mediaUrl(r.map_image_path)
                : tourismRoutesData.find((t) => t.id === Number(r.id))
                    ?.map_image_url,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  return (
    <main className="min-h-screen pt-10 lg:pt-14">
      <header className="px-4 text-center sm:px-10">
        <h1 className="mt-4 text-center text-lg font-semibold underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:mt-8 sm:text-xl xl:text-2xl xl:underline-offset-[15px]">
          นำชมแหล่งท่องเที่ยว
        </h1>
        <p className="mt-7 text-sm font-medium text-gray-800 sm:mt-9 sm:text-base xl:text-lg">
          วันเดียวเที่ยวเมืองลิกอร์
        </p>
        <p className="mt-1 text-xs font-light text-gray-700 sm:text-sm xl:text-base">
          สัมผัสเสน่ห์ 5 ย่านเมืองเก่านครศรีธรรมราช ที่คุณไม่ควรพลาด
        </p>
      </header>

      <section className="mt-10 w-full bg-[#E2F3E7] px-4 py-10 sm:px-10 sm:py-12 lg:mt-12 lg:px-20 lg:py-14">
        <div className="mx-auto max-w-[1140px]">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {routes.map((route) => (
              <div
                key={route.id}
                className="flex flex-col overflow-hidden rounded-2xl bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-5"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                  {route.map_image_url && (
                    <img
                      src={route.map_image_url}
                      alt={`แผนที่เส้นทาง ${route.title_th}`}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                <div className="mt-4 flex flex-1 flex-col">
                  <h2 className="text-base font-semibold text-gray-900 sm:text-lg">
                    {route.title_th}
                  </h2>

                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-gray-600 sm:text-sm">
                    {route.summary}
                  </p>

                  <button
                    type="button"
                    onClick={() => navigate(`/tourism/${route.id}`)}
                    className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1EAA44] py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#189139] active:scale-[0.98] sm:text-sm"
                  >
                    <span>ดูรายละเอียดเส้นทาง</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Tourism;
