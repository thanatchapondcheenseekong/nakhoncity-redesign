import { useEffect, useState } from "react";
import OrgPeopleGrid from "../../components/OrgPeopleGrid";
import { apiFetch } from "../../api/client";

const EXECUTIVE_TIERS = [
  {
    title: "นายกเทศมนตรีนครนครศรีธรรมราช",
    defaultRole: "นายกเทศมนตรีนครนครศรีธรรมราช",
    placeholderCount: 1,
    items: [],
  },
  {
    title: "รองนายกเทศมนตรี",
    defaultRole: "รองนายกเทศมนตรี",
    placeholderCount: 4,
    items: [],
  },
  {
    title: "เลขานุการและที่ปรึกษา",
    defaultRole: "เลขานุการ / ที่ปรึกษานายกเทศมนตรี",
    placeholderCount: 4,
    items: [],
  },
];

function Executives() {
  const [introHtml, setIntroHtml] = useState("");

  useEffect(() => {
    let active = true;
    apiFetch("get_page_sections.php?page_slug=executives")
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
    <OrgPeopleGrid
      pageTitle="คณะผู้บริหาร"
      subtitle="คณะผู้บริหารเทศบาลนครนครศรีธรรมราช"
      introHtml={introHtml}
      tiers={EXECUTIVE_TIERS}
    />
  );
}

export default Executives;
