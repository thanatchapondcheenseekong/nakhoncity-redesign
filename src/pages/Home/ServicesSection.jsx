import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { homeServiceLinks } from "../../Data/homeData";
import { apiFetch } from "../../api/client";

const ServiceIcon = ({ index }) => {
  const iconClass = "h-14 w-14 text-[#1EAA44] sm:h-16 sm:w-16";

  const icons = [
    <svg key="cctv" className={iconClass} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 10.48V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-4.48l4 3.98v-11l-4 3.98z" />
    </svg>,
    <svg key="report" className={iconClass} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 12h-2v-2h2v2zm0-4h-2V6h2v4z" />
    </svg>,
    <svg
      key="link"
      className={iconClass}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>,
    <svg key="download" className={iconClass} viewBox="0 0 24 24" fill="currentColor">
      <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 15l-4-4h2.5v-3h3v3H17l-4 4zM13 9V3.5L18.5 9H13z" />
    </svg>,
    <svg key="radio" className={iconClass} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.24 6.15C2.51 6.43 2 7.17 2 8v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8c0-1.11-.89-2-2-2H8.3l8.26-3.34L15.88 1 3.24 6.15zM7 20c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm13-8h-2v-2h-2v2H4V8h16v4z" />
    </svg>,
    <svg key="dept" className={iconClass} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>,
  ];
  return icons[index % icons.length];
};

function ServicesSection() {
  const navigate = useNavigate();
  const [serviceBoxes, setServiceBoxes] = useState(
    homeServiceLinks.filter((item) => item.section === "box6")
  );

  useEffect(() => {
    apiFetch("get_links.php?section=box6")
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setServiceBoxes(
            data.sort((a, b) => Number(a.sort_order) - Number(b.sort_order))
          );
        }
      })
      .catch(() => {});
  }, []);

  const handleServiceClick = (url) => {
    if (!url || url === "#") return;
    if (url.startsWith("http")) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      navigate(url);
    }
  };

  return (
    <section className="w-full bg-[#9E9E9E] px-4 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[1040px]">
        <h1 className="mb-10 text-center text-lg font-semibold text-white underline decoration-[#AFE5BE] decoration-4 underline-offset-[12px] sm:text-2xl xl:mb-12 xl:text-3xl xl:underline-offset-[14px]">
          บริการประชาชน
        </h1>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:gap-7">
          {serviceBoxes.map((service, index) => (
            <button
              key={service.id}
              type="button"
              onClick={() => handleServiceClick(service.url)}
              className="flex h-full cursor-pointer flex-col items-center justify-start rounded-3xl bg-white px-5 py-9 text-center shadow-md transition-opacity duration-300 hover:opacity-80 sm:px-6 sm:py-11"
            >
              <div className="mb-5 flex h-16 w-16 shrink-0 items-center justify-center sm:h-18 sm:w-18">
                <ServiceIcon index={index} />
              </div>

              <h3 className="text-sm font-semibold text-gray-900 sm:text-base xl:text-xl">
                {service.title_th}
              </h3>

              <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-gray-500 sm:mt-2 sm:text-xs xl:text-[15px]">
                {service.subtitle_th || service.subtitle || ""}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
