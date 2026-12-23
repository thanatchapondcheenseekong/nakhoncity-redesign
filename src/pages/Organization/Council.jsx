import { useEffect, useState } from "react";
import { apiFetch } from "../../api/client";

const COUNCIL_EXECUTIVES = {
  president: {
    id: "president-1",
    name: "",
    position: "ประธานสภาเทศบาล",
    image_url: null,
  },
  deputiesAndSecretary: [
    {
      id: "vice-president-1",
      name: "",
      position: "รองประธานสภาเทศบาล",
      image_url: null,
    },
    {
      id: "secretary-1",
      name: "",
      position: "เลขานุการสภาเทศบาล",
      image_url: null,
    },
  ],
};

const CONSTITUENCY_DISTRICTS = [1, 2, 3, 4].map((districtNo) => ({
  districtNo,
  label: `เขตเลือกตั้งที่ ${districtNo}`,
  members: Array.from({ length: 6 }, (_, idx) => ({
    id: `d${districtNo}-m${idx + 1}`,
    name: "",
    position: "สมาชิกสภาเทศบาล",
    image_url: null,
  })),
}));

const PortraitPlaceholder = ({ compact = false }) => (
  <div className="flex h-full w-full items-center justify-center bg-[#F4F8F5] text-[#1EAA44]/35">
    <svg
      className={compact ? "h-10 w-10 sm:h-12 sm:w-12" : "h-14 w-14 sm:h-16 sm:w-16 xl:h-20 xl:w-20"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </svg>
  </div>
);

function CouncilPersonCard({ person, compact = false }) {
  const hasData = Boolean(person?.name);

  return (
    <article
      className={`flex flex-col items-center text-center ${
        compact ? "w-full" : "w-[210px] sm:w-[235px]"
      }`}
    >
      <div
        className={`aspect-[3/4] w-full overflow-hidden border border-gray-200 bg-[#F4F8F5] shadow-2xs ${
          compact ? "rounded-xl" : "rounded-2xl"
        }`}
      >
        {person?.image_url ? (
          <img
            src={person.image_url}
            alt={person.name || person.position}
            className="h-full w-full object-cover"
          />
        ) : (
          <PortraitPlaceholder compact={compact} />
        )}
      </div>

      <div className={compact ? "mt-2 w-full px-0.5" : "mt-3 w-full px-1"}>
        {hasData ? (
          <>
            <h3
              className={`font-semibold text-gray-900 ${
                compact ? "text-[11px] sm:text-xs" : "text-xs sm:text-sm xl:text-base"
              }`}
            >
              {person.name}
            </h3>
            <p
              className={`mt-0.5 font-medium text-[#246F3D] ${
                compact ? "text-[10px] sm:text-[11px]" : "text-[11px] sm:text-xs xl:text-sm"
              }`}
            >
              {person.position}
            </p>
          </>
        ) : (
          <>
            <div
              className={`mx-auto w-3/4 rounded-full bg-gray-200/80 ${
                compact ? "h-2.5" : "h-3.5"
              }`}
            />
            <p
              className={`font-medium text-[#246F3D] ${
                compact
                  ? "mt-1 text-[10px] sm:text-[11px]"
                  : "mt-1.5 text-[11px] sm:text-xs xl:text-sm"
              }`}
            >
              {person.position}
            </p>
          </>
        )}
      </div>
    </article>
  );
}

function Council() {
  const [introHtml, setIntroHtml] = useState("");

  useEffect(() => {
    let active = true;
    apiFetch("get_page_sections.php?page_slug=council")
      .then((data) => {
        if (!active || !Array.isArray(data)) return;
        setIntroHtml(
          data
            .map((section) => section.content_html)
            .filter(Boolean)
            .join("")
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-6 xl:py-14">
      <div className="mx-auto max-w-[1240px]">
        <header className="mb-10 text-center xl:mb-12">
          <h1 className="text-lg font-semibold text-gray-900 underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:text-xl xl:text-2xl xl:underline-offset-[15px]">
            สมาชิกสภาเทศบาล
          </h1>
          <p className="mt-5 text-xs text-gray-600 sm:text-sm xl:text-base">
            เทศบาลนครนครศรีธรรมราช
          </p>
          {introHtml && (
            <div
              className="mx-auto mt-4 max-w-[760px] text-xs leading-relaxed text-gray-700 sm:text-sm xl:text-base [&_p]:mb-2"
              dangerouslySetInnerHTML={{ __html: introHtml }}
            />
          )}
        </header>

        {/* แถวที่ 1: ประธานสภาเทศบาล (1 คนตรงกลาง) */}
        <section className="flex justify-center">
          <CouncilPersonCard person={COUNCIL_EXECUTIVES.president} />
        </section>

        {/* แถวที่ 2: รองประธานสภาเทศบาล และเลขานุการสภาเทศบาล (2 คนตรงกลาง) */}
        <section className="mt-8 flex flex-wrap justify-center gap-6 sm:mt-10 sm:gap-8 xl:gap-10">
          {COUNCIL_EXECUTIVES.deputiesAndSecretary.map((person) => (
            <CouncilPersonCard key={person.id} person={person} />
          ))}
        </section>

        {/* แถวที่ 3: สมาชิกสภาเทศบาลแบ่งตามเขตเลือกตั้ง (4 เขต x เขตละ 6 คน) */}
        <section className="mt-12 xl:mt-14">
          <div className="mb-7 flex flex-col items-center text-center">
            <h2 className="text-sm font-semibold text-[#246F3D] sm:text-base xl:text-xl">
              สมาชิกสภาเทศบาลแบ่งตามเขตเลือกตั้ง
            </h2>
            <div className="mt-2 h-0.5 w-12 rounded-full bg-[#1EAA44]/60" />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
            {CONSTITUENCY_DISTRICTS.map((district) => (
              <div
                key={district.districtNo}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs"
              >
                <div className="flex items-center justify-center gap-1.5 bg-[#246F3D] px-3 py-3 text-white">
                  <svg
                    className="h-4 w-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <h3 className="text-xs font-semibold sm:text-sm">
                    {district.label}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-3 p-3.5 sm:gap-3.5 sm:p-4 xl:gap-2.5 xl:p-3">
                  {district.members.map((member) => (
                    <CouncilPersonCard key={member.id} person={member} compact />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Council;
