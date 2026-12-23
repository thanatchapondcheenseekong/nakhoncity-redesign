import nakhoncityMap from "../assets/nakhoncity-map.jpg";

const CLIMATE_SEASONS = [
  {
    period: "พ.ค. – ส.ค.",
    label: "มรสุมตะวันตกเฉียงใต้",
    desc: "ลมร้อนชื้นพัดเข้าฝั่งตะวันตก ทำให้ด้านตะวันตกของเทือกเขามีฝนตกมาก ส่วนฝั่งตะวันออกมีฝนตกน้อยกว่า",
  },
  {
    period: "ก.ย. – ต.ค.",
    label: "ช่วงพายุหมุน / ดีเปรสชั่น",
    desc: "ได้รับอิทธิพลจากพายุหมุน ทำให้เกิดฝนตกทั่วไปทั้งจังหวัด",
  },
  {
    period: "พ.ย. – ม.ค.",
    label: "มรสุมตะวันออกเฉียงเหนือ",
    desc: "พื้นที่ชายฝั่งอ่าวไทย โดยเฉพาะนครศรีธรรมราชมีฝนตกชุก และอาจเกิดน้ำท่วมได้ทุกปี",
  },
  {
    period: "ก.พ. – เม.ย.",
    label: "ช่วงฝนทิ้งช่วง",
    desc: "อากาศร้อนและแห้งแล้งตลอดช่วง",
  },
];

const HISTORY_TIMELINE = [
  {
    year: "13 สิงหาคม 2453",
    title: "จัดตั้งสุขาภิบาลเมืองนครศรีธรรมราช",
    detail:
      "ตามประกาศใช้พระราชบัญญัติสุขาภิบาล ตำบลท่าวัง ตำบลคลัง ตำบลประตูไชยเหนือ ตำบลพระเสื้อเมือง ท้องถิ่นอำเภอเมืองนครศรีธรรมราช (ราชกิจจานุเบกษา เล่ม 27 หน้า 62–64 ลงวันที่ 13 สิงหาคม ร.ศ. 129) โดยมีพระยาศิริธรรมบริรักษ์ (เย็น สุวรรณปัทม) เป็นประธานการสุขาภิบาลคนแรก",
  },
  {
    year: "พ.ศ. 2474",
    title: "ประกาศเปลี่ยนแปลงเขตสุขาภิบาล",
    detail:
      "ปรับปรุงเขตสุขาภิบาลให้ตรงกับความเป็นจริง โดยสมเด็จพระเจ้าบรมวงศ์เธอ เจ้าฟ้าบริพัตรสุขุมพันธุ์ กรมพระนครสวรรค์วรพินิจ เสนาบดีกระทรวงมหาดไทยลงพระนาม (ราชกิจจานุเบกษา เล่ม 48 หน้า 674 ลงวันที่ 27 มีนาคม 2474)",
  },
  {
    year: "7 ธันวาคม 2478",
    title: "จัดตั้งเป็นเทศบาลเมืองนครศรีธรรมราช",
    detail:
      "ตราพระราชกฤษฎีกาจัดตั้งเทศบาลเมืองนครศรีธรรมราช พ.ศ. 2478 โอนทรัพย์สิน สิทธิ และหน้าที่จากสุขาภิบาลเมืองฯ (ราชกิจจานุเบกษา เล่ม 52 หน้า 1687 ลงวันที่ 10 ธันวาคม 2478)",
  },
  {
    year: "พ.ศ. 2482 – 2507",
    title: "การย้ายและก่อสร้างสำนักงานเทศบาล",
    detail:
      "เดิมตั้งอยู่ห้องแถวหน้าศาลากลางจังหวัด ปี พ.ศ. 2482 ย้ายมาอยู่อาคารเรือนไม้ทรงมานิลาชั้นเดียว (สถานที่ปัจจุบัน) หลังวาตภัยปี พ.ศ. 2505 จึงกู้เงิน กสท. 1,200,000 บาท สมทบงบเทศบาล 525,000 บาท (รวม 1,725,000 บาท) สร้างอาคารตึกสองชั้นทรงไทยโดยบริษัท กรุงเทพฯ วิวัฒน์ จำกัด เปิดใช้วันที่ 10 ธันวาคม 2507",
  },
  {
    year: "พ.ศ. 2508 & 2536",
    title: "เปลี่ยนแปลงขยายเขตเทศบาลเมือง ครั้งที่ 1 และ 2",
    detail:
      "พ.ศ. 2508 ขยายเขตครั้งที่ 1 และ พ.ศ. 2536 ขยายเขตครั้งที่ 2 (ราชกิจจานุเบกษาฉบับพิเศษ เล่ม 110 ตอนที่ 207 หน้า 37 ลงวันที่ 9 ธันวาคม 2536 โดยมีนายชวน หลีกภัย นายกรัฐมนตรี เป็นผู้รับสนองพระบรมราชโองการ)",
  },
  {
    year: "8 ตุลาคม 2537",
    title: "ยกฐานะเป็นเทศบาลนครนครศรีธรรมราช",
    detail:
      "ตามพระราชกฤษฎีกาจัดตั้งเทศบาลนครนครศรีธรรมราช พ.ศ. 2537 (ราชกิจจานุเบกษา เล่ม 111 ตอนที่ 36 ก ลงวันที่ 24 สิงหาคม 2537) มีผลบังคับใช้พ้นกำหนด 45 วันนับแต่วันประกาศ คือวันที่ 8 ตุลาคม 2537",
  },
];

