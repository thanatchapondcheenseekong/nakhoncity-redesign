import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { tourismRoutesData } from "../../Data/tourismData";
import { apiFetch, mediaUrl } from "../../api/client";

function TourismDetails() {
  const { id } = useParams();

  const fallbackRoute =
    tourismRoutesData.find((item) => item.id === Number(id)) ||
    tourismRoutesData[0];

  const [route, setRoute] = useState(fallbackRoute);

  useEffect(() => {
    const fb =
      tourismRoutesData.find((item) => item.id === Number(id)) ||
      tourismRoutesData[0];
    apiFetch(`get_tourism.php?id=${encodeURIComponent(id)}`)
      .then((data) => {
        if (data && data.id) {
          setRoute({
            ...data,
            map_image_url: data.map_image_path
              ? mediaUrl(data.map_image_path)
              : fb?.map_image_url,
          });
        }
      })
      .catch(() => {
        setRoute(fb);
      })
      .finally(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
  }, [id]);

  const sortedStops = [...(route.stops || [])].sort(
    (a, b) => Number(a.sort_order) - Number(b.sort_order)
  );

  return (
    <main className="min-h-screen px-4 py-8 sm:px-10 lg:px-20 lg:py-12">
      <div className="mx-auto max-w-[960px]">
        <article className="mt-2 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          <div className="bg-[#E2F3E7] px-6 py-6 sm:px-8 sm:py-8">
            <span className="inline-block rounded-full bg-[#246F3D] px-3.5 py-1 text-xs font-light text-white sm:text-sm">
              เส้นทางที่ {route.route_no}
            </span>

            <h1 className="mt-3 text-lg font-semibold text-gray-900 sm:text-2xl xl:text-3xl">
              {route.title_th}
            </h1>

            {route.subtitle_th && (
              <p className="mt-1 text-xs font-medium text-[#246F3D] sm:text-sm xl:text-base">
                {route.subtitle_th}
              </p>
            )}

            <p className="mt-3 text-justify text-xs leading-relaxed text-gray-700 xl:text-sm">
              {route.summary}
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {route.map_image_url && (
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
                <img
                  src={route.map_image_url}
                  alt={`แผนที่เส้นทาง ${route.title_th}`}
                  className="max-h-[450px] w-full object-contain"
                />
              </div>
            )}

            {route.google_map_url && (
              <div className="mt-5 flex justify-end">
                <a
                  href={route.google_map_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1EAA44] px-6 py-3 text-xs text-white shadow-xs transition-colors hover:bg-[#189139] active:scale-[0.98] sm:w-auto sm:text-sm"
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
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  เปิดเส้นทางนำทางใน Google Maps
                </a>
              </div>
            )}

            <section className="mt-8 border-t border-gray-100 pt-8">
              <h2 className="text-base font-semibold text-gray-900 sm:text-xl">
                จุดแวะแนะนำตามเส้นทาง ({sortedStops.length} สถานที่)
              </h2>

              <div className="mt-6 ml-3.5 border-l-2 border-[#1EAA44]/40 pl-6 sm:ml-4 sm:pl-8">
                {sortedStops.map((stop, index) => (
                  <div
                    key={stop.id}
                    className="relative mb-6 rounded-2xl border border-gray-100 bg-gray-50/70 p-4 last:mb-0 sm:p-5"
                  >
                    <span className="absolute -left-[37px] top-4 flex h-6 w-6 items-center justify-center rounded-full bg-[#1EAA44] text-xs font-medium text-white shadow-xs sm:-left-[45px]">
                      {index + 1}
                    </span>

                    <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                      {stop.stop_name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-gray-600 sm:text-sm">
                      {stop.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}

export default TourismDetails;
