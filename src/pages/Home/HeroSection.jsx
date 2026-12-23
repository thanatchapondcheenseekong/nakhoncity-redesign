import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { homeBannersData } from "../../Data/homeData";
import { apiFetch, mediaUrl } from "../../api/client";

const SLIDE_INTERVAL = 7000;

function HeroSection() {
  const navigate = useNavigate();
  const [banners, setBanners] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    apiFetch("get_banners.php")
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setBanners(
            data.map((b) => ({
              ...b,
              is_active: Boolean(Number(b.is_active)),
              media_url: b.file_path ? mediaUrl(b.file_path) : "",
            }))
          );
        } else {
          setBanners(homeBannersData);
        }
      })
      .catch(() => {
        setBanners(homeBannersData);
      });
  }, []);

  const activeBanners = banners.filter((b) => b.is_active);

  const heroBanners = activeBanners
    .filter((b) => b.zone === "hero_banner")
    .sort((a, b) => Number(a.sort_order) - Number(b.sort_order));

  const tickerBar = activeBanners.find((b) => b.zone === "ticker_bar");

  useEffect(() => {
    if (heroBanners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroBanners.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [heroBanners.length]);

  const handleLinkClick = (url) => {
    if (!url || url === "#") return;
    if (url.startsWith("http")) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      navigate(url);
    }
  };

  const currentHero = heroBanners[currentIndex] || heroBanners[0];

  return (
    <>
      {currentHero && (
        <section className="relative w-full overflow-hidden bg-gray-100">
          <div
            onClick={() => handleLinkClick(currentHero.link_url)}
            className="cursor-pointer"
          >
            <img
              src={currentHero.media_url}
              alt={currentHero.alt_text || currentHero.title_th || "แบนเนอร์"}
              className="h-auto w-full object-contain transition-opacity duration-500"
            />
          </div>

          {heroBanners.length > 1 && (
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/30 px-3 py-1.5 backdrop-blur-xs sm:bottom-5">
              {heroBanners.map((banner, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={banner.id}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`สไลด์ที่ ${index + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-6 bg-[#1EAA44]"
                        : "w-2.5 bg-white/70 hover:bg-white"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </section>
      )}

      {tickerBar && (
        <section className="mx-auto mt-8 hidden max-w-[1040px] justify-center px-4 pt-4 sm:px-6 md:flex">
          <div
            onClick={() => handleLinkClick(tickerBar.link_url)}
            className="inline-flex w-fit max-w-full cursor-pointer items-center overflow-hidden rounded-full bg-[#F7F7F7] shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-colors hover:bg-[#F0F0F0]"
          >
            <span className="flex shrink-0 items-center justify-center rounded-full bg-[#1EAA44] px-5 py-1.5 text-xs font-medium text-white xl:px-6 xl:py-2 xl:text-sm">
              {tickerBar.badge_label || "กิจกรรม"}
            </span>

            <div className="min-w-0 px-4 py-1.5 xl:px-5">
              <p className="truncate text-[11px] text-[#15803D] xl:text-[13px]">
                {tickerBar.title_th}
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default HeroSection;