const EMBLEM_MEANINGS = [
  {
    title: "องค์พระธาตุ",
    desc: "หมายถึง เจดีย์พระบรมธาตุ ปูชนียสถานอันสำคัญของเมืองนครศรีธรรมราช เป็นวัตถุโบราณในทางพุทธศาสนา และสัญลักษณ์ประจำเมือง",
  },
  {
    title: "ยอดเจดีย์มีรัศมี",
    desc: "หมายถึง ความเจริญรุ่งเรืองแห่งพระพุทธศาสนา ซึ่งประดุจแสงสว่าง",
  },
  {
    title: "ประดิษฐานอยู่บนพาน 2 ชั้น",
    desc: "หมายถึง เป็นที่เคารพบูชาและเทิดทูนของชาวนครศรีธรรมราชและพุทธศาสนิกชนทั่วไป",
  },
  {
    title: "ราชสีห์คู่เฝ้าพระธาตุ",
    desc: "หมายถึง เทศบาลซึ่งอยู่ในความดูแลของกระทรวงมหาดไทย มีหน้าที่ในการรักษา ทำนุบำรุงรักษาบ้านเมือง เพื่อความเจริญรุ่งเรืองของบ้านเมือง",
  },
];

function SectionHeading({ title }) {
  return (
    <h2 className="mb-6 text-left text-xl font-semibold text-[#246F3D] sm:text-2xl">
      {title}
    </h2>
  );
}

