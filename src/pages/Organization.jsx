import Logo from "../assets/Logo.png";

function OrgNode({ title, variant = "green", className = "" }) {
  const styles = {
    primary:
      "border-[#1B5E32] bg-gradient-to-b from-[#246F3D] to-[#1D5931] text-white shadow-sm",
    green:
      "border-[#1EAA44]/40 bg-gradient-to-b from-[#289E4A] to-[#1E7E39] text-white shadow-xs",
    lightGreen:
      "border-[#1EAA44]/40 bg-[#E2F3E7] text-[#1E3A23] shadow-2xs",
    samnak:
      "border-[#1EAA44]/45 bg-gradient-to-b from-[#E8F6EC] to-[#D4EDDC] text-[#194A28] shadow-2xs",
    kong:
      "border-gray-300 bg-white text-gray-800 shadow-2xs",
  };

  return (
    <div
      className={`relative flex min-h-[46px] items-center justify-center rounded-2xl border px-3.5 py-2.5 text-center transition-transform duration-200 hover:-translate-y-0.5 ${styles[variant]} ${className}`}
    >
      <span className="text-[11px] font-medium leading-snug sm:text-xs xl:text-[13px]">
        {title}
      </span>
    </div>
  );
}

const TOP_UNITS = [
  { name: "สำนักปลัดเทศบาล", type: "samnak" },
  { name: "สำนักคลัง", type: "samnak" },
  { name: "สำนักช่าง", type: "samnak" },
  { name: "กองสาธารณสุข\nและสิ่งแวดล้อม", type: "kong" },
  { name: "กองการเจ้าหน้าที่", type: "kong" },
];

const BOTTOM_UNITS = [
  { name: "กองยุทธศาสตร์\nและงบประมาณ", type: "kong" },
  { name: "สำนักการศึกษา", type: "samnak" },
  { name: "สำนักการประปา", type: "samnak" },
  { name: "กองสวัสดิการสังคม", type: "kong" },
  { name: "กองการแพทย์", type: "kong" },
];

