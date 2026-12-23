const SectionIcon = ({ type }) => {
  const cls = "h-4 w-4 text-gray-400";
  if (type === "channel") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    );
  }
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
};

const ItemIcon = ({ type }) => {
  const cls = "h-[18px] w-[18px] text-gray-500 transition-colors group-hover:text-[#1EAA44]";
  switch (type) {
    case "online":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case "social":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "web":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
  }
};

const COMPLAINT_SECTIONS = [
  {
    id: "channels",
    title: "ช่องทางการร้องเรียน",
    icon: "channel",
    items: [
      {
        title: "ช่องทางร้องเรียนการทุจริต (Online)",
        subtitle: "กรอกแบบฟอร์มผ่านระบบออนไลน์",
        href: "https://docs.google.com/forms/d/e/1FAIpQLSfMpK_I7CXOorkNmpHFUfWSNSdZKnLQRV0OgreNMGS7Aqk1Pg/viewform?usp=sf_link",
        icon: "online",
      },
      {
        title: "ร้องเรียนงานทรัพยากรบุคคล",
        href: "https://www.facebook.com/profile.php?id=100017433041572",
        icon: "social",
      },
      {
        title: "ร้องเรียนงานสำนักการศึกษา",
        href: "https://www.nakhoncity.org/document/040561.pdf",
        icon: "doc",
        isDownload: true,
      },
    ],
  },
  {
    id: "guidelines",
    title: "คู่มือและแนวทางปฏิบัติ",
    icon: "guide",
    items: [
      {
        title: "แนวปฏิบัติการจัดการเรื่องร้องเรียนการทุจริตและประพฤติมิชอบ",
        href: "https://www.nakhoncity.org/document/2566/corruption150367.pdf",
        icon: "doc",
        isDownload: true,
      },
      {
        title: "แนวปฏิบัติการจัดการเรื่องร้องเรียนการทุจริตและประพฤติมิชอบ (Web)",
        href: "https://www.nakhoncity.org/corrupt1.php",
        icon: "web",
      },
    ],
  },
];

function Complaints() {
  return (
    <main className="min-h-[70vh] bg-[#FAFAFA] px-4 py-12 sm:px-6 xl:py-16">
      <div className="mx-auto max-w-[760px]">
        {/* Header */}
        <div className="mb-10 text-center sm:mb-12">
          <h1 className="text-lg font-semibold text-gray-900 underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:text-xl xl:text-2xl xl:underline-offset-[15px]">
            แจ้งเรื่องร้องเรียน
          </h1>
        </div>

        {/* Sections */}
        <div className="space-y-8">
          {COMPLAINT_SECTIONS.map((section) => (
            <section key={section.id}>
              <div className="mb-3 flex items-center gap-2 px-1">
                <SectionIcon type={section.icon} />
                <h2 className="text-xs font-medium tracking-wide text-gray-500 sm:text-sm">
                  {section.title}
                </h2>
              </div>

              <ul className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200/70 bg-white">
                {section.items.map((item) => (
                  <li key={`${item.title}-${item.href}`}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={item.isDownload || undefined}
                      className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-gray-50/70 sm:px-6 sm:py-[18px]"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3.5 sm:gap-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-50 transition-colors group-hover:bg-[#EAF7EE]">
                          <ItemIcon type={item.icon} />
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="break-words text-sm font-medium text-gray-800 transition-colors group-hover:text-[#1EAA44] sm:text-[15px]">
                            {item.title}
                          </p>
                          {item.subtitle && (
                            <p className="mt-0.5 break-words text-xs text-gray-400 sm:text-[13px]">
                              {item.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center">
                        {item.isDownload ? (
                          <svg
                            className="h-4 w-4 text-gray-300 transition-all group-hover:translate-y-0.5 group-hover:text-[#1EAA44]"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                          </svg>
                        ) : (
                          <svg
                            className="h-4 w-4 text-gray-300 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1EAA44]"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                        )}
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Complaints;