function About() {
  return (
    <main className="min-h-screen bg-white px-4 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-[920px]">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-lg font-semibold text-gray-900 underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:text-xl xl:text-2xl xl:underline-offset-[15px]">
            เกี่ยวกับเทศบาลนครนครศรีธรรมราช
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
            สภาพทั่วไปและข้อมูลพื้นฐาน ลักษณะทางภูมิศาสตร์ ประวัติความเป็นมา
            อำนาจหน้าที่ และตราสัญลักษณ์
          </p>
        </header>

        {/* Quick Summary Row */}
        <div className="mb-16 grid grid-cols-1 gap-6 border-gray-200 py-8 text-center sm:grid-cols-3">
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">พื้นที่รับผิดชอบ</p>
            <p className="mt-1 text-2xl font-bold text-[#1EAA44]">22.56</p>
            <p className="text-xs text-gray-500">ตารางกิโลเมตร</p>
          </div>
          <div className="sm:border-x sm:border-gray-200">
            <p className="text-xs text-gray-500 sm:text-sm">
              ประชากรในเขตเทศบาล
            </p>
            <p className="mt-1 text-2xl font-bold text-[#1EAA44]">100,000+</p>
            <p className="text-xs text-gray-500">คน</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">
              ยกฐานะเป็นเทศบาลนคร
            </p>
            <p className="mt-1 text-2xl font-bold text-[#1EAA44]">พ.ศ. 2537</p>
            <p className="text-xs text-gray-500">มีผล 8 ตุลาคม 2537</p>
          </div>
        </div>

        <div className="space-y-16 text-sm leading-loose text-gray-700 sm:text-base">
          {/* สภาพทั่วไปและข้อมูลพื้นฐาน */}
          <section>
            <SectionHeading title="สภาพทั่วไปและข้อมูลพื้นฐาน (ด้านกายภาพ)" />

            {/* 1.1 */}
            <div className="space-y-6 border-t border-gray-200 pt-6 md:grid md:grid-cols-12 md:gap-8 md:space-y-0">
              <div className="text-left md:col-span-3">
                <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                  1.1 เมืองนครศรีธรรมราช
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  ประวัติชุมชนและที่ตั้ง
                </p>
              </div>
              <div className="space-y-4 text-justify [text-justify:inter-character] md:col-span-9">
                <p>
                  <strong>เมืองนครศรีธรรมราช</strong>{" "}
                  คือพื้นที่ส่วนใหญ่ของเขตเทศบาลนครนครศรีธรรมราช
                  เป็นชุมชนที่มีหลักฐานย้อนหลังไปมากกว่า 1,500 ปี
                  เมืองนี้ก่อตัวอยู่บนสันทรายที่เรียกว่า{" "}
                  <em>&ldquo;หาดทรายแก้ว&rdquo;</em> ซึ่งทอดยาวตามแนวเหนือ-ใต้
                  ทำให้ตัวเมืองมีลักษณะยาวมาจนถึงปัจจุบัน
                </p>
                <p>
                  ประชากรประกอบด้วยคนไทยดั้งเดิม รวมถึงผู้คนจากการอพยพและการค้า
                  ทั้งอินเดีย จีน และชาวมุสลิมจากจังหวัดชายแดนภาคใต้
                  ในอดีตชาวยุโรปบันทึกชื่อเมืองนี้ไว้ในแผนที่ว่า{" "}
                  <strong>&ldquo;ลิกอร์&rdquo; (Ligor)</strong>{" "}
                  จึงมีความหลากหลายทางวัฒนธรรม ศาสนา และวิถีชีวิต
                  ที่อยู่ร่วมกันอย่างกลมเกลียว
                </p>
                <p>
                  ปัจจุบันเขตเทศบาลขยายออกไปทั้งทางตะวันออกและตะวันตกของแนวสันทราย
                  รวมเนื้อที่ <strong>22.56 ตารางกิโลเมตร</strong>{" "}
                  มีประชากรเกินกว่า <strong>100,000 คน</strong>
                </p>
              </div>
            </div>

            {/* อาณาเขตจังหวัด & เทศบาล */}
            <div className="mt-8 space-y-6 border-t border-gray-200 pt-6 md:grid md:grid-cols-12 md:gap-8 md:space-y-0">
              <div className="text-left md:col-span-3">
                <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                  อาณาเขตติดต่อ
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  จังหวัดและเขตเทศบาล
                </p>
              </div>
              <div className="space-y-6 md:col-span-9">
                <div>
                  <h4 className="mb-3 text-left text-sm font-semibold text-gray-900">
                    เขตเทศบาลนครนครศรีธรรมราช (22.56 ตร.กม.)
                  </h4>
                  <dl className="grid grid-cols-1 gap-x-8 gap-y-3 text-left sm:grid-cols-2">
                    <div className="border-l-2 border-[#1EAA44] pl-3">
                      <dt className="font-semibold text-gray-900">ทิศเหนือ</dt>
                      <dd className="text-gray-600">ติดต่อกับตำบลปากพูน</dd>
                    </div>
                    <div className="border-l-2 border-[#1EAA44] pl-3">
                      <dt className="font-semibold text-gray-900">ทิศใต้</dt>
                      <dd className="text-gray-600">ติดต่อกับตำบลท่าเรือ</dd>
                    </div>
                    <div className="border-l-2 border-[#1EAA44] pl-3">
                      <dt className="font-semibold text-gray-900">
                        ทิศตะวันออก
                      </dt>
                      <dd className="text-gray-600">
                        ตำบลปากพูน ตำบลปากนคร และตำบลท่าไร่
                      </dd>
                    </div>
                    <div className="border-l-2 border-[#1EAA44] pl-3">
                      <dt className="font-semibold text-gray-900">
                        ทิศตะวันตก
                      </dt>
                      <dd className="text-gray-600">
                        ตำบลโพธิ์เสด็จ ตำบลมะม่วงสองต้น และตำบลนาเคียน
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-left text-xs leading-relaxed text-gray-600 sm:text-sm">
                    <strong className="text-gray-900">พื้นที่ครอบคลุม:</strong>{" "}
                    ตำบลในเมือง, ตำบลท่าวัง, ตำบลคลัง, ตำบลนาเคียน
                    (บางส่วนของหมู่ที่ 3 และ 4) และตำบลโพธิ์เสด็จ (หมู่ที่ 1
                    ทั้งหมด และบางส่วนของหมู่ที่ 2, 3, 7 และ 9)
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-5">
                  <h4 className="mb-1 text-left text-sm font-semibold text-gray-900">
                    จังหวัดนครศรีธรรมราช (9,942.50 ตร.กม.)
                  </h4>
                  <p className="mb-3 text-left text-xs text-gray-500">
                    ละติจูด 8° ถึง 9°10&prime; เหนือ · ลองจิจูด 99°15&prime; ถึง
                    100°10&prime; ตะวันออก
                  </p>
                  <dl className="grid grid-cols-1 gap-x-8 gap-y-2 text-left text-sm sm:grid-cols-2">
                    <div>
                      <dt className="font-semibold text-gray-900">ทิศเหนือ</dt>
                      <dd className="text-gray-600">
                        จ.สุราษฎร์ธานี และอ่าวบ้านดอน (อ.ขนอม)
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-gray-900">ทิศใต้</dt>
                      <dd className="text-gray-600">
                        จ.สงขลา จ.พัทลุง และ จ.ตรัง
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-gray-900">
                        ทิศตะวันออก
                      </dt>
                      <dd className="text-gray-600">
                        อ่าวไทย ชายฝั่งยาว 225 กม.
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-gray-900">
                        ทิศตะวันตก
                      </dt>
                      <dd className="text-gray-600">
                        จ.สุราษฎร์ธานี และ จ.กระบี่
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            {/* 1.2 ภูมิประเทศ */}
            <div className="mt-8 space-y-6 border-t border-gray-200 pt-6 md:grid md:grid-cols-12 md:gap-8 md:space-y-0">
              <div className="text-left md:col-span-3">
                <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                  1.2 ลักษณะภูมิประเทศ
                </h3>
                <p className="mt-1 text-xs text-gray-500">แบ่งออกเป็น 3 ส่วน</p>
              </div>
              <div className="space-y-4 md:col-span-9">
                {[
                  {
                    title: "ส่วนที่ 1 เขตที่ราบชายฝั่งตะวันออก",
                    desc: "ตั้งแต่เทือกเขานครศรีธรรมราชและเทือกเขาบรรทัดไปจนถึงอ่าวไทย เหมาะแก่การทำนา ทำสวน เลี้ยงสัตว์ และประมงชายฝั่ง (อ.ขนอม, อ.สิชล, อ.ท่าศาลา, อ.ปากพนัง, อ.หัวไทร, อ.เชียรใหญ่, อ.ชะอวด, อ.เฉลิมพระเกียรติ, อ.พระพรหม)",
                  },
                  {
                    title: "ส่วนที่ 2 เขตที่ราบเชิงเขาตะวันตก",
                    desc: "ลักษณะเป็นที่ราบลูกฟูก ต้นน้ำไหลลงสู่แม่น้ำตรังและแม่น้ำตาปี เป็นเขตทำสวนยางพาราและสวนผลไม้มากที่สุดในจังหวัด (อ.พิปูน, อ.ฉวาง, อ.ทุ่งใหญ่, อ.ทุ่งสง, อ.บางขัน, อ.ถ้ำพรรณรา, อ.นาบอน, อ.ช้างกลาง)",
                  },
                  {
                    title: "ส่วนที่ 3 เขตเทือกเขาตอนกลาง",
                    desc: "มียอดเขาสูงสุดคือเขาหลวง ครอบคลุมอุทยานแห่งชาติเขาหลวง น้ำตกโยง และเขานัน เป็นแหล่งป่าไม้และท่องเที่ยวธรรมชาติ (อ.พรหมคีรี, อ.ลานสกา, อ.ร่อนพิบูลย์, อ.จุฬาภรณ์, อ.นบพิตำ)",
                  },
                ].map((part) => (
                  <div
                    key={part.title}
                    className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0"
                  >
                    <h4 className="text-left font-semibold text-gray-900">
                      {part.title}
                    </h4>
                    <p className="mt-1 text-justify text-gray-600 [text-justify:inter-character]">
                      {part.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 1.3 ภูมิอากาศ */}
            <div className="mt-8 space-y-6 border-t border-gray-200 pt-6 md:grid md:grid-cols-12 md:gap-8 md:space-y-0">
              <div className="text-left md:col-span-3">
                <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                  1.3 ลักษณะภูมิอากาศ
                </h3>
                <p className="mt-1 text-xs text-gray-500">แบ่งตามช่วงเดือน</p>
              </div>
              <div className="md:col-span-9">
                <dl className="divide-y divide-gray-100">
                  {CLIMATE_SEASONS.map((season) => (
                    <div
                      key={season.period}
                      className="py-3 first:pt-0 sm:grid sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="text-left font-semibold text-[#1EAA44] sm:col-span-3">
                        {season.period}
                      </dt>
                      <dd className="mt-1 text-left sm:col-span-9 sm:mt-0">
                        <span className="font-semibold text-gray-900">
                          {season.label}:{" "}
                        </span>
                        <span className="text-gray-600">{season.desc}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* 1.4 - 1.5 ดินและแหล่งน้ำ */}
            <div className="mt-8 space-y-6 border-t border-gray-200 pt-6 md:grid md:grid-cols-12 md:gap-8 md:space-y-0">
              <div className="text-left md:col-span-3">
                <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                  1.4 ดิน &amp; 1.5 แหล่งน้ำ
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  ทรัพยากรในเขตเทศบาล
                </p>
              </div>
              <div className="grid grid-cols-1 gap-6 text-left sm:grid-cols-2 md:col-span-9">
                <div>
                  <h4 className="font-semibold text-gray-900">ลักษณะของดิน</h4>
                  <p className="mt-1 text-gray-600">
                    ดินแตกต่างกันตามเขตพื้นที่ ส่วนใหญ่เป็นดินทราย
                    และบางส่วนเป็นดินคละ ดินนา ดินตื่น
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    ลักษณะของแหล่งน้ำ
                  </h4>
                  <p className="mt-1 text-gray-600">
                    เดิมใช้น้ำดิบจากคลองป่าเหล้า (ห่างจากการประปาราว 550 เมตร)
                    ต่อมาปี พ.ศ. 2539 ก่อสร้างท่อส่งน้ำดิบจากคลองท่าดี อ.ลานสกา
                    มายังโรงกรองน้ำทวดทอง
                  </p>
                </div>
              </div>
            </div>
          </section>

          <hr className="border-gray-200" />

          {/* แผนที่เขตเทศบาล */}
          <section>
            <SectionHeading title="แผนที่เขตเทศบาลนครนครศรีธรรมราช" />
            <img
              src={nakhoncityMap}
              alt="แผนที่เขตเทศบาลนครนครศรีธรรมราช"
              className="mx-auto max-h-[850px] w-full object-contain"
            />
            <p className="mt-3 text-center text-xs text-gray-500 sm:text-sm">
              ผังแสดงขอบเขตเทศบาลนครนครศรีธรรมราช สถานที่สำคัญ สัญลักษณ์โรงเรียน
              วัด มัสยิด โรงพยาบาล และเส้นทางคมนาคม
            </p>
          </section>

          <hr className="border-gray-200" />

          {/* อำนาจหน้าที่ และโครงสร้างการบริหาร */}
          <section>
            <SectionHeading title="เทศบาล อำนาจหน้าที่ และโครงสร้างการบริหาร" />
            <p className="mb-8 text-justify [text-justify:inter-character]">
              การปกครองรูปแบบเทศบาลเป็นการกระจายอำนาจให้ท้องถิ่นปกครองตนเองตามระบอบประชาธิปไตย
              เริ่มตั้งแต่รัชสมัยพระบาทสมเด็จพระจุลจอมเกล้าเจ้าอยู่หัว
              (สุขาภิบาลกรุงเทพฯ ร.ศ. 116 / สุขาภิบาลท่าฉลอม พ.ศ. 2448)
              ปัจจุบันใช้บังคับตาม พ.ร.บ.เทศบาล พ.ศ. 2496 (แก้ไขล่าสุดฉบับที่ 13
              พ.ศ. 2552) แบ่งออกเป็น 3 ระดับ ได้แก่ เทศบาลตำบล เทศบาลเมือง
              และเทศบาลนคร
            </p>

            {/* หน้าที่ */}
            <div className="space-y-4 border-t border-gray-200 pt-6 md:grid md:grid-cols-12 md:gap-8 md:space-y-0">
              <div className="text-left md:col-span-3">
                <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                  หน้าที่ของเทศบาลนคร
                </h3>
                <p className="mt-1 text-xs text-gray-500">ตามมาตรา 56</p>
              </div>
              <div className="md:col-span-9">
                <ol className="list-decimal space-y-2 pl-5 text-left">
                  <li>
                    <strong>กิจการตามมาตรา 53 และ 50:</strong>{" "}
                    รักษาความสงบเรียบร้อย, บำรุงทางบก/ทางน้ำ,
                    รักษาความสะอาดและกำจัดขยะ, ป้องกันโรคติดต่อ, ดับเพลิง,
                    การศึกษา, พัฒนาสตรี เด็ก เยาวชน ผู้สูงอายุ ผู้พิการ,
                    บำรุงศิลปวัฒนธรรม, น้ำประปา, โรงฆ่าสัตว์, สถานพยาบาล,
                    ทางระบายน้ำ, ส้วมสาธารณะ, ไฟฟ้าแสงสว่าง และสถานธนานุบาล
                  </li>
                  <li>
                    <strong>สงเคราะห์มารดาและเด็ก:</strong>{" "}
                    ให้มีและบำรุงการสงเคราะห์มารดาและเด็ก
                  </li>
                  <li>
                    <strong>สาธารณกุศล:</strong>{" "}
                    กิจการอย่างอื่นซึ่งจำเป็นเพื่อการสาธารณกุศล
                  </li>
                  <li>
                    <strong>สุขลักษณะและอนามัย:</strong> ควบคุมร้านจำหน่ายอาหาร
                    โรงมหรสพ และสถานบริการอื่น
                  </li>
                  <li>
                    <strong>ที่อยู่อาศัย:</strong>{" "}
                    จัดการเกี่ยวกับที่อยู่อาศัยและการปรับปรุงแหล่งเสื่อมโทรม
                  </li>
                  <li>
                    <strong>พื้นที่สาธารณะและจราจร:</strong> จัดให้มีและควบคุมตลาด
                    ท่าเทียบเรือ ท่าข้าม และที่จอดรถ
                  </li>
                  <li>
                    <strong>ผังเมือง:</strong> การวางผังเมืองและการควบคุมการก่อสร้าง
                  </li>
                  <li>
                    <strong>การท่องเที่ยว:</strong> การส่งเสริมกิจการท่องเที่ยว
                  </li>
                </ol>
                <p className="mt-4 text-left text-xs text-gray-500 sm:text-sm">
                  รวมถึงกิจการตามมาตรา 54 เช่น สุสานและฌาปนสถาน การส่งเสริมอาชีพ
                  โรงเรียนอาชีวศึกษา สนามกีฬา สวนสาธารณะ และการเทศพาณิชย์
                </p>
              </div>
            </div>

            {/* รายได้ & การบริหาร */}
            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-gray-200 pt-6 text-left sm:grid-cols-2">
              <div>
                <h3 className="mb-3 text-sm font-semibold text-gray-900 sm:text-base">
                  รายได้ของเทศบาล (มาตรา 66)
                </h3>
                <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
                  <li>ภาษีอากรตามกฎหมาย</li>
                  <li>ค่าธรรมเนียม ค่าใบอนุญาต และค่าปรับ</li>
                  <li>รายได้จากทรัพย์สินของเทศบาล</li>
                  <li>รายได้จากการสาธารณูปโภคและเทศพาณิชย์</li>
                  <li>พันธบัตรหรือเงินกู้ตามกฎหมาย</li>
                  <li>เงินกู้จากกระทรวงทบวงกรม องค์กร หรือนิติบุคคล</li>
                  <li>เงินอุดหนุนจากรัฐบาลหรือ อบจ.</li>
                  <li>เงินและทรัพย์สินที่มีผู้อุทิศให้</li>
                  <li>รายได้อื่นใดตามกฎหมายกำหนด</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-3 text-sm font-semibold text-gray-900 sm:text-base">
                  การบริหารเทศบาลนคร
                </h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="border-l-2 border-[#1EAA44] pl-3">
                    <strong className="text-gray-900">ฝ่ายบริหาร:</strong>{" "}
                    นายกเทศมนตรีมาจากการเลือกตั้ง วาระละ 4 ปี
                    แต่งตั้งรองนายกเทศมนตรีได้ไม่เกิน 4 คน
                    พร้อมที่ปรึกษาและเลขานุการ
                  </li>
                  <li className="border-l-2 border-[#1EAA44] pl-3">
                    <strong className="text-gray-900">ฝ่ายนิติบัญญัติ:</strong>{" "}
                    สภาเทศบาลประกอบด้วยสมาชิก 24 คน มาจากการเลือกตั้ง วาระละ 4
                    ปี โดยมีประธานสภา 1 คน และรองประธานสภา 1 คน
                  </li>
                  <li className="border-l-2 border-[#1EAA44] pl-3">
                    <strong className="text-gray-900">ส่วนราชการ:</strong>{" "}
                    แบ่งเป็นสำนักปลัดเทศบาล
                    และส่วนราชการอื่นตามที่นายกเทศมนตรีประกาศกำหนดโดยความเห็นชอบของกระทรวงมหาดไทย
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <hr className="border-gray-200" />

          {/* ประวัติความเป็นมา (Timeline) */}
          <section>
            <SectionHeading title="ประวัติความเป็นมาและการยกฐานะ" />
            <div className="relative ml-2 space-y-7 border-l border-gray-300 pl-6 text-left">
              {HISTORY_TIMELINE.map((item) => (
                <div key={item.year} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#1EAA44]" />
                  <p className="text-xs font-semibold text-[#1EAA44] sm:text-sm">
                    {item.year}
                  </p>
                  <h3 className="mt-0.5 text-base font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="border-gray-200" />

          {/* ตราสัญลักษณ์ประจำเทศบาล */}
          <section>
            <SectionHeading title="ตราสัญลักษณ์ประจำเทศบาลนครนครศรีธรรมราช" />
            <p className="mb-6 text-left text-gray-700">
              ตราเครื่องหมายเทศบาลในปัจจุบันเป็น รูปราชสีห์เฝ้าพระธาตุ มีความหมายดังนี้
            </p>
            <dl className="divide-y divide-gray-200 border-t border-gray-200">
              {EMBLEM_MEANINGS.map((item) => (
                <div
                  key={item.title}
                  className="py-4 text-left sm:grid sm:grid-cols-12 sm:gap-6"
                >
                  <dt className="text-sm font-semibold text-gray-900 sm:col-span-4 sm:text-base">
                    {item.title}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-gray-600 sm:col-span-8 sm:mt-0 sm:text-base">
                    {item.desc}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </main>
  );
}

export default About;