function Organization() {
  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-8 xl:py-14">
      <div className="mx-auto max-w-[1160px]">
        {/* หัวข้อหน้า */}
        <header className="mb-8 text-center xl:mb-10">
          <h1 className="text-lg font-semibold text-gray-900 underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:text-xl xl:text-2xl xl:underline-offset-[15px]">
            โครงสร้างหน่วยงาน
          </h1>
          <p className="mx-auto mt-6 max-w-[780px] text-xs leading-relaxed text-gray-600 sm:text-sm xl:text-base">
            สำนักงานเทศบาลนครนครศรีธรรมราช แบ่งโครงสร้างการบริหารราชการออกเป็น
            5 สำนัก 5 กอง 
          </p>
          <p className="mx-auto max-w-[780px] text-xs leading-relaxed text-gray-600 sm:text-sm xl:text-base">
            และสถานศึกษาในสังกัด
            เพื่อให้บริการประชาชนได้อย่างครอบคลุมและคล่องตัว
          </p>
        </header>

        {/* กรอบแผนผังโครงสร้าง */}
        <section className="rounded-3xl border border-[#C7E6CE] bg-[#F6FBF7] p-5 sm:p-8 xl:p-10">
          {/* ส่วนหัวตราสัญลักษณ์ภายในผัง */}
          <div className="mb-8 flex flex-col items-center text-center xl:mb-10">
            <img
              src={Logo}
              alt="ตราสัญลักษณ์เทศบาลนครนครศรีธรรมราช"
              className="h-14 w-auto object-contain sm:h-16 xl:h-20"
            />
            <h2 className="mt-3 text-sm font-semibold leading-snug text-[#1E3A23] sm:text-base xl:text-xl">
              โครงสร้างการแบ่งส่วนราชการ
              <br className="sm:hidden" />{" "}
              และอัตรากำลังเทศบาลนครนครศรีธรรมราช
            </h2>
          </div>

          {/* ================= DESKTOP ORG CHART (ตรงตามผังต้นฉบับ) ================= */}
          <div className="hidden lg:block">
            {/* ระดับที่ 1: สภาเทศบาล — นายกเทศมนตรี — ที่ปรึกษา (+ เลขานุการ) */}
            <div className="relative grid grid-cols-3 items-start">
              {/* ซ้าย: สภาเทศบาล */}
              <div className="relative flex justify-start pl-4 pt-1">
                <OrgNode
                  title="สภาเทศบาล"
                  variant="green"
                  className="relative z-10 w-[180px]"
                />
                {/* เส้นแนวนอนเชื่อมไปหานายกเทศมนตรี */}
                <div className="absolute top-[27px] right-0 left-[196px] h-[1.5px] bg-[#246F3D]/45" />
              </div>

              {/* กลาง: นายกเทศมนตรี */}
              <div className="relative flex flex-col items-center self-stretch pt-1">
                {/* เส้นแนวนอนซ้าย-ขวา */}
                <div className="absolute top-[27px] right-0 left-0 h-[1.5px] bg-[#246F3D]/45" />
                <OrgNode
                  title="นายกเทศมนตรี"
                  variant="primary"
                  className="relative z-10 w-[200px]"
                />
                {/* เส้นแกนกลางลงไประดับ 2 */}
                <div className="min-h-12 w-[1.5px] flex-1 bg-[#246F3D]/45" />
              </div>

              {/* ขวา: ที่ปรึกษา -> เลขานุการ */}
              <div className="relative flex flex-col items-end pr-4 pt-1">
                {/* เส้นแนวนอนเชื่อมจากนายกเทศมนตรี */}
                <div className="absolute top-[27px] right-[196px] left-0 h-[1.5px] bg-[#246F3D]/45" />
                <OrgNode
                  title="ที่ปรึกษา"
                  variant="green"
                  className="relative z-10 w-[180px]"
                />
                <div className="mr-[89px] h-4 w-[1.5px] bg-[#246F3D]/45" />
                <OrgNode
                  title="เลขานุการ"
                  variant="green"
                  className="relative z-10 w-[180px]"
                />
              </div>
            </div>

            {/* ระดับที่ 2: รองนายกเทศมนตรี (ซ้าย 2 / ขวา 2) */}
            <div className="relative flex flex-col items-center pt-4">
              {/* เส้นต่อจากนายกเทศมนตรีลงถึงแถวรองนายก */}
              <div className="absolute top-0 left-1/2 h-4 w-[1.5px] -translate-x-1/2 bg-[#246F3D]/45" />

              {/* เส้นแนวนอนเชื่อมรองนายกฯ ทั้ง 4 ผ่านแกนกลาง */}
              <div className="relative w-full">
                <div className="mx-auto flex w-[92%] justify-between">
                  {/* ฝั่งซ้าย 2 */}
                  <div className="relative flex flex-1 justify-start gap-4 pt-6">
                    <div className="absolute top-0 -right-5 left-[82px] h-[1.5px] bg-[#246F3D]/45" />
                    <div className="relative flex flex-col items-center">
                      <div className="absolute -top-6 h-6 w-[1.5px] bg-[#246F3D]/45" />
                      <OrgNode
                        title="รองนายกเทศมนตรี"
                        variant="green"
                        className="w-[165px]"
                      />
                    </div>
                    <div className="relative flex flex-col items-center">
                      <div className="absolute -top-6 h-6 w-[1.5px] bg-[#246F3D]/45" />
                      <OrgNode
                        title="รองนายกเทศมนตรี"
                        variant="green"
                        className="w-[165px]"
                      />
                    </div>
                  </div>

                  {/* แกนกลางผ่านลงปลัดเทศบาล */}
                  <div className="flex w-10 flex-col items-center">
                    <div className="h-full min-h-[96px] w-[1.5px] bg-[#246F3D]/45" />
                  </div>

                  {/* ฝั่งขวา 2 */}
                  <div className="relative flex flex-1 justify-end gap-4 pt-6">
                    <div className="absolute top-0 right-[82px] -left-5 h-[1.5px] bg-[#246F3D]/45" />
                    <div className="relative flex flex-col items-center">
                      <div className="absolute -top-6 h-6 w-[1.5px] bg-[#246F3D]/45" />
                      <OrgNode
                        title="รองนายกเทศมนตรี"
                        variant="green"
                        className="w-[165px]"
                      />
                    </div>
                    <div className="relative flex flex-col items-center">
                      <div className="absolute -top-6 h-6 w-[1.5px] bg-[#246F3D]/45" />
                      <OrgNode
                        title="รองนายกเทศมนตรี"
                        variant="green"
                        className="w-[165px]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ระดับที่ 3: ปลัดเทศบาล */}
              <OrgNode
                title="ปลัดเทศบาล"
                variant="primary"
                className="relative z-10 w-[200px]"
              />
            </div>

            {/* ระดับที่ 4: รองปลัดเทศบาล 3 คน (ซ้าย) — แกนกลาง — หน่วยตรวจสอบภายใน (ขวา) */}
            <div className="relative mx-auto grid w-[92%] grid-cols-[1fr_40px_1fr] items-stretch">
              {/* ซ้าย: รองปลัดเทศบาล 3 กล่องเรียงแนวตั้ง เชื่อมเส้นแนวตั้งเข้าแกนกลาง */}
              <div className="relative flex flex-col items-end gap-4 py-6 pr-12">
                {/* เส้นตั้งรวบรองปลัด 3 คน */}
                <div className="absolute top-[47px] right-6 bottom-[47px] w-[1.5px] bg-[#246F3D]/45" />
                {/* เส้นเชื่อมจากเส้นตั้งออกไปทางขวาชนแกนกลาง */}
                <div className="absolute top-1/2 -right-5 w-11 -translate-y-1/2 border-t-[1.5px] border-[#246F3D]/45" />

                {[1, 2, 3].map((n) => (
                  <div key={n} className="relative flex items-center">
                    <OrgNode
                      title="รองปลัดเทศบาล"
                      variant="green"
                      className="w-[175px]"
                    />
                    <div className="absolute top-1/2 -right-6 w-6 border-t-[1.5px] border-[#246F3D]/45" />
                  </div>
                ))}
              </div>

              {/* แกนกลางยาวลงไปหาส่วนราชการ */}
              <div className="flex justify-center">
                <div className="h-full w-[1.5px] bg-[#246F3D]/45" />
              </div>

              {/* ขวา: หน่วยตรวจสอบภายใน */}
              <div className="relative flex items-center pl-12">
                <div className="absolute top-1/2 -left-5 w-[68px] -translate-y-1/2 border-t-[1.5px] border-[#246F3D]/45" />
                <OrgNode
                  title="หน่วยตรวจสอบภายใน"
                  variant="green"
                  className="w-[195px]"
                />
              </div>
            </div>

            {/* ระดับที่ 5: ส่วนราชการ (5 สำนัก 5 กอง แบ่ง 2 แถวตามผัง) */}
            <div className="relative pt-6">
              {/* เส้นแกนกลางต่อเนื่องถึงแถวล่าง */}
              <div className="pointer-events-none absolute top-0 left-1/2 h-[123px] w-[1.5px] -translate-x-1/2 bg-[#246F3D]/45" />

              {/* แถวบนของ 5 สำนัก 5 กอง */}
              <div className="relative">
                <div className="absolute top-0 right-[10%] left-[10%] h-[1.5px] bg-[#246F3D]/45" />
                <div className="grid grid-cols-5 gap-4 pt-5">
                  {TOP_UNITS.map((unit) => (
                    <div key={unit.name} className="relative flex flex-col items-center">
                      <div className="absolute -top-5 h-5 w-[1.5px] bg-[#246F3D]/45" />
                      <OrgNode
                        title={
                          <span className="whitespace-pre-line">{unit.name}</span>
                        }
                        variant={unit.type}
                        className="z-10 min-h-[54px] w-full"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* แถวล่างของ 5 สำนัก 5 กอง */}
              <div className="relative mt-6">
                <div className="absolute top-0 right-[10%] left-[10%] h-[1.5px] bg-[#246F3D]/45" />
                <div className="grid grid-cols-5 gap-4 pt-5">
                  {BOTTOM_UNITS.map((unit) => (
                    <div key={unit.name} className="relative flex flex-col items-center">
                      <div className="absolute -top-5 h-5 w-[1.5px] bg-[#246F3D]/45" />
                      <OrgNode
                        title={
                          <span className="whitespace-pre-line">{unit.name}</span>
                        }
                        variant={unit.type}
                        className="z-10 min-h-[54px] w-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ================= MOBILE & IPAD LAYOUT ================= */}
          <div className="space-y-5 lg:hidden">
            <div className="flex flex-col items-center gap-3">
              <OrgNode title="นายกเทศมนตรี" variant="primary" className="w-full max-w-[260px]" />
              <div className="grid w-full max-w-[420px] grid-cols-3 gap-2">
                <OrgNode title="สภาเทศบาล" variant="green" />
                <OrgNode title="ที่ปรึกษา" variant="green" />
                <OrgNode title="เลขานุการ" variant="green" />
              </div>
              <div className="grid w-full max-w-[460px] grid-cols-2 gap-2 sm:grid-cols-4">
                {[1, 2, 3, 4].map((n) => (
                  <OrgNode key={n} title="รองนายกเทศมนตรี" variant="green" />
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 border-t border-dashed border-[#246F3D]/25 pt-5">
              <OrgNode title="ปลัดเทศบาล" variant="primary" className="w-full max-w-[240px]" />
              <div className="grid w-full max-w-[460px] grid-cols-2 gap-2 sm:grid-cols-4">
                {[1, 2, 3].map((n) => (
                  <OrgNode key={n} title="รองปลัดเทศบาล" variant="green" />
                ))}
                <OrgNode title="หน่วยตรวจสอบภายใน" variant="lightGreen" />
              </div>
            </div>

            <div className="border-t border-dashed border-[#246F3D]/25 pt-5">
              <p className="mb-3 text-center text-xs font-semibold text-[#246F3D]">
                ส่วนราชการ (5 สำนัก 5 กอง)
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {[...TOP_UNITS, ...BOTTOM_UNITS].map((unit) => (
                  <OrgNode
                    key={unit.name}
                    title={unit.name.replace("\n", "")}
                    variant={unit.type}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* คำอธิบายสีแยกสำนัก / กอง */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-[#246F3D]/15 pt-4 text-[11px] text-gray-600 xl:text-xs">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded border border-[#1EAA44]/45 bg-[#D4EDDC]" />
              5 สำนัก (สำนักปลัด, สำนักคลัง, สำนักช่าง, สำนักการศึกษา, สำนักการประปา)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded border border-gray-300 bg-white" />
              5 กอง (กองสาธารณสุขฯ, กองการเจ้าหน้าที่, กองยุทธศาสตร์ฯ, กองสวัสดิการสังคม, กองการแพทย์)
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Organization;
