import OrgPeopleGrid from "../../components/OrgPeopleGrid";

const DEPARTMENT_TIERS = [
  {
    title: "ผู้บริหารสูงสุดส่วนข้าราชการประจำ",
    defaultRole: "ปลัดเทศบาลนครนครศรีธรรมราช",
    placeholderCount: 1,
    items: [],
  },
  {
    title: "รองปลัดเทศบาล",
    defaultRole: "รองปลัดเทศบาลนครนครศรีธรรมราช",
    placeholderCount: 3,
    items: [],
  },
  {
    title: "ผู้อำนวยการสำนัก / กอง",
    defaultRole: "ผู้อำนวยการสำนัก / กอง",
    placeholderCount: 11,
    items: [],
  },
];

function Departments() {
  return (
    <OrgPeopleGrid
      pageTitle="หัวหน้าส่วนราชการ"
      subtitle="หัวหน้าส่วนราชการ เทศบาลนครนครศรีธรรมราช"
      introHtml=""
      tiers={DEPARTMENT_TIERS}
    />
  );
}

export default Departments;