function OrgPersonCard({ person, defaultRole }) {
  const hasData = Boolean(person?.name);

  return (
    <article className="flex w-[calc(50%-8px)] max-w-[235px] flex-col items-center text-center sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]">
      {/* กรอบรูปบุคคล 3:4 */}
      <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl border border-gray-200 bg-[#F4F8F5] shadow-2xs">
        {person?.image_url ? (
          <img
            src={person.image_url}
            alt={person.name || defaultRole}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#1EAA44]/35">
            <svg
              className="h-14 w-14 sm:h-16 sm:w-16 xl:h-20 xl:w-20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
            </svg>
          </div>
        )}
      </div>

      {/* ชื่อและตำแหน่ง */}
      <div className="mt-3 w-full px-1">
        {hasData ? (
          <>
            <h3 className="text-xs font-semibold text-gray-900 sm:text-sm xl:text-base">
              {person.name}
            </h3>
            <p className="mt-0.5 text-[11px] font-medium text-[#246F3D] sm:text-xs xl:text-sm">
              {person.position || defaultRole}
            </p>
            {person.department && (
              <p className="mt-0.5 text-[10px] text-gray-500 sm:text-[11px] xl:text-xs">
                {person.department}
              </p>
            )}
          </>
        ) : (
          <>
            <div className="mx-auto h-3.5 w-3/4 rounded-full bg-gray-200/80" />
            <p className="mt-1.5 text-[11px] font-medium text-[#246F3D] sm:text-xs xl:text-sm">
              {defaultRole}
            </p>
          </>
        )}
      </div>
    </article>
  );
}

/**
 * Tiered person grid pattern:
 * - Maximum 4 cards per row on desktop (2 on smaller screens)
 * - Automatically centers horizontally when a tier has 1, 2, or 3 items
 */
function OrgPeopleGrid({ pageTitle, subtitle, introHtml = "", tiers = [] }) {
  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-8 xl:py-14">
      <div className="mx-auto max-w-[1080px]">
        <header className="mb-10 text-center xl:mb-12">
          <h1 className="text-lg font-semibold text-gray-900 underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:text-xl xl:text-2xl xl:underline-offset-[15px]">
            {pageTitle}
          </h1>
          {subtitle && (
            <p className="mt-5 text-xs text-gray-600 sm:text-sm xl:text-base">
              {subtitle}
            </p>
          )}
          {introHtml && (
            <div
              className="mx-auto mt-4 max-w-[760px] text-xs leading-relaxed text-gray-700 sm:text-sm xl:text-base [&_p]:mb-2"
              dangerouslySetInnerHTML={{ __html: introHtml }}
            />
          )}
        </header>

        <div className="space-y-12 xl:space-y-14">
          {tiers.map((tier, tIdx) => {
            const items =
              tier.items && tier.items.length > 0
                ? tier.items
                : Array.from(
                    { length: tier.placeholderCount || 1 },
                    (_, i) => ({ id: `ph-${tIdx}-${i}` })
                  );

            return (
              <section key={tier.title} className="text-center">
                <div className="mb-6 flex flex-col items-center">
                  <h2 className="text-sm font-semibold text-[#246F3D] sm:text-base xl:text-xl">
                    {tier.title}
                  </h2>
                  <div className="mt-2 h-0.5 w-12 rounded-full bg-[#1EAA44]/60" />
                </div>

                <div className="flex flex-wrap justify-center gap-4 sm:gap-6 xl:gap-7">
                  {items.map((person, idx) => (
                    <OrgPersonCard
                      key={person.id || `${tIdx}-${idx}`}
                      person={person}
                      defaultRole={tier.defaultRole || tier.title}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default OrgPeopleGrid;
