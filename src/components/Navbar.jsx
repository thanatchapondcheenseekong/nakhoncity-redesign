import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import Logo from "../assets/Logo.png";
import ThailandFlag from "../assets/ThaiFlag.png";
import EnglandFlag from "../assets/EngFlag.png";
import { apiFetch, getStoredUser } from "../api/client";

const organizationItems = [
  { label: "คณะผู้บริหาร", path: "/organization/executives" },
  { label: "หัวหน้าส่วนราชการ", path: "/organization/departments" },
  { label: "สมาชิกสภาเทศบาล", path: "/organization/council" },
  { label: "แผนยุทธศาสตร์/ข้อบัญญัติ", path: "/organization/strategy" },
];

const navItems = [
  { label: "หน้าแรก", path: "/" },
  { label: "อำนาจหน้าที่", path: "/authority" },
  { label: "โครงสร้างหน่วยงาน", path: "/organization" },
  { label: "เกี่ยวกับ", path: "/about" },
  { label: "แดชบอร์ด", path: "/dashboard" },
  { label: "ท่องเที่ยว", path: "/tourism" },
  { label: "เว็บบอร์ด", path: "/webboard" },
  { label: "ติดต่อ", path: "/contact" },
];

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isOrganizationOpen, setIsOrganizationOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [language, setLanguage] = useState("ไทย");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [apiSearch, setApiSearch] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => getStoredUser());

  useEffect(() => {
    const syncAuth = () => setCurrentUser(getStoredUser());
    window.addEventListener("nakhoncity-auth-change", syncAuth);
    return () => window.removeEventListener("nakhoncity-auth-change", syncAuth);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 180);
        ticking = false;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) return;
    const timer = setTimeout(() => {
      apiFetch(`search.php?q=${encodeURIComponent(q)}`)
        .then((res) => setApiSearch(res))
        .catch(() => setApiSearch(null));
    }, 220);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const currentFlag = language === "ไทย" ? ThailandFlag : EnglandFlag;
  const isOrganizationActive = location.pathname.startsWith("/organization");

  const activeMenu =
    navItems.find((item) => {
      if (item.path === "/") return location.pathname === "/";
      if (item.path === "/organization") return isOrganizationActive;
      return (
        location.pathname === item.path ||
        location.pathname.startsWith(`${item.path}/`)
      );
    })?.label || "หน้าแรก";

  const filteredNavItems = navItems.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const filteredOrganizationItems = organizationItems.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const selectMenu = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setSearchQuery("");
    setIsSearchOpen(false);
    setIsMenuOpen(false);
    setIsOrganizationOpen(false);
    setIsLanguageOpen(false);
  };

  const handleAuthNav = () => {
    selectMenu(currentUser ? "/admin" : "/login");
  };

  const searchIconEl = (
    <svg
      className="h-5 w-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );

  const userIconEl = (
    <svg
      className="h-6 w-6 xl:h-7 xl:w-7"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </svg>
  );

  const hamburgerIconEl = (
    <svg
      className="h-7 w-7"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      {isMenuOpen ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path d="M3 6h18M3 12h18M3 18h18" />
      )}
    </svg>
  );

  const renderLanguageMenu = (showText = false) => (
    <div className="group relative shrink-0">
      <button
        type="button"
        onClick={() => {
          setIsLanguageOpen((prev) => !prev);
          setIsSearchOpen(false);
          setIsMenuOpen(false);
        }}
        aria-label="เปลี่ยนภาษา"
        aria-expanded={isLanguageOpen}
        className="flex items-center gap-2 transition-opacity duration-300 hover:opacity-70 active:opacity-50"
      >
        <img src={currentFlag} alt="" className="h-6 w-6 object-contain" />

        {showText && (
          <>
            <span className="whitespace-nowrap text-[16px] font-light">
              {language}
            </span>
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </>
        )}
      </button>

      <div
        className={`absolute right-0 top-full z-[160] w-40 pt-2 transition-all duration-200 xl:invisible xl:opacity-0 xl:group-hover:visible xl:group-hover:opacity-100 ${
          isLanguageOpen ? "block" : "hidden xl:block"
        }`}
      >
        <div className="overflow-hidden rounded-lg bg-white py-2 text-[14px] text-gray-700 shadow-lg">
          <button
            type="button"
            onClick={() => {
              setLanguage("ไทย");
              setIsLanguageOpen(false);
            }}
            className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-200 hover:bg-gray-100 ${
              language === "ไทย" ? "font-medium text-[#246F3D]" : ""
            }`}
          >
            <img src={ThailandFlag} alt="" className="h-5 w-5 object-contain" />
            ไทย
          </button>

          <button
            type="button"
            onClick={() => {
              setLanguage("อังกฤษ");
              setIsLanguageOpen(false);
            }}
            className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-200 hover:bg-gray-100 ${
              language === "อังกฤษ" ? "font-medium text-[#246F3D]" : ""
            }`}
          >
            <img src={EnglandFlag} alt="" className="h-5 w-5 object-contain" />
            อังกฤษ
          </button>
        </div>
      </div>
    </div>
  );

  const renderSearchResults = () => {
    if (!searchQuery.trim()) return null;

    const dbPosts = apiSearch?.posts || [];
    const dbDepts = apiSearch?.departments || [];
    const dbForms = apiSearch?.downloads || [];
    const dbTour = apiSearch?.tourism || [];
    const hasResults =
      filteredNavItems.length > 0 ||
      filteredOrganizationItems.length > 0 ||
      dbPosts.length > 0 ||
      dbDepts.length > 0 ||
      dbForms.length > 0 ||
      dbTour.length > 0;

    return (
      <div className="absolute left-0 top-full z-[130] mt-2 max-h-[70vh] w-full overflow-y-auto rounded-xl bg-white py-2 text-gray-700 shadow-xl">
        {hasResults ? (
          <>
            {filteredNavItems.map((item) => (
              <button
                type="button"
                key={`nav-${item.path}`}
                onClick={() => selectMenu(item.path)}
                className="flex w-full items-center justify-between px-5 py-2.5 text-left text-sm hover:bg-gray-100"
              >
                <span>{item.label}</span>
                <span className="text-[11px] text-gray-400">เมนู</span>
              </button>
            ))}

            {filteredOrganizationItems.map((item) => (
              <button
                type="button"
                key={`org-${item.path}`}
                onClick={() => selectMenu(item.path)}
                className="flex w-full items-center justify-between px-5 py-2.5 text-left text-sm hover:bg-gray-100"
              >
                <span>{item.label}</span>
                <span className="text-[11px] text-gray-400">องค์กร</span>
              </button>
            ))}

            {dbPosts.map((p) => (
              <button
                type="button"
                key={`post-${p.id}`}
                onClick={() => selectMenu(`/news/${p.id}`)}
                className="flex w-full items-center justify-between gap-2 px-5 py-2.5 text-left text-sm hover:bg-gray-100"
              >
                <span className="line-clamp-1">{p.title_th}</span>
                <span className="shrink-0 text-[11px] text-[#246F3D]">ข่าวสาร</span>
              </button>
            ))}

            {dbForms.map((f) => (
              <button
                type="button"
                key={`form-${f.id}`}
                onClick={() => selectMenu("/downloads")}
                className="flex w-full items-center justify-between gap-2 px-5 py-2.5 text-left text-sm hover:bg-gray-100"
              >
                <span className="line-clamp-1">{f.title}</span>
                <span className="shrink-0 text-[11px] text-blue-600">คำร้อง</span>
              </button>
            ))}

            {dbDepts.map((d) => (
              <button
                type="button"
                key={`dept-${d.id}`}
                onClick={() => selectMenu("/organization/departments")}
                className="flex w-full items-center justify-between gap-2 px-5 py-2.5 text-left text-sm hover:bg-gray-100"
              >
                <span className="line-clamp-1">{d.dept_name}</span>
                <span className="shrink-0 text-[11px] text-emerald-700">หน่วยงาน</span>
              </button>
            ))}

            {dbTour.map((t) => (
              <button
                type="button"
                key={`tour-${t.id}`}
                onClick={() => selectMenu(`/tourism/${t.id}`)}
                className="flex w-full items-center justify-between gap-2 px-5 py-2.5 text-left text-sm hover:bg-gray-100"
              >
                <span className="line-clamp-1">{t.title_th}</span>
                <span className="shrink-0 text-[11px] text-amber-700">ท่องเที่ยว</span>
              </button>
            ))}
          </>
        ) : (
          <p className="px-5 py-3 text-sm text-gray-400">ไม่พบข้อมูลที่ค้นหา</p>
        )}
      </div>
    );
  };

  const renderDesktopNav = (keyPrefix = "") => (
    <nav className="flex items-center justify-start gap-5 overflow-visible">
      {navItems.map((item) => (
        <div key={`${keyPrefix}${item.path}`} className="group relative shrink-0">
          <button
            type="button"
            onClick={() => selectMenu(item.path)}
            className={`flex items-center gap-1 border-b-[3px] px-1 pb-2 text-[16px] font-light whitespace-nowrap transition-all duration-200 ${
              activeMenu === item.label
                ? "border-[#A9E6B9] font-normal text-white"
                : "border-transparent text-white/85 hover:border-[#A9E6B9] hover:text-white hover:opacity-70"
            }`}
          >
            {item.label}
            {item.label === "โครงสร้างหน่วยงาน" && (
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            )}
          </button>

          {item.label === "โครงสร้างหน่วยงาน" && (
            <div className="invisible absolute left-0 top-full z-[150] w-56 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="overflow-hidden rounded-lg bg-white py-2 text-gray-700 shadow-lg">
                {organizationItems.map((subItem) => (
                  <button
                    type="button"
                    key={`${keyPrefix}${subItem.path}`}
                    onClick={() => selectMenu(subItem.path)}
                    className={`block w-full px-5 py-3 text-left text-[14px] transition-colors duration-200 hover:bg-gray-100 ${
                      location.pathname === subItem.path
                        ? "font-medium text-[#246F3D]"
                        : ""
                    }`}
                  >
                    {subItem.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </nav>
  );

  return (
    <>
      {/* 1. HEADER ตัวเต็ม (ไม่ sticky ความสูงคงที่ 180px ไม่กระตุกแน่นอน 100%) */}
      <header className="relative z-[100] w-full bg-[#246F3D] text-white">
        {/* DESKTOP: 1280px+ */}
        <div className="mx-auto hidden min-h-[180px] max-w-[1920px] items-center justify-between gap-8 xl:flex">
          <div
            onClick={() => selectMenu("/")}
            className="flex shrink-0 cursor-pointer items-center gap-4 transition-opacity duration-300 hover:opacity-70"
          >
            <img
              src={Logo}
              alt="ตราสัญลักษณ์เทศบาลนครนครศรีธรรมราช"
              className="mr-[-20px] ml-20 h-[100px] w-[150px] object-contain"
            />

            <div className="whitespace-nowrap">
              <p className="text-[16px] font-medium leading-tight">เทศบาลนคร</p>
              <h1 className="text-[20px] font-medium leading-tight">
                นครศรีธรรมราช
              </h1>
              <p className="text-[16px] font-light">
                Nakhon Si Thammarat Municipality
              </p>
            </div>
          </div>

          <div className="mr-20 flex min-w-0 flex-1 flex-col items-end justify-end gap-12">
            <div className="flex w-full items-center justify-end gap-8">
              <div className="relative flex h-[40px] w-full max-w-[400px] items-center gap-3 rounded-full bg-white px-7 text-gray-500">
                {searchIconEl}
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (!e.target.value.trim()) setApiSearch(null);
                  }}
                  placeholder="ค้นหาข้อมูล"
                  className="w-full bg-transparent text-[16px] outline-none placeholder:text-gray-400"
                />
                {renderSearchResults()}
              </div>

              {renderLanguageMenu(true)}

              <button
                type="button"
                onClick={handleAuthNav}
                aria-label={currentUser ? "ระบบจัดการหลังบ้าน" : "เข้าสู่ระบบเจ้าหน้าที่"}
                title={
                  currentUser
                    ? `เข้าสู่ระบบแล้ว: ${currentUser.full_name} (เปิดระบบหลังบ้าน)`
                    : "เข้าสู่ระบบเจ้าหน้าที่"
                }
                className="relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-white transition-opacity duration-300 hover:opacity-75 active:opacity-50"
              >
                {userIconEl}
                {currentUser && (
                  <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-[#246F3D] bg-[#4ADE80]" />
                )}
              </button>
            </div>

            <div className="mt-[-30px] ml-20">{renderDesktopNav("main-")}</div>
          </div>
        </div>

        {/* TABLET + MOBILE (sticky ปกติเพราะความสูงคงที่ 75px ไม่เปลี่ยน) */}
        <div className="sticky top-0 z-[100] bg-[#246F3D] xl:hidden">
          <div className="flex min-h-[75px] items-center justify-between px-5 sm:px-8">
            <div
              onClick={() => selectMenu("/")}
              className="flex shrink-0 cursor-pointer items-center gap-2 transition-opacity duration-300 hover:opacity-70 sm:gap-3"
            >
              <img
                src={Logo}
                alt="ตราสัญลักษณ์เทศบาลนครนครศรีธรรมราช"
                className="h-[55px] w-[75px] object-contain sm:h-[60px] sm:w-[85px]"
              />

              <div className="hidden whitespace-nowrap sm:block xl:hidden md:ml-[-10px]">
                <p className="text-[11px] font-medium leading-tight">เทศบาลนคร</p>
                <h1 className="text-[14px] font-medium leading-tight">
                  นครศรีธรรมราช
                </h1>
                <p className="text-[10px] font-light">
                  Nakhon Si Thammarat Municipality
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
              <button
                type="button"
                aria-label="ค้นหา"
                aria-expanded={isSearchOpen}
                onClick={() => {
                  setIsSearchOpen((prev) => !prev);
                  setIsMenuOpen(false);
                  setIsOrganizationOpen(false);
                  setIsLanguageOpen(false);
                }}
                className="transition-all duration-300 hover:opacity-70 active:scale-95 active:opacity-50"
              >
                {searchIconEl}
              </button>

              {renderLanguageMenu(false)}

              <button
                type="button"
                aria-label="เปิดเมนู"
                aria-expanded={isMenuOpen}
                onClick={() => {
                  setIsMenuOpen((prev) => !prev);
                  setIsSearchOpen(false);
                  setIsOrganizationOpen(false);
                  setIsLanguageOpen(false);
                }}
                className="flex h-10 w-10 items-center justify-center transition-all duration-300 hover:opacity-70 active:scale-95 active:opacity-50"
              >
                {hamburgerIconEl}
              </button>
            </div>
          </div>

          {isSearchOpen && (
            <div className="absolute left-0 top-full z-[110] w-full bg-[#246F3D] px-5 pb-4 shadow-md sm:px-8">
              <div className="relative flex h-[42px] items-center gap-3 rounded-full bg-white px-4 text-gray-500 shadow-sm">
                {searchIconEl}
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (!e.target.value.trim()) setApiSearch(null);
                  }}
                  placeholder="ค้นหาข้อมูล"
                  className="w-full bg-transparent text-[13px] text-gray-700 outline-none placeholder:text-gray-400"
                />
                <button
                  type="button"
                  aria-label="ปิดการค้นหา"
                  onClick={() => {
                    setSearchQuery("");
                    setApiSearch(null);
                    setIsSearchOpen(false);
                  }}
                  className="shrink-0 text-xs text-gray-400 hover:opacity-60"
                >
                  ✕
                </button>
                {renderSearchResults()}
              </div>
            </div>
          )}

          <div
            onClick={() => setIsMenuOpen(false)}
            className={`fixed inset-0 z-[140] bg-black/50 transition-opacity duration-300 ${
              isMenuOpen
                ? "visible opacity-100"
                : "pointer-events-none invisible opacity-0"
            }`}
          />

          <aside
            className={`fixed right-0 top-0 z-[150] flex h-dvh w-[280px] flex-col bg-[#1D6034] shadow-2xl transition-transform duration-300 ease-in-out sm:w-[320px] ${
              isMenuOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex min-h-[75px] items-center justify-between border-b border-white/15 px-5 sm:px-6">
              <span className="text-[14px] font-medium text-white/90">
                เมนูหลัก
              </span>
              <button
                type="button"
                aria-label="ปิดเมนู"
                onClick={() => setIsMenuOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-white hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto px-5 py-3 sm:px-6">
              {navItems.map((item) => (
                <div key={item.path}>
                  <button
                    type="button"
                    onClick={() => {
                      if (item.label === "โครงสร้างหน่วยงาน") {
                        setIsOrganizationOpen((prev) => !prev);
                      } else {
                        selectMenu(item.path);
                      }
                    }}
                    aria-expanded={
                      item.label === "โครงสร้างหน่วยงาน"
                        ? isOrganizationOpen
                        : undefined
                    }
                    className={`flex w-full items-center justify-between py-2.5 text-left text-[14px] font-light transition-all duration-300 hover:pl-2 hover:text-[#A9E6B9] ${
                      activeMenu === item.label
                        ? "font-normal text-[#A9E6B9]"
                        : "text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.label === "โครงสร้างหน่วยงาน" && (
                      <svg
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          isOrganizationOpen ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    )}
                  </button>

                  {item.label === "โครงสร้างหน่วยงาน" && isOrganizationOpen && (
                    <div className="mb-2 ml-3 border-l border-white/25 pl-3">
                      {organizationItems.map((subItem) => (
                        <button
                          type="button"
                          key={subItem.path}
                          onClick={() => selectMenu(subItem.path)}
                          className={`block w-full rounded-r-md py-2 pl-2.5 text-left text-[13px] font-light transition-all duration-200 hover:bg-white/10 hover:pl-4 hover:text-[#A9E6B9] ${
                            location.pathname === subItem.path
                              ? "bg-white/10 text-[#A9E6B9]"
                              : "text-white/80"
                          }`}
                        >
                          {subItem.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={handleAuthNav}
                className="mt-3 flex items-center gap-2.5 border-t border-white/20 py-3.5 text-left text-[14px] transition-all duration-300 hover:pl-2 hover:text-[#A9E6B9]"
              >
                {userIconEl}
                {currentUser
                  ? `หลังบ้าน (${currentUser.username})`
                  : "เข้าสู่ระบบเจ้าหน้าที่"}
              </button>
            </div>
          </aside>
        </div>
      </header>

      {/* 2. FIXED NAVBAR ตัวเล็กสำหรับ Desktop (ลอยลงมาเฉพาะตอนเลื่อนเกิน 180px ไม่กระทบความสูงหน้าเว็บ) */}
      <div
        className={`fixed left-0 top-0 z-[120] hidden w-full bg-[#246F3D]/95 text-white shadow-lg backdrop-blur-md transition-transform duration-300 ease-out xl:block ${
          isScrolled ? "translate-y-0" : "pointer-events-none -translate-y-full"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1920px] items-center justify-between gap-8 px-20">
          <div
            onClick={() => selectMenu("/")}
            className="flex shrink-0 cursor-pointer items-center gap-3 transition-opacity duration-300 hover:opacity-75"
          >
            <img
              src={Logo}
              alt="ตราสัญลักษณ์เทศบาลนครนครศรีธรรมราช"
              className="h-[44px] w-[55px] object-contain"
            />
            <span className="whitespace-nowrap text-[16px] font-medium">
              เทศบาลนครนครศรีธรรมราช
            </span>
          </div>

          {renderDesktopNav("sticky-")}
        </div>
      </div>
    </>
  );
}

export default Navbar;