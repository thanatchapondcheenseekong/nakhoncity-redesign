import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  apiFetch,
  getStoredUser,
  clearAuthSession,
  mediaUrl,
  formatThaiDate,
} from "../../api/client";
import MediaUploadField from "../../components/MediaUploadField";
import logo from "../../assets/Logo.png"

// ── Typography Scale ──
const TYPO = {
  h2: "text-lg font-semibold text-gray-900",
  h3: "text-base font-semibold text-gray-800",
  body: "text-sm",
  meta: "text-xs",
  label: "mb-1.5 block text-xs text-gray-600",
  th: "px-4 py-3 text-xs font-normal text-gray-500",
  td: "px-4 py-3 text-sm text-gray-700",
};

// ── Standard Budget Pattern Templates ──
const BUDGET_INCOME_TEMPLATE = [
  "หมวดภาษีอากร",
  "หมวดค่าธรรมเนียม ค่าปรับ และใบอนุญาต",
  "หมวดรายได้จากทรัพย์สิน",
  "หมวดรายได้เบ็ดเตล็ด",
  "หมวดภาษีจัดสรร",
  "หมวดเงินอุดหนุน",
];

const BUDGET_EXPENSE_TEMPLATE = [
  "งบกลาง",
  "งบบุคลากร (เงินเดือนและค่าจ้าง)",
  "งบดำเนินงาน (ค่าตอบแทน ใช้สอย และวัสดุ)",
  "งบดำเนินงาน (ค่าสาธารณูปโภค)",
  "งบลงทุน (ค่าครุภัณฑ์ ที่ดิน และสิ่งก่อสร้าง)",
  "งบเงินอุดหนุนและรายจ่ายอื่น",
];

// ── CSV / Excel Export Helper (UTF-8 BOM for Thai in Excel) ──
function downloadExcelCsv(filename, headers, rows) {
  const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csvContent = [
    headers.map(escape).join(","),
    ...rows.map((r) => r.map(escape).join(",")),
  ].join("\n");
  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// ── Inline SVG Icons ──
const IconPlus = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const IconEdit = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
  </svg>
);

const IconTrash = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}>
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6M14 11v6" />
  </svg>
);

const IconCheck = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const IconX = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const IconSearch = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const IconExternal = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}>
    <path d="M14 3h7v7" />
    <path d="M10 14 21 3" />
    <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
  </svg>
);

const IconChart = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}>
    <path d="M3 3v18h18" />
    <path d="M7 16v-5M12 16V8M17 16v-3" />
  </svg>
);

const IconLogout = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="M16 17l5-5-5-5M21 12H9" />
  </svg>
);

const IconMenu = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const IconChevronDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const IconReset = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </svg>
);

const IconDownload = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="M7 10l5 5 5-5" />
    <path d="M12 15V3" />
  </svg>
);

// ── Reusable Form & Filter Components ──
const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-sm text-gray-800 outline-none transition-colors placeholder:text-gray-400 focus:border-[#1EAA44] focus:ring-2 focus:ring-[#1EAA44]/15 disabled:bg-gray-100 disabled:text-gray-500";

function FormField({ label, required = false, className = "", children }) {
  return (
    <div className={className}>
      <label className={TYPO.label}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

function SelectInput({ value, onChange, children, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={onChange}
        className={`${inputClass} appearance-none pr-9`}
      >
        {children}
      </select>
      <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400">
        <IconChevronDown />
      </span>
    </div>
  );
}

function IconButton({ title, onClick, variant = "default", children }) {
  const styles = {
    default: "text-gray-500 hover:bg-gray-100 hover:text-gray-900",
    edit: "text-[#246F3D] hover:bg-emerald-50",
    danger: "text-red-600 hover:bg-red-50",
    success: "text-[#246F3D] hover:bg-emerald-50",
  };
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${styles[variant]}`}
    >
      {children}
    </button>
  );
}

function ConfirmModal({ open, title, description, itemName, loading, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]">
      <div className="fixed inset-0" onClick={loading ? undefined : onCancel} />

      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-xl">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
            <IconTrash size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold text-gray-900">
              {title || "ยืนยันการลบข้อมูล"}
            </h3>
            {itemName && (
              <p className="mt-1.5 break-all rounded-lg bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-800">
                {itemName}
              </p>
            )}
            {description && (
              <p className="mt-2 text-xs leading-relaxed text-gray-500">
                {description}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50"
          >
            ยกเลิก
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-sm text-white transition-colors hover:bg-red-700 disabled:opacity-60"
          >
            <IconTrash size={14} />
            <span>{loading ? "กำลังลบ..." : "ยืนยันลบ"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle, addLabel, showForm, onAddClick, onCancelClick }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className={TYPO.h2}>{title}</h2>
        {subtitle && <p className={`mt-0.5 ${TYPO.body} text-gray-500`}>{subtitle}</p>}
      </div>
      {addLabel && (
        showForm ? (
          <button
            type="button"
            onClick={onCancelClick}
            className={`inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 py-2 ${TYPO.body} text-gray-700 hover:bg-gray-50`}
          >
            <IconX size={15} />
            <span>ปิดฟอร์ม</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onAddClick}
            className={`inline-flex items-center gap-1.5 rounded-lg bg-[#1EAA44] px-4 py-2 ${TYPO.body} text-white hover:bg-[#19933B]`}
          >
            <IconPlus size={15} />
            <span>{addLabel}</span>
          </button>
        )
      )}
    </div>
  );
}

function FilterBar({ search, onSearchChange, placeholder = "ค้นหา...", selects = [], count, total, onReset }) {
  const hasFilter = search.trim() !== "" || selects.some((s) => s.value !== "");
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 rounded-xl border border-gray-200/80 bg-gray-50/60 p-3">
      <div className="flex flex-1 flex-wrap items-end gap-2.5">
        <div className="min-w-[200px] flex-1 sm:max-w-xs">
          <label className="mb-1 block text-xs text-gray-500">ค้นหา</label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconSearch />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={placeholder}
              className={`${inputClass} pl-9`}
            />
          </div>
        </div>

        {selects.map((s) => (
          <div key={s.label} className="min-w-[150px]">
            <label className="mb-1 block text-xs text-gray-500">{s.label}</label>
            <SelectInput
              value={s.value}
              onChange={(e) => s.onChange(e.target.value)}
            >
              <option value="">ทั้งหมด</option>
              {s.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </SelectInput>
          </div>
        ))}

        {hasFilter && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-[38px] items-center gap-1 rounded-lg px-2.5 text-xs text-gray-500 hover:bg-gray-200/70 hover:text-gray-800"
          >
            <IconX size={13} />
            <span>ล้างตัวกรอง</span>
          </button>
        )}
      </div>

      <p className="pb-2 text-xs text-gray-500">
        แสดง {count} จาก {total} รายการ
      </p>
    </div>
  );
}

const MENU_GROUPS = [
  {
    title: "ภาพรวม",
    items: [
      { key: "overview", label: "ภาพรวม & Audit Logs", roles: ["super_admin", "pr_admin", "editor"] },
    ],
  },
  {
    title: "จัดการเนื้อหาเว็บไซต์",
    items: [
      { key: "posts", label: "ข่าวสาร & ประกาศ", roles: ["super_admin", "pr_admin", "editor"] },
      { key: "banners", label: "แบนเนอร์ & กิจกรรม", roles: ["super_admin", "pr_admin"] },
      { key: "service_links", label: "บริการ & รวมลิงก์", roles: ["super_admin", "pr_admin"] },
      { key: "download_forms", label: "แบบฟอร์มคำร้อง PDF", roles: ["super_admin", "pr_admin", "editor"] },
      { key: "tourism", label: "แหล่งท่องเที่ยว 5 ย่าน", roles: ["super_admin", "pr_admin", "editor"] },
      { key: "webboard", label: "จัดการเว็บบอร์ด", roles: ["super_admin", "pr_admin", "editor"] },
      { key: "media", label: "คลังสื่อ (UUID)", roles: ["super_admin", "pr_admin", "editor"] },
    ],
  },
  {
    title: "องค์กร & งบประมาณ",
    items: [
      { key: "page_sections", label: "ข้อมูลองค์กร / อำนาจฯ", roles: ["super_admin", "pr_admin"] },
      { key: "departments", label: "อัปเดตข้อมูลส่วนงาน", roles: ["super_admin", "pr_admin", "editor"] },
      { key: "budgets", label: "แดชบอร์ดงบประมาณ", roles: ["super_admin", "pr_admin", "editor"] },
    ],
  },
  {
    title: "ตั้งค่าระบบ",
    items: [
      { key: "site_settings", label: "ตั้งค่ากลางเว็บไซต์", roles: ["super_admin"] },
      { key: "users", label: "จัดการผู้ใช้งาน", roles: ["super_admin"] },
    ],
  },
];

const DOWNLOAD_CATS = [
  "ทั่วไป",
  "กองการเจ้าหน้าที่",
  "ขอรับสวัสดิการ",
  "งานทะเบียนราษฎรและบัตรฯ",
  "ภาษีที่ดินและสิ่งปลูกสร้าง",
  "กองสวัสดิการสังคม",
];

const DEPT_PRESETS = [
  { code: "MAYOR", name: "คณะผู้บริหารเทศบาล" },
  { code: "COUNCIL", name: "สมาชิกสภาเทศบาล" },
  { code: "ICT", name: "ศูนย์เทคโนโลยีสารสนเทศ" },
  { code: "PR", name: "ฝ่ายประชาสัมพันธ์ สำนักปลัดเทศบาล" },
  { code: "CLK", name: "สำนักปลัดเทศบาล" },
  { code: "FIN", name: "สำนักคลัง" },
  { code: "ENG", name: "สำนักช่าง" },
  { code: "EDU", name: "สำนักการศึกษา" },
  { code: "MED", name: "กองการแพทย์ / โรงพยาบาลเทศบาล" },
  { code: "HLTH", name: "สำนักสาธารณสุขและสิ่งแวดล้อม" },
  { code: "SOC", name: "กองสวัสดิการสังคม" },
  { code: "HR", name: "กองการเจ้าหน้าที่" },
  { code: "STRAT", name: "กองยุทธศาสตร์และงบประมาณ" },
  { code: "AUDIT", name: "หน่วยตรวจสอบภายใน" },
];

const POSITION_OPTIONS = [
  "นายกเทศมนตรีนครนครศรีธรรมราช",
  "รองนายกเทศมนตรีนครนครศรีธรรมราช",
  "เลขานุการนายกเทศมนตรี",
  "ที่ปรึกษานายกเทศมนตรี",
  "ประธานสภาเทศบาล",
  "รองประธานสภาเทศบาล",
  "สมาชิกสภาเทศบาล",
  "ปลัดเทศบาล",
  "รองปลัดเทศบาล",
  "ผู้อำนวยการสำนัก",
  "ผู้อำนวยการกอง",
  "หัวหน้าส่วนงาน / หัวหน้าฝ่าย",
];

const SERVICE_CATEGORY_OPTIONS = [
  "5 สำนัก 5 กอง",
  "โรงเรียนในสังกัด",
  "ศูนย์บริการสาธารณสุข",
  "โรงพยาบาลเทศบาล",
  "บริการออนไลน์",
  "อื่นๆ",
];

const POST_CAT_LABELS = {
  news: "ข่าวประชาสัมพันธ์",
  procurement: "ข่าวประกวดราคา",
  external: "ข่าวฝาก",
  job: "ข่าวรับสมัครงาน",
  election: "ข่าวเลือกตั้ง",
  multimedia: "มัลติมีเดีย",
};

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase() || "AD";
}

function buildPatternRows() {
  return [
    ...BUDGET_INCOME_TEMPLATE.map((name) => ({
      flow_type: "income",
      category_name: name,
      estimated_amount: "",
      actual_amount: "",
    })),
    ...BUDGET_EXPENSE_TEMPLATE.map((name) => ({
      flow_type: "outcome",
      category_name: name,
      estimated_amount: "",
      actual_amount: "",
    })),
  ];
}

function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => getStoredUser());
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  // Confirm Delete Modal State
  const [confirmState, setConfirmState] = useState({
    open: false,
    title: "",
    itemName: "",
    description: "",
    onConfirm: null,
  });
  const [confirmLoading, setConfirmLoading] = useState(false);

  const openConfirmDelete = ({ title, itemName, description, onConfirm }) => {
    setConfirmState({ open: true, title, itemName, description, onConfirm });
  };

  const closeConfirm = () => {
    if (confirmLoading) return;
    setConfirmState({ open: false, title: "", itemName: "", description: "", onConfirm: null });
  };

  const handleConfirmAction = async () => {
    if (!confirmState.onConfirm) return;
    setConfirmLoading(true);
    try {
      await confirmState.onConfirm();
      setConfirmState({ open: false, title: "", itemName: "", description: "", onConfirm: null });
    } catch (err) {
      fail(err);
    } finally {
      setConfirmLoading(false);
    }
  };

  // Shared lists
  const [overview, setOverview] = useState(null);
  const [posts, setPosts] = useState([]);
  const [banners, setBanners] = useState([]);
  const [links, setLinks] = useState([]);
  const [forms, setForms] = useState([]);
  const [sections, setSections] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [selectedBudgetId, setSelectedBudgetId] = useState(null);
  const [budgetItems, setBudgetItems] = useState([]);
  const [budgetPatternRows, setBudgetPatternRows] = useState(() => buildPatternRows());
  const [savingPattern, setSavingPattern] = useState(false);
  const [routes, setRoutes] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [topics, setTopics] = useState([]);
  const [mediaFiles, setMediaFiles] = useState([]);
  const [settingsMap, setSettingsMap] = useState({});
  const [usersList, setUsersList] = useState([]);

  // Filter state
  const [search, setSearch] = useState("");
  const [filterA, setFilterA] = useState("");
  const [filterB, setFilterB] = useState("");

  const resetFilters = () => {
    setSearch("");
    setFilterA("");
    setFilterB("");
  };

  // Default form values
  const EMPTY_POST = {
    id: null, doc_no: "", category: "news", title_th: "",
    content_html: "", youtube_url: "", cover_media_id: null,
    cover_path: "", pdf_media_id: null, pdf_path: "",
    is_pinned: false, status: "published", department_id: "",
  };
  const EMPTY_BANNER = {
    id: null, zone: "hero_banner", badge_label: "", title_th: "",
    media_id: null, file_path: "", link_url: "/", sort_order: 1, is_active: true,
  };
  const EMPTY_LINK = {
    id: null, section: "all_link", tab_name: "", title_th: "",
    subtitle_th: "", url: "", media_id: null, file_path: "",
    sort_order: 1, is_active: true,
  };
  const EMPTY_FORM_DOC = {
    id: null, tab_category: DOWNLOAD_CATS[0], title: "", media_id: null, file_path: "",
  };
  const EMPTY_SECTION = {
    id: null, page_slug: "about", section_title: "", content_html: "",
    media_id: null, file_path: "", sort_order: 1,
  };
  const EMPTY_BUDGET = {
    id: null, fiscal_year: 2569, period_label: "1 ตุลาคม 2568 - 30 กันยายน 2569",
    status_label: "กำลังดำเนินการ", is_latest: false,
    total_est_income: 0, total_act_income: 0, total_est_expense: 0, total_act_expense: 0,
  };
  const EMPTY_DEPT = {
    id: null, dept_code: "", dept_name: "", position_title: "",
    description: "", head_name: "", phone: "", email: "",
    office_location: "", media_id: null, file_path: "",
  };
  const EMPTY_USER = {
    id: null, username: "", password: "", full_name: "",
    department_id: "", role: "editor", is_active: true,
  };

  // Forms state
  const [postForm, setPostForm] = useState(EMPTY_POST);
  const [bannerForm, setBannerForm] = useState(EMPTY_BANNER);
  const [linkForm, setLinkForm] = useState(EMPTY_LINK);
  const [formDoc, setFormDoc] = useState(EMPTY_FORM_DOC);
  const [sectionForm, setSectionForm] = useState(EMPTY_SECTION);
  const [budgetForm, setBudgetForm] = useState(EMPTY_BUDGET);
  const [stopForm, setStopForm] = useState({
    route_id: 1, stop_name: "", description: "", sort_order: 1,
  });
  const [deptForm, setDeptForm] = useState(EMPTY_DEPT);
  const [userForm, setUserForm] = useState(EMPTY_USER);

  const flash = (msg) => {
    setNotice(msg);
    setError("");
    setTimeout(() => setNotice(""), 3500);
  };

  const fail = (err) => {
    setError(err?.message || "เกิดข้อผิดพลาด");
  };

  useEffect(() => {
    if (!getStoredUser()) {
      navigate("/login", { replace: true });
      return;
    }
    apiFetch("auth_me.php")
      .then((res) => { if (res?.user) setUser(res.user); })
      .catch(() => {
        clearAuthSession();
        navigate("/login", { replace: true });
      });
  }, [navigate]);

  const loadTab = useCallback(
    async (tab) => {
      try {
        if (tab === "overview") {
          setOverview(await apiFetch("admin_crud.php?resource=overview"));
        } else if (tab === "posts") {
          const [p, d] = await Promise.all([
            apiFetch("admin_crud.php?resource=posts"),
            apiFetch("admin_crud.php?resource=departments"),
          ]);
          setPosts(p);
          setDepartments(d);
        } else if (tab === "banners") {
          setBanners(await apiFetch("admin_crud.php?resource=banners"));
        } else if (tab === "service_links") {
          setLinks(await apiFetch("admin_crud.php?resource=service_links"));
        } else if (tab === "download_forms") {
          setForms(await apiFetch("admin_crud.php?resource=download_forms"));
        } else if (tab === "page_sections") {
          setSections(await apiFetch("admin_crud.php?resource=page_sections"));
        } else if (tab === "budgets") {
          const list = await apiFetch("admin_crud.php?resource=budget_years");
          setBudgets(list);
          if (list.length > 0 && !selectedBudgetId) setSelectedBudgetId(list[0].id);
        } else if (tab === "tourism") {
          setRoutes(await apiFetch("get_tourism.php"));
        } else if (tab === "departments") {
          setDepartments(await apiFetch("admin_crud.php?resource=departments"));
        } else if (tab === "webboard") {
          setTopics(await apiFetch("get_webboard.php"));
        } else if (tab === "media") {
          setMediaFiles(await apiFetch("admin_crud.php?resource=media_files"));
        } else if (tab === "site_settings") {
          const s = await apiFetch("get_settings.php");
          setSettingsMap(s.settings || {});
        } else if (tab === "users") {
          const [u, d] = await Promise.all([
            apiFetch("admin_crud.php?resource=users"),
            apiFetch("admin_crud.php?resource=departments"),
          ]);
          setUsersList(u);
          setDepartments(d);
        }
      } catch (err) {
        fail(err);
      }
    },
    [selectedBudgetId]
  );

  useEffect(() => {
    if (!user) return;
    resetFilters();
    setShowForm(false);
    let cancelled = false;
    Promise.resolve().then(() => { if (!cancelled) loadTab(activeTab); });
    return () => { cancelled = true; };
  }, [activeTab, user, loadTab]);

  useEffect(() => {
    if (activeTab === "budgets" && selectedBudgetId) {
      apiFetch(`admin_crud.php?resource=budget_items&budget_year_id=${selectedBudgetId}`)
        .then(setBudgetItems)
        .catch(() => {});
    }
  }, [activeTab, selectedBudgetId]);

  const handleLogout = async () => {
    try { await apiFetch("auth_logout.php", { method: "POST" }); } catch { /* ignore */ }
    clearAuthSession();
    navigate("/login");
  };

  // Auto-calculate totals for budget pattern form
  const patternTotals = useMemo(() => {
    return budgetPatternRows.reduce(
      (acc, r) => {
        const est = Number(r.estimated_amount) || 0;
        const act = Number(r.actual_amount) || 0;
        if (r.flow_type === "income") {
          acc.estIncome += est;
          acc.actIncome += act;
        } else {
          acc.estExpense += est;
          acc.actExpense += act;
        }
        return acc;
      },
      { estIncome: 0, actIncome: 0, estExpense: 0, actExpense: 0 }
    );
  }, [budgetPatternRows]);

  const updatePatternRow = (idx, field, value) => {
    setBudgetPatternRows((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row))
    );
  };

  const handleSaveBudgetPattern = async () => {
    if (!selectedBudgetId) return;
    setSavingPattern(true);
    try {
      const validRows = budgetPatternRows.filter(
        (r) => r.category_name.trim() !== "" && (Number(r.estimated_amount) > 0 || Number(r.actual_amount) > 0)
      );
      if (validRows.length === 0) {
        fail({ message: "กรุณากรอกยอดเงินอย่างน้อย 1 หมวด" });
        setSavingPattern(false);
        return;
      }
      for (const row of validRows) {
        await apiFetch("admin_crud.php?resource=budget_items", {
          method: "POST",
          body: JSON.stringify({
            budget_year_id: selectedBudgetId,
            flow_type: row.flow_type,
            category_name: row.category_name.trim(),
            estimated_amount: Number(row.estimated_amount) || 0,
            actual_amount: Number(row.actual_amount) || 0,
          }),
        });
      }
      flash(`บันทึกแพทเทิร์นงบประมาณ ${validRows.length} หมวดเรียบร้อย`);
      setBudgetPatternRows(buildPatternRows());
      setBudgetItems(await apiFetch(`admin_crud.php?resource=budget_items&budget_year_id=${selectedBudgetId}`));
    } catch (err) {
      fail(err);
    } finally {
      setSavingPattern(false);
    }
  };

  // ── Filtered Lists ──
  const q = search.trim().toLowerCase();

  const filteredLogs = useMemo(() => {
    const list = overview?.recent_logs || [];
    return list.filter((log) => {
      if (filterA && log.action !== filterA) return false;
      if (!q) return true;
      return `${log.full_name || ""} ${log.username || ""} ${log.action || ""} ${log.target_table || ""} ${log.ip_address || ""}`
        .toLowerCase()
        .includes(q);
    });
  }, [overview, q, filterA]);

  const logActionOptions = useMemo(() => {
    const set = new Set((overview?.recent_logs || []).map((l) => l.action).filter(Boolean));
    return [...set].map((v) => ({ value: v, label: v }));
  }, [overview]);

  const filteredPosts = useMemo(() => posts.filter((p) => {
    if (filterA && p.category !== filterA) return false;
    if (filterB && String(p.department_id) !== String(filterB)) return false;
    if (!q) return true;
    return `${p.doc_no || ""} ${p.title_th || ""} ${p.department_name || ""}`.toLowerCase().includes(q);
  }), [posts, q, filterA, filterB]);

  const filteredBanners = useMemo(() => banners.filter((b) => {
    if (filterA && b.zone !== filterA) return false;
    if (filterB && String(Number(b.is_active)) !== filterB) return false;
    if (!q) return true;
    return `${b.title_th || ""} ${b.badge_label || ""} ${b.zone || ""}`.toLowerCase().includes(q);
  }), [banners, q, filterA, filterB]);

  const filteredLinks = useMemo(() => links.filter((l) => {
    if (filterA && l.section !== filterA) return false;
    if (filterB && (l.tab_name || "") !== filterB) return false;
    if (!q) return true;
    return `${l.title_th || ""} ${l.tab_name || ""} ${l.url || ""}`.toLowerCase().includes(q);
  }), [links, q, filterA, filterB]);

  const filteredForms = useMemo(() => forms.filter((f) => {
    if (filterA && f.tab_category !== filterA) return false;
    if (!q) return true;
    return `${f.title || ""} ${f.tab_category || ""}`.toLowerCase().includes(q);
  }), [forms, q, filterA]);

  const filteredSections = useMemo(() => sections.filter((s) => {
    if (filterA && s.page_slug !== filterA) return false;
    if (!q) return true;
    return `${s.section_title || ""} ${s.page_slug || ""}`.toLowerCase().includes(q);
  }), [sections, q, filterA]);

  const filteredBudgets = useMemo(() => budgets.filter((b) => {
    if (filterA && b.status_label !== filterA) return false;
    if (!q) return true;
    return `${b.fiscal_year || ""} ${b.status_label || ""} ${b.uploaded_by_name || ""}`.toLowerCase().includes(q);
  }), [budgets, q, filterA]);

  const filteredRoutes = useMemo(() => routes.filter((r) => {
    if (filterA && String(r.id) !== filterA) return false;
    if (!q) return true;
    const stopText = (r.stops || []).map((st) => `${st.stop_name} ${st.description}`).join(" ");
    return `${r.title_th || ""} ${r.summary || ""} ${stopText}`.toLowerCase().includes(q);
  }), [routes, q, filterA]);

  const filteredDepartments = useMemo(() => departments.filter((d) => {
    if (!q) return true;
    return `${d.dept_name || ""} ${d.head_name || ""} ${d.dept_code || ""} ${d.updated_by_name || ""}`
      .toLowerCase()
      .includes(q);
  }), [departments, q]);

  const filteredTopics = useMemo(() => topics.filter((t) => {
    if (filterA && (t.status || "รับเรื่องแล้ว") !== filterA) return false;
    if (!q) return true;
    return `${t.title || ""} ${t.author_name || ""}`.toLowerCase().includes(q);
  }), [topics, q, filterA]);

  const filteredMedia = useMemo(() => mediaFiles.filter((m) => {
    const isPdf = m.file_path?.toLowerCase().endsWith(".pdf");
    if (filterA === "pdf" && !isPdf) return false;
    if (filterA === "image" && isPdf) return false;
    if (!q) return true;
    return `${m.original_name || ""} ${m.safe_filename || ""} ${m.uploaded_by_name || ""}`.toLowerCase().includes(q);
  }), [mediaFiles, q, filterA]);

  const filteredUsers = useMemo(() => usersList.filter((u) => {
    if (filterA && u.role !== filterA) return false;
    if (filterB && String(u.department_id) !== String(filterB)) return false;
    if (!q) return true;
    return `${u.full_name || ""} ${u.username || ""} ${u.dept_name || u.department_name || ""}`
      .toLowerCase()
      .includes(q);
  }), [usersList, q, filterA, filterB]);

  const filteredSettings = useMemo(() => Object.entries(settingsMap).filter(([key, val]) => {
    if (!q) return true;
    return `${key} ${val || ""}`.toLowerCase().includes(q);
  }), [settingsMap, q]);

  if (!user) return null;

  const activeMenuItem =
    MENU_GROUPS.flatMap((g) => g.items).find((i) => i.key === activeTab) ||
    { label: "ภาพรวม & Audit Logs" };

  return (
    <div className="flex min-h-screen bg-[#F3F6FA]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[252px] shrink-0 flex-col bg-[#246F3D] text-white/85 transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center gap-3 border-b border-white/15 px-5">
          <div className="flex h-15 w-15 shrink-0 items-center justify-center overflow-hidden rounded-xl p-1 pt-2">
            <img
              src={logo}
              alt="โลโก้เทศบาลนครนครศรีธรรมราช"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p className="text-sm text-white">เทศบาลนครฯ CMS</p>
            <p className="text-[11px] text-emerald-100/80">ระบบจัดการหลังบ้าน</p>
          </div>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
          {MENU_GROUPS.map((group) => {
            const visibleItems = group.items.filter((t) => t.roles.includes(user.role));
            if (visibleItems.length === 0) return null;
            return (
              <div key={group.title}>
                <p className="mb-2 px-3 text-[11px] uppercase tracking-wider text-emerald-100/70">
                  {group.title}
                </p>
                <div className="space-y-0.5">
                  {visibleItems.map((tab) => {
                    const isActive = activeTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => {
                          setActiveTab(tab.key);
                          setSidebarOpen(false);
                        }}
                        className={`relative flex w-full items-center rounded-lg px-3 py-2 text-left ${TYPO.body} transition-colors ${
                          isActive
                            ? "bg-white text-[#246F3D]"
                            : "text-white/85 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-[#1EAA44]" />
                        )}
                        <span className="pl-1">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>
      </aside>

      {/* ── Main Content ── */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-gray-200/80 bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
            >
              <IconMenu />
            </button>
            <div>
              <p className="text-sm font-semibold text-gray-800">{activeMenuItem.label}</p>
              <p className="text-[11px] text-gray-400">หน้าแรก / Admin / {activeMenuItem.label}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50 sm:inline-flex"
            >
              <IconExternal size={14} />
              <span>ดูหน้าเว็บจริง</span>
            </a>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className="flex items-center gap-2.5 rounded-xl px-2 py-1 text-left transition-colors hover:bg-gray-50"
              >
                <div className="hidden text-right sm:block">
                  <p className="text-xs font-medium text-gray-800">{user.full_name}</p>
                  <p className="text-[11px] text-gray-400">
                    {user.department_name || user.dept_name || user.role}
                  </p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1EAA44] text-xs font-semibold text-white">
                  {getInitials(user.full_name)}
                </div>
                <span className="text-gray-400">
                  <IconChevronDown />
                </span>
              </button>

              {profileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setProfileOpen(false)}
                  />
                  <div className="absolute right-0 z-20 mt-2 w-56 rounded-xl border border-gray-200/80 bg-white p-1.5 shadow-lg">
                    <div className="border-b border-gray-100 px-3 py-2">
                      <p className="truncate text-xs font-medium text-gray-800">{user.full_name}</p>
                      <p className="truncate text-[11px] text-gray-400">{user.role}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        handleLogout();
                      }}
                      className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-600 transition-colors hover:bg-red-50"
                    >
                      <IconLogout size={14} />
                      <span>ออกจากระบบ</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          {notice && (
            <div className={`mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 ${TYPO.body} text-emerald-800`}>
              <IconCheck />
              <span>{notice}</span>
            </div>
          )}
          {error && (
            <div className={`mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 ${TYPO.body} text-red-700`}>
              {error}
            </div>
          )}

          {/* 1. OVERVIEW */}
          {activeTab === "overview" && overview && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { k: "ข่าวสาร & ประกาศ", v: overview.counts.posts, pct: 72, bar: "bg-[#1EAA44]", note: "เผยแพร่แล้ว" },
                  { k: "แบนเนอร์ที่เปิดอยู่", v: overview.counts.banners, pct: 55, bar: "bg-emerald-500", note: "แสดงหน้าแรก" },
                  { k: "ไฟล์ในคลังสื่อ (UUID)", v: overview.counts.media_files, pct: 64, bar: "bg-[#246F3D]", note: `${overview.counts.media_total_kb} KB` },
                  { k: "ยอดดาวน์โหลดคำร้อง", v: overview.counts.total_downloads, pct: 80, bar: "bg-emerald-600", note: "สะสมทั้งหมด" },
                ].map((c) => (
                  <div key={c.k} className="rounded-xl border border-gray-200/80 bg-white p-5">
                    <p className={`${TYPO.meta} text-gray-500`}>{c.k}</p>
                    <p className="mt-1.5 text-2xl font-semibold text-gray-900">{c.v}</p>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                      <div className={`h-full rounded-full ${c.bar}`} style={{ width: `${c.pct}%` }} />
                    </div>
                    <p className={`mt-2 ${TYPO.meta} text-gray-400`}>{c.note}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 rounded-xl border border-gray-200/80 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className={TYPO.h3}>ประวัติการใช้งานล่าสุด (Audit Logs)</h3>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs text-[#246F3D]">
                      บันทึกชื่อจริงผู้ใช้งาน
                    </span>
                    <IconButton
                      title="ดาวน์โหลด Excel"
                      variant="success"
                      onClick={() =>
                        downloadExcelCsv(
                          "audit_logs.csv",
                          ["ชื่อจริงผู้ใช้งาน", "กิจกรรม", "ตาราง", "ID", "IP", "เวลาบันทึก"],
                          filteredLogs.map((l) => [
                            l.full_name || l.username || "-",
                            l.action || "-",
                            l.target_table || "-",
                            l.target_id || "-",
                            l.ip_address || "-",
                            l.created_at || "-",
                          ])
                        )
                      }
                    >
                      <IconDownload />
                    </IconButton>
                  </div>
                </div>

                <FilterBar
                  search={search}
                  onSearchChange={setSearch}
                  placeholder="ค้นหาชื่อ, กิจกรรม, ตาราง, IP..."
                  selects={[
                    {
                      label: "กิจกรรม",
                      value: filterA,
                      onChange: setFilterA,
                      options: logActionOptions,
                    },
                  ]}
                  count={filteredLogs.length}
                  total={overview.recent_logs.length}
                  onReset={resetFilters}
                />

                <div className="overflow-x-auto rounded-lg border border-gray-100">
                  <table className="w-full text-left">
                    <thead className="border-b border-gray-100 bg-gray-50/70">
                      <tr>
                        <th className={TYPO.th}>ชื่อจริงผู้ใช้งาน</th>
                        <th className={TYPO.th}>กิจกรรม</th>
                        <th className={TYPO.th}>ตาราง / ID</th>
                        <th className={TYPO.th}>IP</th>
                        <th className={TYPO.th}>เวลาบันทึก</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-gray-50/60">
                          <td className={`${TYPO.td} font-medium text-gray-800`}>
                            {log.full_name || log.username || "-"}
                          </td>
                          <td className={TYPO.td}>
                            <span className={`rounded-md bg-gray-100 px-2 py-0.5 font-mono ${TYPO.meta}`}>
                              {log.action}
                            </span>
                          </td>
                          <td className={TYPO.td}>
                            {log.target_table ? `${log.target_table} #${log.target_id || "-"}` : "-"}
                          </td>
                          <td className={`${TYPO.td} font-mono`}>{log.ip_address}</td>
                          <td className={TYPO.td}>{log.created_at}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Non-overview Tabs */}
          {activeTab !== "overview" && (
            <section className="rounded-xl border border-gray-200/80 bg-white p-5 sm:p-6">
              {/* 2. POSTS CRUD */}
              {activeTab === "posts" && (
                <div className="space-y-5">
                  <SectionHeader
                    title="จัดการข่าวสาร ประกาศ และมัลติมีเดีย"
                    addLabel="เพิ่มข่าวสาร"
                    showForm={showForm}
                    onAddClick={() => { setPostForm(EMPTY_POST); setShowForm(true); }}
                    onCancelClick={() => { setPostForm(EMPTY_POST); setShowForm(false); }}
                  />

                  {showForm && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        try {
                          await apiFetch("admin_crud.php?resource=posts", {
                            method: postForm.id ? "PUT" : "POST",
                            body: JSON.stringify(postForm),
                          });
                          flash(postForm.id ? "อัปเดตข่าวเรียบร้อย" : "เพิ่มข่าวใหม่เรียบร้อย");
                          setPostForm(EMPTY_POST);
                          setShowForm(false);
                          loadTab("posts");
                        } catch (err) { fail(err); }
                      }}
                      className="grid grid-cols-1 gap-4 rounded-xl border border-emerald-200 bg-emerald-50/30 p-5 sm:grid-cols-2"
                    >
                      <FormField className="sm:col-span-2" label="หัวข้อข่าว" required>
                        <input className={inputClass} placeholder="กรอกหัวข้อข่าวหรือประกาศ" required value={postForm.title_th} onChange={(e) => setPostForm({ ...postForm, title_th: e.target.value })} />
                      </FormField>

                      <FormField label="เลขฉบับ / เลขที่เอกสาร">
                        <input className={inputClass} placeholder="เช่น 6946" value={postForm.doc_no} onChange={(e) => setPostForm({ ...postForm, doc_no: e.target.value })} />
                      </FormField>

                      <FormField label="หมวดหมู่ข่าว">
                        <SelectInput value={postForm.category} onChange={(e) => setPostForm({ ...postForm, category: e.target.value })}>
                          {Object.entries(POST_CAT_LABELS).map(([k, label]) => (
                            <option key={k} value={k}>{label}</option>
                          ))}
                        </SelectInput>
                      </FormField>

                      <FormField label="ส่วนงานเจ้าของข่าว">
                        <SelectInput value={postForm.department_id} onChange={(e) => setPostForm({ ...postForm, department_id: e.target.value })}>
                          <option value="">-- เลือกส่วนงาน --</option>
                          {departments.map((d) => <option key={d.id} value={d.id}>{d.dept_name}</option>)}
                        </SelectInput>
                      </FormField>

                      <FormField label="ลิงก์ YouTube (ถ้ามี)">
                        <input className={inputClass} placeholder="https://www.youtube.com/watch?v=..." value={postForm.youtube_url} onChange={(e) => setPostForm({ ...postForm, youtube_url: e.target.value })} />
                      </FormField>

                      <FormField className="sm:col-span-2" label="เนื้อหาข่าว">
                        <textarea rows={3} className={inputClass} placeholder="กรอกรายละเอียดเนื้อหาข่าว" value={postForm.content_html} onChange={(e) => setPostForm({ ...postForm, content_html: e.target.value })} />
                      </FormField>

                      <MediaUploadField accept="image/*" folder="news" label="รูปหน้าปกข่าว" mediaId={postForm.cover_media_id} previewPath={postForm.cover_path} onUploaded={(id, m) => setPostForm({ ...postForm, cover_media_id: id, cover_path: m.file_path })} />
                      <MediaUploadField accept="application/pdf" folder="docs" label="ไฟล์ประกาศแนบ (.pdf)" mediaId={postForm.pdf_media_id} previewPath={postForm.pdf_path} onUploaded={(id, m) => setPostForm({ ...postForm, pdf_media_id: id, pdf_path: m.file_path })} />

                      <div className="flex flex-wrap items-center gap-3 pt-1 sm:col-span-2">
                        <label className={`flex items-center gap-2 ${TYPO.body} text-gray-700`}>
                          <input type="checkbox" className="h-4 w-4 accent-[#1EAA44]" checked={!!postForm.is_pinned} onChange={(e) => setPostForm({ ...postForm, is_pinned: e.target.checked })} />
                          ปักหมุดข่าวเด่น
                        </label>
                        <SelectInput className="w-40" value={postForm.status} onChange={(e) => setPostForm({ ...postForm, status: e.target.value })}>
                          <option value="published">เผยแพร่แล้ว</option>
                          <option value="draft">ฉบับร่าง</option>
                        </SelectInput>
                        <button type="submit" className={`inline-flex items-center gap-1.5 rounded-lg bg-[#1EAA44] px-5 py-2 ${TYPO.body} text-white hover:bg-[#19933B]`}>
                          <IconCheck />
                          <span>บันทึก</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => { setPostForm(EMPTY_POST); setShowForm(false); }}
                          className={`rounded-lg border border-gray-200 bg-white px-4 py-2 ${TYPO.body} text-gray-600 hover:bg-gray-50`}
                        >
                          ยกเลิก
                        </button>
                      </div>
                    </form>
                  )}

                  <FilterBar
                    search={search}
                    onSearchChange={setSearch}
                    placeholder="ค้นหาหัวข้อข่าว, เลขฉบับ..."
                    selects={[
                      {
                        label: "หมวด",
                        value: filterA,
                        onChange: setFilterA,
                        options: Object.entries(POST_CAT_LABELS).map(([k, label]) => ({ value: k, label })),
                      },
                      {
                        label: "หน่วยงาน",
                        value: filterB,
                        onChange: setFilterB,
                        options: departments.map((d) => ({ value: String(d.id), label: d.dept_name })),
                      },
                    ]}
                    count={filteredPosts.length}
                    total={posts.length}
                    onReset={resetFilters}
                  />

                  <div className="overflow-x-auto rounded-xl border border-gray-200/80">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50/70">
                        <tr>
                          <th className={TYPO.th}>ฉบับ</th>
                          <th className={TYPO.th}>หมวด</th>
                          <th className={TYPO.th}>หัวข้อข่าว</th>
                          <th className={TYPO.th}>หน่วยงาน</th>
                          <th className={`${TYPO.th} text-center`}>จัดการ</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredPosts.map((p) => (
                          <tr key={p.id} className="hover:bg-gray-50/60">
                            <td className={TYPO.td}>{p.doc_no || `#${p.id}`}</td>
                            <td className={TYPO.td}>{POST_CAT_LABELS[p.category] || p.category}</td>
                            <td className={TYPO.td}>{p.title_th}</td>
                            <td className={TYPO.td}>{p.department_name || "-"}</td>
                            <td className={TYPO.td}>
                              <div className="flex justify-center gap-1">
                                <IconButton
                                  title="แก้ไขข่าว"
                                  variant="edit"
                                  onClick={() => {
                                    setPostForm({
                                      id: p.id, doc_no: p.doc_no || "", category: p.category,
                                      title_th: p.title_th, content_html: p.content_html || "",
                                      youtube_url: p.youtube_url || "", cover_media_id: p.cover_media_id,
                                      cover_path: p.file_path || "", pdf_media_id: p.pdf_media_id,
                                      pdf_path: p.pdf_file_path || "", is_pinned: Boolean(Number(p.is_pinned)),
                                      status: p.status || "published", department_id: p.department_id || "",
                                    });
                                    setShowForm(true);
                                  }}
                                >
                                  <IconEdit />
                                </IconButton>
                                <IconButton
                                  title="ลบข่าว"
                                  variant="danger"
                                  onClick={() =>
                                    openConfirmDelete({
                                      title: "ยืนยันลบข่าวสารนี้?",
                                      itemName: p.title_th,
                                      description: "ข้อมูลข่าวสารนี้จะถูกลบออกจากระบบและไม่สามารถกู้คืนได้",
                                      onConfirm: async () => {
                                        await apiFetch(`admin_crud.php?resource=posts&id=${p.id}`, { method: "DELETE" });
                                        flash("ลบข่าวเรียบร้อย");
                                        loadTab("posts");
                                      },
                                    })
                                  }
                                >
                                  <IconTrash />
                                </IconButton>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 3. BANNERS CRUD */}
              {activeTab === "banners" && (
                <div className="space-y-5">
                  <SectionHeader
                    title="จัดการแบนเนอร์และแถบกิจกรรม"
                    addLabel="เพิ่มแบนเนอร์"
                    showForm={showForm}
                    onAddClick={() => { setBannerForm(EMPTY_BANNER); setShowForm(true); }}
                    onCancelClick={() => { setBannerForm(EMPTY_BANNER); setShowForm(false); }}
                  />

                  {showForm && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        try {
                          await apiFetch("admin_crud.php?resource=banners", {
                            method: bannerForm.id ? "PUT" : "POST",
                            body: JSON.stringify(bannerForm),
                          });
                          flash("บันทึกแบนเนอร์เรียบร้อย");
                          setBannerForm(EMPTY_BANNER);
                          setShowForm(false);
                          loadTab("banners");
                        } catch (err) { fail(err); }
                      }}
                      className="grid grid-cols-1 gap-4 rounded-xl border border-emerald-200 bg-emerald-50/30 p-5 sm:grid-cols-3"
                    >
                      <FormField label="ตำแหน่งแสดงผล">
                        <SelectInput value={bannerForm.zone} onChange={(e) => setBannerForm({ ...bannerForm, zone: e.target.value })}>
                          <option value="hero_banner">สไลด์ใหญ่หน้าแรก (hero_banner)</option>
                          <option value="ticker_bar">แถบวิ่งกิจกรรม (ticker_bar)</option>
                          <option value="pr_left">โปสเตอร์ประชาสัมพันธ์ซ้าย (pr_left)</option>
                        </SelectInput>
                      </FormField>

                      <FormField label="ป้ายกำกับ">
                        <input className={inputClass} placeholder="เช่น กิจกรรม, ประกาศ" value={bannerForm.badge_label} onChange={(e) => setBannerForm({ ...bannerForm, badge_label: e.target.value })} />
                      </FormField>

                      <FormField label="ลำดับการแสดงผล">
                        <input type="number" className={inputClass} placeholder="เช่น 1, 2, 3" value={bannerForm.sort_order} onChange={(e) => setBannerForm({ ...bannerForm, sort_order: e.target.value })} />
                      </FormField>

                      <FormField className="sm:col-span-2" label="หัวข้อ / ข้อความแบนเนอร์" required>
                        <input className={inputClass} placeholder="กรอกข้อความที่จะแสดงบนแบนเนอร์" required value={bannerForm.title_th} onChange={(e) => setBannerForm({ ...bannerForm, title_th: e.target.value })} />
                      </FormField>

                      <FormField label="ลิงก์ปลายทาง (เมื่อคลิก)">
                        <input className={inputClass} placeholder="เช่น /news หรือ https://..." value={bannerForm.link_url} onChange={(e) => setBannerForm({ ...bannerForm, link_url: e.target.value })} />
                      </FormField>

                      <div className="sm:col-span-3">
                        <MediaUploadField folder="banners" label="รูปภาพแบนเนอร์" mediaId={bannerForm.media_id} previewPath={bannerForm.file_path} onUploaded={(id, m) => setBannerForm({ ...bannerForm, media_id: id, file_path: m.file_path })} />
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1 sm:col-span-3">
                        <label className={`flex items-center gap-2 ${TYPO.body} text-gray-700`}>
                          <input type="checkbox" className="h-4 w-4 accent-[#1EAA44]" checked={bannerForm.is_active} onChange={(e) => setBannerForm({ ...bannerForm, is_active: e.target.checked })} />
                          เปิดแสดงผล
                        </label>
                        <button type="submit" className={`inline-flex items-center gap-1.5 rounded-lg bg-[#1EAA44] px-5 py-2 ${TYPO.body} text-white hover:bg-[#19933B]`}>
                          <IconCheck />
                          <span>บันทึก</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => { setBannerForm(EMPTY_BANNER); setShowForm(false); }}
                          className={`rounded-lg border border-gray-200 bg-white px-4 py-2 ${TYPO.body} text-gray-600 hover:bg-gray-50`}
                        >
                          ยกเลิก
                        </button>
                      </div>
                    </form>
                  )}

                  <FilterBar
                    search={search}
                    onSearchChange={setSearch}
                    placeholder="ค้นหาหัวข้อแบนเนอร์..."
                    selects={[
                      {
                        label: "โซน",
                        value: filterA,
                        onChange: setFilterA,
                        options: [
                          { value: "hero_banner", label: "hero_banner" },
                          { value: "ticker_bar", label: "ticker_bar" },
                          { value: "pr_left", label: "pr_left" },
                        ],
                      },
                      {
                        label: "สถานะ",
                        value: filterB,
                        onChange: setFilterB,
                        options: [
                          { value: "1", label: "เปิดแสดงผล" },
                          { value: "0", label: "ปิดอยู่" },
                        ],
                      },
                    ]}
                    count={filteredBanners.length}
                    total={banners.length}
                    onReset={resetFilters}
                  />

                  <div className="divide-y divide-gray-100 rounded-xl border border-gray-200/80">
                    {filteredBanners.map((b) => (
                      <div key={b.id} className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 ${TYPO.body}`}>
                        <div className="flex items-center gap-3">
                          {b.file_path && <img src={mediaUrl(b.file_path)} alt="" className="h-12 w-20 rounded border object-cover" />}
                          <div>
                            <p className={`${TYPO.body} text-gray-800`}>{b.title_th}</p>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <IconButton
                            title="แก้ไขแบนเนอร์"
                            variant="edit"
                            onClick={() => {
                              setBannerForm({ ...b, badge_label: b.badge_label || "", is_active: Boolean(Number(b.is_active)) });
                              setShowForm(true);
                            }}
                          >
                            <IconEdit />
                          </IconButton>
                          <IconButton
                            title="ลบแบนเนอร์"
                            variant="danger"
                            onClick={() =>
                              openConfirmDelete({
                                title: "ยืนยันลบแบนเนอร์นี้?",
                                itemName: b.title_th,
                                description: "แบนเนอร์นี้จะถูกนำออกจากหน้าเว็บไซต์ทันที",
                                onConfirm: async () => {
                                  await apiFetch(`admin_crud.php?resource=banners&id=${b.id}`, { method: "DELETE" });
                                  flash("ลบแบนเนอร์แล้ว");
                                  loadTab("banners");
                                },
                              })
                            }
                          >
                            <IconTrash />
                          </IconButton>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. SERVICE LINKS */}
              {activeTab === "service_links" && (
                <div className="space-y-5">
                  <SectionHeader
                    title="จัดการบริการประชาชน 6 กล่อง / รวม Link / บริการหน่วยงาน"
                    addLabel="เพิ่มลิงก์บริการ"
                    showForm={showForm}
                    onAddClick={() => { setLinkForm(EMPTY_LINK); setShowForm(true); }}
                    onCancelClick={() => { setLinkForm(EMPTY_LINK); setShowForm(false); }}
                  />

                  {showForm && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        await apiFetch("admin_crud.php?resource=service_links", {
                          method: linkForm.id ? "PUT" : "POST",
                          body: JSON.stringify(linkForm),
                        });
                        flash("บันทึกลิงก์บริการเรียบร้อย");
                        setLinkForm(EMPTY_LINK);
                        setShowForm(false);
                        loadTab("service_links");
                      }}
                      className="grid grid-cols-1 gap-4 rounded-xl border border-emerald-200 bg-emerald-50/30 p-5 sm:grid-cols-2"
                    >
                      <FormField label="โซนที่แสดงผล">
                        <SelectInput value={linkForm.section} onChange={(e) => setLinkForm({ ...linkForm, section: e.target.value })}>
                          <option value="box6">6 กล่องหน้าแรก (box6)</option>
                          <option value="all_link">หน้า รวม Link (all_link)</option>
                          <option value="directory">หน้า บริการ/หน่วยงาน 6 หมวดหมู่ (directory)</option>
                        </SelectInput>
                      </FormField>

                      <FormField label="ชื่อหมวดหมู่">
                        <SelectInput value={linkForm.tab_name} onChange={(e) => setLinkForm({ ...linkForm, tab_name: e.target.value })}>
                          <option value="">-- เลือกหมวดหมู่ --</option>
                          {SERVICE_CATEGORY_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                        </SelectInput>
                      </FormField>

                      <FormField label="ชื่อบริการ / ลิงก์" required>
                        <input className={inputClass} placeholder="กรอกชื่อบริการ" required value={linkForm.title_th} onChange={(e) => setLinkForm({ ...linkForm, title_th: e.target.value })} />
                      </FormField>

                      <FormField label="คำอธิบายย่อย">
                        <input className={inputClass} placeholder="เช่น แจ้งเรื่องร้องเรียนออนไลน์" value={linkForm.subtitle_th} onChange={(e) => setLinkForm({ ...linkForm, subtitle_th: e.target.value })} />
                      </FormField>

                      <FormField label="URL ปลายทาง" required>
                        <input className={inputClass} placeholder="https://... หรือ /path" required value={linkForm.url} onChange={(e) => setLinkForm({ ...linkForm, url: e.target.value })} />
                      </FormField>

                      <FormField label="ลำดับการแสดงผล">
                        <input type="number" className={inputClass} value={linkForm.sort_order} onChange={(e) => setLinkForm({ ...linkForm, sort_order: e.target.value })} />
                      </FormField>

                      <div className="sm:col-span-2">
                        <MediaUploadField folder="links" label="รูปปุ่ม / ไอคอน (ถ้ามี)" mediaId={linkForm.media_id} previewPath={linkForm.file_path} onUploaded={(id, m) => setLinkForm({ ...linkForm, media_id: id, file_path: m.file_path })} />
                      </div>

                      <div className="flex items-center gap-3 sm:col-span-2">
                        <button type="submit" className={`inline-flex items-center gap-1.5 rounded-lg bg-[#1EAA44] px-5 py-2 ${TYPO.body} text-white hover:bg-[#19933B]`}>
                          <IconCheck />
                          <span>บันทึก</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => { setLinkForm(EMPTY_LINK); setShowForm(false); }}
                          className={`rounded-lg border border-gray-200 bg-white px-4 py-2 ${TYPO.body} text-gray-600 hover:bg-gray-50`}
                        >
                          ยกเลิก
                        </button>
                      </div>
                    </form>
                  )}

                  <FilterBar
                    search={search}
                    onSearchChange={setSearch}
                    placeholder="ค้นหาชื่อบริการ, URL..."
                    selects={[
                      {
                        label: "โซน",
                        value: filterA,
                        onChange: setFilterA,
                        options: [
                          { value: "box6", label: "box6" },
                          { value: "all_link", label: "all_link" },
                          { value: "directory", label: "directory" },
                        ],
                      },
                      {
                        label: "หมวดหมู่",
                        value: filterB,
                        onChange: setFilterB,
                        options: SERVICE_CATEGORY_OPTIONS.map((t) => ({ value: t, label: t })),
                      },
                    ]}
                    count={filteredLinks.length}
                    total={links.length}
                    onReset={resetFilters}
                  />

                  <div className="overflow-x-auto rounded-xl border border-gray-200/80">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50/70">
                        <tr>
                          <th className={TYPO.th}>โซน</th>
                          <th className={TYPO.th}>หมวดหมู่</th>
                          <th className={TYPO.th}>ชื่อ</th>
                          <th className={TYPO.th}>URL</th>
                          <th className={`${TYPO.th} text-center`}>จัดการ</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredLinks.map((l) => (
                          <tr key={l.id} className="hover:bg-gray-50/60">
                            <td className={`${TYPO.td} font-mono`}>{l.section}</td>
                            <td className={TYPO.td}>{l.tab_name || "-"}</td>
                            <td className={TYPO.td}>{l.title_th}</td>
                            <td className={`${TYPO.td} text-gray-500`}>{l.url}</td>
                            <td className={TYPO.td}>
                              <div className="flex justify-center gap-1">
                                <IconButton
                                  title="แก้ไขลิงก์"
                                  variant="edit"
                                  onClick={() => {
                                    setLinkForm({ ...l, tab_name: l.tab_name || "", subtitle_th: l.subtitle_th || "", is_active: Boolean(Number(l.is_active)) });
                                    setShowForm(true);
                                  }}
                                >
                                  <IconEdit />
                                </IconButton>
                                <IconButton
                                  title="ลบลิงก์"
                                  variant="danger"
                                  onClick={() =>
                                    openConfirmDelete({
                                      title: "ยืนยันลบลิงก์บริการนี้?",
                                      itemName: l.title_th,
                                      description: "ลิงก์นี้จะถูกลบออกจากหน้าบริการประชาชนและรวมลิงก์",
                                      onConfirm: async () => {
                                        await apiFetch(`admin_crud.php?resource=service_links&id=${l.id}`, { method: "DELETE" });
                                        flash("ลบลิงก์บริการเรียบร้อย");
                                        loadTab("service_links");
                                      },
                                    })
                                  }
                                >
                                  <IconTrash />
                                </IconButton>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 5. DOWNLOAD FORMS */}
              {activeTab === "download_forms" && (
                <div className="space-y-5">
                  <SectionHeader
                    title="จัดการแบบฟอร์มดาวน์โหลดคำร้อง PDF"
                    addLabel="เพิ่มแบบฟอร์ม"
                    showForm={showForm}
                    onAddClick={() => { setFormDoc(EMPTY_FORM_DOC); setShowForm(true); }}
                    onCancelClick={() => { setFormDoc(EMPTY_FORM_DOC); setShowForm(false); }}
                  />

                  {showForm && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        await apiFetch("admin_crud.php?resource=download_forms", {
                          method: formDoc.id ? "PUT" : "POST",
                          body: JSON.stringify(formDoc),
                        });
                        flash("บันทึกแบบฟอร์มคำร้องเรียบร้อย");
                        setFormDoc(EMPTY_FORM_DOC);
                        setShowForm(false);
                        loadTab("download_forms");
                      }}
                      className="grid grid-cols-1 gap-4 rounded-xl border border-emerald-200 bg-emerald-50/30 p-5 sm:grid-cols-2"
                    >
                      <FormField label="หมวดหมู่คำร้อง">
                        <SelectInput value={formDoc.tab_category} onChange={(e) => setFormDoc({ ...formDoc, tab_category: e.target.value })}>
                          {DOWNLOAD_CATS.map((c) => <option key={c} value={c}>{c}</option>)}
                        </SelectInput>
                      </FormField>

                      <FormField label="ชื่อแบบฟอร์มคำร้อง" required>
                        <input className={inputClass} placeholder="กรอกชื่อแบบฟอร์มเอกสาร" required value={formDoc.title} onChange={(e) => setFormDoc({ ...formDoc, title: e.target.value })} />
                      </FormField>

                      <div className="sm:col-span-2">
                        <MediaUploadField accept="application/pdf" folder="docs" label="อัปโหลดไฟล์ PDF คำร้อง *" mediaId={formDoc.media_id} previewPath={formDoc.file_path} onUploaded={(id, m) => setFormDoc({ ...formDoc, media_id: id, file_path: m.file_path })} />
                      </div>

                      <div className="flex items-center gap-3 sm:col-span-2">
                        <button type="submit" className={`inline-flex items-center gap-1.5 rounded-lg bg-[#1EAA44] px-5 py-2 ${TYPO.body} text-white hover:bg-[#19933B]`}>
                          <IconCheck />
                          <span>บันทึก</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => { setFormDoc(EMPTY_FORM_DOC); setShowForm(false); }}
                          className={`rounded-lg border border-gray-200 bg-white px-4 py-2 ${TYPO.body} text-gray-600 hover:bg-gray-50`}
                        >
                          ยกเลิก
                        </button>
                      </div>
                    </form>
                  )}

                  <FilterBar
                    search={search}
                    onSearchChange={setSearch}
                    placeholder="ค้นหาชื่อแบบฟอร์ม..."
                    selects={[
                      {
                        label: "หมวด",
                        value: filterA,
                        onChange: setFilterA,
                        options: DOWNLOAD_CATS.map((c) => ({ value: c, label: c })),
                      },
                    ]}
                    count={filteredForms.length}
                    total={forms.length}
                    onReset={resetFilters}
                  />

                  <div className={`divide-y divide-gray-100 rounded-xl border border-gray-200/80 ${TYPO.body}`}>
                    {filteredForms.map((f) => (
                      <div key={f.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                        <div>
                          <span className="text-gray-800">{f.title}</span>
                          <span className={`ml-2 ${TYPO.meta} text-gray-400`}>({f.downloaded_count} ดาวน์โหลด)</span>
                        </div>
                        <div className="flex gap-1">
                          <IconButton
                            title="แก้ไขแบบฟอร์ม"
                            variant="edit"
                            onClick={() => { setFormDoc(f); setShowForm(true); }}
                          >
                            <IconEdit />
                          </IconButton>
                          <IconButton
                            title="ลบแบบฟอร์ม"
                            variant="danger"
                            onClick={() =>
                              openConfirmDelete({
                                title: "ยืนยันลบแบบฟอร์มคำร้องนี้?",
                                itemName: f.title,
                                description: "รายการดาวน์โหลดแบบฟอร์มนี้จะถูกลบออกจากหน้าเว็บ",
                                onConfirm: async () => {
                                  await apiFetch(`admin_crud.php?resource=download_forms&id=${f.id}`, { method: "DELETE" });
                                  flash("ลบแบบฟอร์มเรียบร้อย");
                                  loadTab("download_forms");
                                },
                              })
                            }
                          >
                            <IconTrash />
                          </IconButton>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 6. PAGE SECTIONS */}
              {activeTab === "page_sections" && (
                <div className="space-y-5">
                  <SectionHeader
                    title="จัดการเนื้อหาองค์กร"
                    addLabel="เพิ่มหัวข้อข้อมูล"
                    showForm={showForm}
                    onAddClick={() => { setSectionForm(EMPTY_SECTION); setShowForm(true); }}
                    onCancelClick={() => { setSectionForm(EMPTY_SECTION); setShowForm(false); }}
                  />

                  {showForm && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        await apiFetch("admin_crud.php?resource=page_sections", {
                          method: sectionForm.id ? "PUT" : "POST",
                          body: JSON.stringify(sectionForm),
                        });
                        flash("บันทึกบล็อกเนื้อหาเรียบร้อย");
                        setSectionForm(EMPTY_SECTION);
                        setShowForm(false);
                        loadTab("page_sections");
                      }}
                      className="grid grid-cols-1 gap-4 rounded-xl border border-emerald-200 bg-emerald-50/30 p-5 sm:grid-cols-3"
                    >
                      <FormField label="หน้าที่จะแสดงเนื้อหา">
                        <SelectInput value={sectionForm.page_slug} onChange={(e) => setSectionForm({ ...sectionForm, page_slug: e.target.value })}>
                          <option value="role">อำนาจหน้าที่ (role)</option>
                          <option value="structure">โครงสร้างหน่วยงาน (structure)</option>
                          <option value="about">เกี่ยวกับเทศบาล (about)</option>
                          <option value="executives">คณะผู้บริหาร (executives)</option>
                          <option value="council">สมาชิกสภาเทศบาล (council)</option>
                          <option value="strategy">แผนยุทธศาสตร์ (strategy)</option>
                        </SelectInput>
                      </FormField>

                      <FormField label="หัวข้อแถบสีเขียว" required>
                        <input className={inputClass} placeholder="กรอกหัวข้อ" required value={sectionForm.section_title} onChange={(e) => setSectionForm({ ...sectionForm, section_title: e.target.value })} />
                      </FormField>

                      <FormField label="ลำดับการแสดงผล">
                        <input type="number" className={inputClass} value={sectionForm.sort_order} onChange={(e) => setSectionForm({ ...sectionForm, sort_order: e.target.value })} />
                      </FormField>

                      <FormField className="sm:col-span-3" label="เนื้อหา (ข้อความหรือ HTML)">
                        <textarea rows={3} className={inputClass} placeholder="กรอกรายละเอียดเนื้อหา" value={sectionForm.content_html} onChange={(e) => setSectionForm({ ...sectionForm, content_html: e.target.value })} />
                      </FormField>

                      <div className="sm:col-span-3">
                        <MediaUploadField folder="org" label="รูปภาพประกอบ" mediaId={sectionForm.media_id} previewPath={sectionForm.file_path} onUploaded={(id, m) => setSectionForm({ ...sectionForm, media_id: id, file_path: m.file_path })} />
                      </div>

                      <div className="flex items-center gap-3 sm:col-span-3">
                        <button type="submit" className={`inline-flex items-center gap-1.5 rounded-lg bg-[#1EAA44] px-5 py-2 ${TYPO.body} text-white hover:bg-[#19933B]`}>
                          <IconCheck />
                          <span>บันทึก</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => { setSectionForm(EMPTY_SECTION); setShowForm(false); }}
                          className={`rounded-lg border border-gray-200 bg-white px-4 py-2 ${TYPO.body} text-gray-600 hover:bg-gray-50`}
                        >
                          ยกเลิก
                        </button>
                      </div>
                    </form>
                  )}

                  <FilterBar
                    search={search}
                    onSearchChange={setSearch}
                    placeholder="ค้นหาหัวข้อ..."
                    selects={[
                      {
                        label: "หน้า",
                        value: filterA,
                        onChange: setFilterA,
                        options: [
                          { value: "role", label: "อำนาจหน้าที่" },
                          { value: "structure", label: "โครงสร้างหน่วยงาน" },
                          { value: "about", label: "เกี่ยวกับเทศบาล" },
                          { value: "executives", label: "คณะผู้บริหาร" },
                          { value: "council", label: "สมาชิกสภาเทศบาล" },
                          { value: "strategy", label: "แผนยุทธศาสตร์" },
                        ],
                      },
                    ]}
                    count={filteredSections.length}
                    total={sections.length}
                    onReset={resetFilters}
                  />

                  <div className={`divide-y divide-gray-100 rounded-xl border border-gray-200/80 ${TYPO.body}`}>
                    {filteredSections.map((s) => (
                      <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                        <div>
                          <span className="text-gray-800">{s.section_title}</span>
                        </div>
                        <div className="flex gap-1">
                          <IconButton
                            title="แก้ไขหัวข้อ"
                            variant="edit"
                            onClick={() => { setSectionForm(s); setShowForm(true); }}
                          >
                            <IconEdit />
                          </IconButton>
                          <IconButton
                            title="ลบหัวข้อ"
                            variant="danger"
                            onClick={() =>
                              openConfirmDelete({
                                title: "ยืนยันลบหัวข้อเนื้อหานี้?",
                                itemName: s.section_title,
                                description: "เนื้อหาส่วนนี้จะถูกลบออกจากหน้าเว็บไซต์องค์กร",
                                onConfirm: async () => {
                                  await apiFetch(`admin_crud.php?resource=page_sections&id=${s.id}`, { method: "DELETE" });
                                  flash("ลบหัวข้อเรียบร้อย");
                                  loadTab("page_sections");
                                },
                              })
                            }
                          >
                            <IconTrash />
                          </IconButton>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 7. BUDGETS */}
              {activeTab === "budgets" && (
                <div className="space-y-5">
                  <SectionHeader
                    title="จัดการงบประมาณประจำปี"
                    subtitle="รองรับการกรอกแบบฟอร์มแพทเทิร์นมาตรฐาน และส่งออกไฟล์ Excel"
                    addLabel="เพิ่มปีงบประมาณ"
                    showForm={showForm}
                    onAddClick={() => { setBudgetForm(EMPTY_BUDGET); setShowForm(true); }}
                    onCancelClick={() => { setBudgetForm(EMPTY_BUDGET); setShowForm(false); }}
                  />

                  {showForm && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        await apiFetch("admin_crud.php?resource=budget_years", {
                          method: budgetForm.id ? "PUT" : "POST",
                          body: JSON.stringify(budgetForm),
                        });
                        flash("บันทึกข้อมูลงบประมาณเรียบร้อย");
                        setBudgetForm(EMPTY_BUDGET);
                        setShowForm(false);
                        loadTab("budgets");
                      }}
                      className="grid grid-cols-1 gap-4 rounded-xl border border-emerald-200 bg-emerald-50/30 p-5 sm:grid-cols-4"
                    >
                      <FormField label="ปีงบประมาณ (พ.ศ.)" required>
                        <input type="number" className={inputClass} required value={budgetForm.fiscal_year} onChange={(e) => setBudgetForm({ ...budgetForm, fiscal_year: e.target.value })} />
                      </FormField>

                      <FormField className="sm:col-span-2" label="ช่วงระยะเวลา">
                        <input className={inputClass} value={budgetForm.period_label} onChange={(e) => setBudgetForm({ ...budgetForm, period_label: e.target.value })} />
                      </FormField>

                      <FormField label="สถานะ">
                        <input className={inputClass} value={budgetForm.status_label} onChange={(e) => setBudgetForm({ ...budgetForm, status_label: e.target.value })} />
                      </FormField>

                      <FormField label="ประมาณการรายรับรวม">
                        <input type="number" step="0.01" className={inputClass} value={budgetForm.total_est_income} onChange={(e) => setBudgetForm({ ...budgetForm, total_est_income: e.target.value })} />
                      </FormField>

                      <FormField label="รายรับจริงรวม">
                        <input type="number" step="0.01" className={inputClass} value={budgetForm.total_act_income} onChange={(e) => setBudgetForm({ ...budgetForm, total_act_income: e.target.value })} />
                      </FormField>

                      <FormField label="ประมาณการรายจ่ายรวม">
                        <input type="number" step="0.01" className={inputClass} value={budgetForm.total_est_expense} onChange={(e) => setBudgetForm({ ...budgetForm, total_est_expense: e.target.value })} />
                      </FormField>

                      <FormField label="รายจ่ายจริงรวม">
                        <input type="number" step="0.01" className={inputClass} value={budgetForm.total_act_expense} onChange={(e) => setBudgetForm({ ...budgetForm, total_act_expense: e.target.value })} />
                      </FormField>

                      <div className="flex flex-wrap items-center gap-3 pt-1 sm:col-span-4">
                        <label className={`flex items-center gap-2 ${TYPO.body} text-gray-700`}>
                          <input type="checkbox" className="h-4 w-4 accent-[#1EAA44]" checked={!!budgetForm.is_latest} onChange={(e) => setBudgetForm({ ...budgetForm, is_latest: e.target.checked })} />
                          ตั้งเป็นปีล่าสุด
                        </label>
                        <button type="submit" className={`inline-flex items-center gap-1.5 rounded-lg bg-[#1EAA44] px-5 py-2 ${TYPO.body} text-white hover:bg-[#19933B]`}>
                          <IconCheck />
                          <span>บันทึก</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => { setBudgetForm(EMPTY_BUDGET); setShowForm(false); }}
                          className={`rounded-lg border border-gray-200 bg-white px-4 py-2 ${TYPO.body} text-gray-600 hover:bg-gray-50`}
                        >
                          ยกเลิก
                        </button>
                      </div>
                    </form>
                  )}

                  <FilterBar
                    search={search}
                    onSearchChange={setSearch}
                    placeholder="ค้นหาปีงบประมาณ, ผู้อัปโหลด..."
                    selects={[
                      {
                        label: "สถานะ",
                        value: filterA,
                        onChange: setFilterA,
                        options: [...new Set(budgets.map((b) => b.status_label).filter(Boolean))].map((s) => ({
                          value: s,
                          label: s,
                        })),
                      },
                    ]}
                    count={filteredBudgets.length}
                    total={budgets.length}
                    onReset={resetFilters}
                  />

                  <div className={`divide-y divide-gray-100 rounded-xl border border-gray-200/80 ${TYPO.body}`}>
                    {filteredBudgets.map((b) => (
                      <div key={b.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                        <div className="text-gray-700">
                          พ.ศ. {b.fiscal_year} ({b.status_label}) — อัปโหลดโดย: {b.uploaded_by_name || "-"}
                        </div>
                        <div className="flex gap-1">
                          <IconButton title={`จัดการหมวดกราฟ (${b.fiscal_year})`} variant="success" onClick={() => setSelectedBudgetId(b.id)}>
                            <IconChart />
                          </IconButton>
                          <IconButton
                            title="แก้ไขปีงบประมาณ"
                            variant="edit"
                            onClick={() => {
                              setBudgetForm({ ...b, is_latest: Boolean(Number(b.is_latest)) });
                              setShowForm(true);
                            }}
                          >
                            <IconEdit />
                          </IconButton>
                        </div>
                      </div>
                    ))}
                  </div>

                  {selectedBudgetId && (
                    <div className="space-y-5 rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className={TYPO.h3}>แบบฟอร์มกรอกหมวดงบประมาณ (ปี ID #{selectedBudgetId})</h3>
                          <p className={`${TYPO.meta} text-gray-500`}>
                            กรอกตัวเลขตามแพทเทิร์นมาตรฐานด้านล่าง แล้วกดบันทึกครั้งเดียว (แถวที่ไม่ได้กรอกยอดจะถูกข้ามอัตโนมัติ)
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <IconButton
                            title="รีเซ็ตแพทเทิร์น"
                            variant="default"
                            onClick={() => setBudgetPatternRows(buildPatternRows())}
                          >
                            <IconReset />
                          </IconButton>
                          <IconButton
                            title="ดาวน์โหลด Excel"
                            variant="success"
                            onClick={() =>
                              downloadExcelCsv(
                                `budget_items_${selectedBudgetId}.csv`,
                                ["ประเภท", "ชื่อหมวด", "ประมาณการ", "ยอดจริง"],
                                budgetItems.map((it) => [
                                  it.flow_type === "income" ? "รายรับ" : "รายจ่าย",
                                  it.category_name,
                                  it.estimated_amount,
                                  it.actual_amount,
                                ])
                              )
                            }
                          >
                            <IconDownload />
                          </IconButton>
                        </div>
                      </div>

                      {/* Pattern Table Form */}
                      <div className="overflow-x-auto rounded-xl border border-gray-200/80 bg-white">
                        <table className="w-full text-left">
                          <thead className="border-b border-gray-100 bg-gray-50/70">
                            <tr>
                              <th className={TYPO.th}>ประเภท</th>
                              <th className={TYPO.th}>หมวดรายการ</th>
                              <th className={TYPO.th}>ประมาณการ (บาท)</th>
                              <th className={TYPO.th}>ยอดจริง (บาท)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {budgetPatternRows.map((row, idx) => (
                              <tr key={`${row.flow_type}-${idx}`}>
                                <td className={`${TYPO.td} whitespace-nowrap`}>
                                  <span
                                    className={`rounded-md px-2 py-0.5 text-xs ${
                                      row.flow_type === "income"
                                        ? "bg-emerald-50 text-[#246F3D]"
                                        : "bg-amber-50 text-amber-700"
                                    }`}
                                  >
                                    {row.flow_type === "income" ? "รายรับ" : "รายจ่าย"}
                                  </span>
                                </td>
                                <td className={TYPO.td}>
                                  <input
                                    className={inputClass}
                                    value={row.category_name}
                                    onChange={(e) => updatePatternRow(idx, "category_name", e.target.value)}
                                  />
                                </td>
                                <td className={TYPO.td}>
                                  <input
                                    type="number"
                                    step="0.01"
                                    placeholder="0.00"
                                    className={inputClass}
                                    value={row.estimated_amount}
                                    onChange={(e) => updatePatternRow(idx, "estimated_amount", e.target.value)}
                                  />
                                </td>
                                <td className={TYPO.td}>
                                  <input
                                    type="number"
                                    step="0.01"
                                    placeholder="0.00"
                                    className={inputClass}
                                    value={row.actual_amount}
                                    onChange={(e) => updatePatternRow(idx, "actual_amount", e.target.value)}
                                  />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                          <tfoot className="border-t border-gray-200 bg-gray-50/70 text-xs text-gray-700">
                            <tr>
                              <td className="px-4 py-2.5" colSpan={2}>รวมรายรับ (จากแบบฟอร์มด้านบน)</td>
                              <td className="px-4 py-2.5 font-mono">{patternTotals.estIncome.toLocaleString()}</td>
                              <td className="px-4 py-2.5 font-mono">{patternTotals.actIncome.toLocaleString()}</td>
                            </tr>
                            <tr>
                              <td className="px-4 py-2.5" colSpan={2}>รวมรายจ่าย (จากแบบฟอร์มด้านบน)</td>
                              <td className="px-4 py-2.5 font-mono">{patternTotals.estExpense.toLocaleString()}</td>
                              <td className="px-4 py-2.5 font-mono">{patternTotals.actExpense.toLocaleString()}</td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setBudgetPatternRows((prev) => [
                              ...prev,
                              { flow_type: "outcome", category_name: "", estimated_amount: "", actual_amount: "" },
                            ])
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-700 hover:bg-gray-50"
                        >
                          <IconPlus size={14} />
                          <span>เพิ่มแถวรายการ</span>
                        </button>

                        <button
                          type="button"
                          disabled={savingPattern}
                          onClick={handleSaveBudgetPattern}
                          className={`inline-flex items-center gap-1.5 rounded-lg bg-[#1EAA44] px-5 py-2 ${TYPO.body} text-white hover:bg-[#19933B] disabled:opacity-60`}
                        >
                          <IconCheck />
                          <span>{savingPattern ? "กำลังบันทึก..." : "บันทึก"}</span>
                        </button>
                      </div>

                      {/* Saved Items Table */}
                      <div className="space-y-2 pt-2">
                        <p className="text-xs text-gray-600">รายการที่บันทึกไว้แล้ว ({budgetItems.length} รายการ)</p>
                        <div className="overflow-x-auto rounded-xl border border-gray-200/80 bg-white">
                          <table className="w-full text-left">
                            <thead className="border-b border-gray-100 bg-gray-50/70">
                              <tr>
                                <th className={TYPO.th}>ประเภท</th>
                                <th className={TYPO.th}>หมวดรายการ</th>
                                <th className={`${TYPO.th} text-right`}>ประมาณการ (บาท)</th>
                                <th className={`${TYPO.th} text-right`}>ยอดจริง (บาท)</th>
                                <th className={`${TYPO.th} text-center`}>จัดการ</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {budgetItems.map((it) => (
                                <tr key={it.id} className="hover:bg-gray-50/60">
                                  <td className={`${TYPO.td} whitespace-nowrap`}>
                                    <span
                                      className={`rounded-md px-2 py-0.5 text-xs ${
                                        it.flow_type === "income"
                                          ? "bg-emerald-50 text-[#246F3D]"
                                          : "bg-amber-50 text-amber-700"
                                      }`}
                                    >
                                      {it.flow_type === "income" ? "รายรับ" : "รายจ่าย"}
                                    </span>
                                  </td>
                                  <td className={TYPO.td}>{it.category_name}</td>
                                  <td className={`${TYPO.td} text-right font-mono`}>
                                    {Number(it.estimated_amount).toLocaleString()}
                                  </td>
                                  <td className={`${TYPO.td} text-right font-mono`}>
                                    {Number(it.actual_amount).toLocaleString()}
                                  </td>
                                  <td className={TYPO.td}>
                                    <div className="flex justify-center">
                                      <IconButton
                                        title="ลบหมวด"
                                        variant="danger"
                                        onClick={() =>
                                          openConfirmDelete({
                                            title: "ยืนยันลบหมวดงบประมาณนี้?",
                                            itemName: it.category_name,
                                            description: "ยอดประมาณการและยอดจริงในหมวดนี้จะถูกลบออกจากปีงบประมาณ",
                                            onConfirm: async () => {
                                              await apiFetch(`admin_crud.php?resource=budget_items&id=${it.id}`, { method: "DELETE" });
                                              setBudgetItems(await apiFetch(`admin_crud.php?resource=budget_items&budget_year_id=${selectedBudgetId}`));
                                              flash("ลบหมวดงบประมาณเรียบร้อย");
                                            },
                                          })
                                        }
                                      >
                                        <IconTrash />
                                      </IconButton>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 8. TOURISM */}
              {activeTab === "tourism" && (
                <div className="space-y-5">
                  <SectionHeader
                    title="จัดการเส้นทางท่องเที่ยว 5 ย่าน & จุดแวะ"
                    addLabel="เพิ่มจุดแวะ"
                    showForm={showForm}
                    onAddClick={() => setShowForm(true)}
                    onCancelClick={() => setShowForm(false)}
                  />

                  {showForm && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        await apiFetch("admin_crud.php?resource=tourism_stops", {
                          method: "POST",
                          body: JSON.stringify(stopForm),
                        });
                        flash("เพิ่มสถานที่บนเส้นทางเรียบร้อย");
                        setStopForm({ ...stopForm, stop_name: "", description: "" });
                        setShowForm(false);
                        loadTab("tourism");
                      }}
                      className="grid grid-cols-1 items-end gap-4 rounded-xl border border-emerald-200 bg-emerald-50/30 p-5 sm:grid-cols-4"
                    >
                      <FormField label="เลือกเส้นทางท่องเที่ยว">
                        <SelectInput value={stopForm.route_id} onChange={(e) => setStopForm({ ...stopForm, route_id: e.target.value })}>
                          {routes.map((r) => <option key={r.id} value={r.id}>เส้นทาง {r.route_no}: {r.title_th}</option>)}
                        </SelectInput>
                      </FormField>

                      <FormField label="ชื่อจุดแวะ" required>
                        <input className={inputClass} placeholder="กรอกชื่อสถานที่" required value={stopForm.stop_name} onChange={(e) => setStopForm({ ...stopForm, stop_name: e.target.value })} />
                      </FormField>

                      <FormField label="คำอธิบายสั้นๆ">
                        <input className={inputClass} placeholder="รายละเอียดจุดแวะ" value={stopForm.description} onChange={(e) => setStopForm({ ...stopForm, description: e.target.value })} />
                      </FormField>

                      <button type="submit" className={`inline-flex h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#1EAA44] px-3 ${TYPO.body} text-white hover:bg-[#19933B]`}>
                        <IconCheck />
                        <span>บันทึก</span>
                      </button>
                    </form>
                  )}

                  <FilterBar
                    search={search}
                    onSearchChange={setSearch}
                    placeholder="ค้นหาเส้นทางหรือจุดแวะ..."
                    selects={[
                      {
                        label: "เส้นทาง",
                        value: filterA,
                        onChange: setFilterA,
                        options: routes.map((r) => ({
                          value: String(r.id),
                          label: `เส้นทาง ${r.route_no}: ${r.title_th}`,
                        })),
                      },
                    ]}
                    count={filteredRoutes.length}
                    total={routes.length}
                    onReset={resetFilters}
                  />

                  <div className="space-y-4">
                    {filteredRoutes.map((r) => (
                      <div key={r.id} className={`rounded-xl border border-gray-200/80 p-4 ${TYPO.body}`}>
                        <h3 className={`${TYPO.h3} text-[#246F3D]`}>เส้นทางที่ {r.route_no}: {r.title_th}</h3>
                        <p className={`mt-0.5 ${TYPO.meta} text-gray-500`}>{r.summary}</p>
                        <div className="mt-3 divide-y divide-gray-100 rounded-lg border border-gray-100 bg-gray-50/70">
                          {(r.stops || []).map((st) => (
                            <div key={st.id} className="flex items-center justify-between px-3.5 py-2 text-gray-700">
                              <span>{st.sort_order}. {st.stop_name} — {st.description}</span>
                              <IconButton
                                title="ลบจุดแวะ"
                                variant="danger"
                                onClick={() =>
                                  openConfirmDelete({
                                    title: "ยืนยันลบจุดแวะนี้?",
                                    itemName: st.stop_name,
                                    description: "สถานที่นี้จะถูกลบออกจากเส้นทางท่องเที่ยว",
                                    onConfirm: async () => {
                                      await apiFetch(`admin_crud.php?resource=tourism_stops&id=${st.id}`, { method: "DELETE" });
                                      flash("ลบจุดแวะเรียบร้อย");
                                      loadTab("tourism");
                                    },
                                  })
                                }
                              >
                                <IconTrash />
                              </IconButton>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 9. DEPARTMENTS */}
              {activeTab === "departments" && (
                <div className="space-y-5">
                  <SectionHeader
                    title="จัดการและอัปเดตข้อมูลส่วนงาน / ผู้บริหาร / สภาเทศบาล"
                    subtitle="เลือกสำนัก/กอง และตำแหน่งจากรายการเพื่อให้ข้อมูลเชื่อมโยงกับหน้าผู้บริหารและสมาชิกสภาได้ถูกต้อง"
                    addLabel={user.role === "super_admin" ? "เพิ่มส่วนงาน" : ""}
                    showForm={showForm}
                    onAddClick={() => { setDeptForm(EMPTY_DEPT); setShowForm(true); }}
                    onCancelClick={() => { setDeptForm(EMPTY_DEPT); setShowForm(false); }}
                  />

                  {showForm && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        try {
                          await apiFetch("admin_crud.php?resource=departments", {
                            method: deptForm.id ? "PUT" : "POST",
                            body: JSON.stringify(deptForm),
                          });
                          flash("บันทึกข้อมูลส่วนงานเรียบร้อย");
                          setDeptForm(EMPTY_DEPT);
                          setShowForm(false);
                          loadTab("departments");
                        } catch (err) { fail(err); }
                      }}
                      className="grid grid-cols-1 gap-4 rounded-xl border border-emerald-200 bg-emerald-50/30 p-5 sm:grid-cols-2"
                    >
                      <FormField label="เลือกสำนัก / กอง / หน่วยงาน" required>
                        <SelectInput
                          value={deptForm.dept_code}
                          onChange={(e) => {
                            const code = e.target.value;
                            const preset = DEPT_PRESETS.find((p) => p.code === code);
                            setDeptForm({
                              ...deptForm,
                              dept_code: code,
                              dept_name: preset ? preset.name : deptForm.dept_name,
                            });
                          }}
                        >
                          <option value="">-- เลือกสำนัก / กอง --</option>
                          {DEPT_PRESETS.map((p) => (
                            <option key={p.code} value={p.code}>{p.code} — {p.name}</option>
                          ))}
                        </SelectInput>
                      </FormField>

                      <FormField label="ชื่อส่วนงาน (แก้ไขเพิ่มเติมได้)" required>
                        <input className={inputClass} required value={deptForm.dept_name} onChange={(e) => setDeptForm({ ...deptForm, dept_name: e.target.value })} />
                      </FormField>

                      <FormField label="ตำแหน่ง">
                        <SelectInput value={deptForm.position_title || ""} onChange={(e) => setDeptForm({ ...deptForm, position_title: e.target.value })}>
                          <option value="">-- เลือกตำแหน่ง --</option>
                          {POSITION_OPTIONS.map((pos) => <option key={pos} value={pos}>{pos}</option>)}
                        </SelectInput>
                      </FormField>

                      <FormField label="ชื่อ-นามสกุล ผู้บริหาร / หัวหน้าส่วนงาน">
                        <input className={inputClass} placeholder="เช่น นายสมชาย ใจดี" value={deptForm.head_name} onChange={(e) => setDeptForm({ ...deptForm, head_name: e.target.value })} />
                      </FormField>

                      <FormField label="เบอร์โทรศัพท์">
                        <input className={inputClass} value={deptForm.phone} onChange={(e) => setDeptForm({ ...deptForm, phone: e.target.value })} />
                      </FormField>

                      <FormField label="อีเมล">
                        <input className={inputClass} value={deptForm.email} onChange={(e) => setDeptForm({ ...deptForm, email: e.target.value })} />
                      </FormField>

                      <FormField className="sm:col-span-2" label="สถานที่ตั้งสำนักงาน">
                        <input className={inputClass} value={deptForm.office_location} onChange={(e) => setDeptForm({ ...deptForm, office_location: e.target.value })} />
                      </FormField>

                      <FormField className="sm:col-span-2" label="รายละเอียดหน้าที่งาน">
                        <textarea rows={2} className={inputClass} value={deptForm.description} onChange={(e) => setDeptForm({ ...deptForm, description: e.target.value })} />
                      </FormField>

                      <div className="sm:col-span-2">
                        <MediaUploadField accept="image/*" folder="org" label="รูปภาพผู้บริหาร / หัวหน้าส่วนงาน" mediaId={deptForm.media_id} previewPath={deptForm.file_path} onUploaded={(id, m) => setDeptForm({ ...deptForm, media_id: id, file_path: m.file_path })} />
                      </div>

                      <div className="flex items-center gap-3 sm:col-span-2">
                        <button type="submit" className={`inline-flex items-center gap-1.5 rounded-lg bg-[#1EAA44] px-5 py-2 ${TYPO.body} text-white hover:bg-[#19933B]`}>
                          <IconCheck />
                          <span>บันทึก</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => { setDeptForm(EMPTY_DEPT); setShowForm(false); }}
                          className={`rounded-lg border border-gray-200 bg-white px-4 py-2 ${TYPO.body} text-gray-600 hover:bg-gray-50`}
                        >
                          ยกเลิก
                        </button>
                      </div>
                    </form>
                  )}

                  <FilterBar
                    search={search}
                    onSearchChange={setSearch}
                    placeholder="ค้นหาชื่อหน่วยงาน, หัวหน้าส่วนงาน..."
                    count={filteredDepartments.length}
                    total={departments.length}
                    onReset={resetFilters}
                  />

                  <div className={`divide-y divide-gray-100 rounded-xl border border-gray-200/80 ${TYPO.body}`}>
                    {filteredDepartments.map((d) => {
                      const canEdit =
                        user.role === "super_admin" || Number(user.department_id) === Number(d.id);
                      return (
                        <div key={d.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                          <div className="flex items-center gap-3">
                            {d.file_path && (
                              <img
                                src={mediaUrl(d.file_path)}
                                alt={d.head_name || d.dept_name}
                                className="h-12 w-12 rounded-lg border border-gray-200 object-cover"
                              />
                            )}
                            <div>
                              <p className="text-gray-800">
                                {d.dept_name}
                                {d.head_name ? <span className="ml-2 text-gray-500">({d.head_name})</span> : null}
                              </p>
                              <p className={`mt-0.5 ${TYPO.meta} text-gray-500`}>
                                อัปเดตล่าสุด: {formatThaiDate(d.updated_at, true)}
                                {d.updated_by_name ? ` โดย ${d.updated_by_name}` : ""}
                              </p>
                            </div>
                          </div>
                          {canEdit && (
                            <IconButton
                              title="อัปเดตข้อมูลส่วนงาน"
                              variant="edit"
                              onClick={() => {
                                setDeptForm({
                                  ...d,
                                  position_title: d.position_title || "",
                                  media_id: d.media_id || null,
                                  file_path: d.file_path || "",
                                });
                                setShowForm(true);
                              }}
                            >
                              <IconEdit />
                            </IconButton>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 10. WEBBOARD */}
              {activeTab === "webboard" && (
                <div className="space-y-4">
                  <h2 className={TYPO.h2}>จัดการกระทู้เว็บบอร์ดและตอบกลับ</h2>

                  <FilterBar
                    search={search}
                    onSearchChange={setSearch}
                    placeholder="ค้นหาหัวข้อกระทู้, ผู้ตั้งกระทู้..."
                    selects={[
                      {
                        label: "สถานะ",
                        value: filterA,
                        onChange: setFilterA,
                        options: [
                          { value: "รับเรื่องแล้ว", label: "รับเรื่องแล้ว" },
                          { value: "ตอบกลับแล้ว", label: "ตอบกลับแล้ว" },
                          { value: "ทั่วไป", label: "ทั่วไป" },
                        ],
                      },
                    ]}
                    count={filteredTopics.length}
                    total={topics.length}
                    onReset={resetFilters}
                  />

                  <div className={`divide-y divide-gray-100 rounded-xl border border-gray-200/80 ${TYPO.body}`}>
                    {filteredTopics.map((t) => (
                      <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                        <div>
                          <p className="text-gray-800">{t.title}</p>
                          <p className={`mt-0.5 ${TYPO.meta} text-gray-500`}>โดย {t.author_name} • {t.replies_count} ความคิดเห็น • {t.view_count} เข้าชม</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <SelectInput
                            className="w-36"
                            value={t.status || "รับเรื่องแล้ว"}
                            onChange={async (e) => {
                              await apiFetch("admin_crud.php?resource=webboard_topics", {
                                method: "PUT",
                                body: JSON.stringify({ id: t.id, status: e.target.value }),
                              });
                              flash("อัปเดตสถานะกระทู้เรียบร้อย");
                              loadTab("webboard");
                            }}
                          >
                            <option value="รับเรื่องแล้ว">รับเรื่องแล้ว</option>
                            <option value="ตอบกลับแล้ว">ตอบกลับแล้ว</option>
                            <option value="ทั่วไป">ทั่วไป</option>
                          </SelectInput>
                          <IconButton title="เปิดหน้าตอบกระทู้" variant="success" onClick={() => navigate(`/webboard/${t.id}`)}>
                            <IconExternal />
                          </IconButton>
                          <IconButton
                            title="ลบกระทู้"
                            variant="danger"
                            onClick={() =>
                              openConfirmDelete({
                                title: "ยืนยันลบกระทู้นี้?",
                                itemName: t.title,
                                description: "กระทู้และความคิดเห็นทั้งหมดในกระทู้นี้จะถูกลบออก",
                                onConfirm: async () => {
                                  await apiFetch(`admin_crud.php?resource=webboard_topics&id=${t.id}`, { method: "DELETE" });
                                  flash("ลบกระทู้เรียบร้อย");
                                  loadTab("webboard");
                                },
                              })
                            }
                          >
                            <IconTrash />
                          </IconButton>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 11. MEDIA (Table Row Format + ConfirmModal Delete) */}
              {activeTab === "media" && (
                <div className="space-y-5">
                  <SectionHeader
                    title="คลังสื่อรูปภาพและไฟล์ PDF กลาง"
                    addLabel="อัปโหลดไฟล์ใหม่"
                    showForm={showForm}
                    onAddClick={() => setShowForm(true)}
                    onCancelClick={() => setShowForm(false)}
                  />

                  {showForm && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/30 p-5">
                      <MediaUploadField
                        accept="image/*,application/pdf"
                        folder="news"
                        label="อัปโหลดไฟล์ใหม่เข้าคลังสื่อกลาง"
                        mediaId={null}
                        previewPath=""
                        onUploaded={() => {
                          flash("อัปโหลดไฟล์พร้อมตั้งชื่อ UUID เรียบร้อย");
                          setShowForm(false);
                          loadTab("media");
                        }}
                      />
                    </div>
                  )}

                  <FilterBar
                    search={search}
                    onSearchChange={setSearch}
                    placeholder="ค้นหาชื่อไฟล์เดิม, UUID, ผู้อัปโหลด..."
                    selects={[
                      {
                        label: "ชนิดไฟล์",
                        value: filterA,
                        onChange: setFilterA,
                        options: [
                          { value: "image", label: "รูปภาพ" },
                          { value: "pdf", label: "PDF" },
                        ],
                      },
                    ]}
                    count={filteredMedia.length}
                    total={mediaFiles.length}
                    onReset={resetFilters}
                  />

                  <div className="overflow-x-auto rounded-xl border border-gray-200/80">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50/70">
                        <tr>
                          <th className={TYPO.th}>ID</th>
                          <th className={TYPO.th}>ตัวอย่าง</th>
                          <th className={TYPO.th}>ชื่อเดิม</th>
                          <th className={TYPO.th}>safe_filename (UUID)</th>
                          <th className={TYPO.th}>ขนาด</th>
                          <th className={TYPO.th}>ผู้อัปโหลด</th>
                          <th className={`${TYPO.th} text-center`}>จัดการ</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredMedia.map((m) => (
                          <tr key={m.id} className="hover:bg-gray-50/60">
                            <td className={TYPO.td}>#{m.id}</td>
                            <td className={TYPO.td}>
                              {m.file_path?.toLowerCase().endsWith(".pdf") ? (
                                <a href={mediaUrl(m.file_path)} target="_blank" rel="noopener noreferrer" className="text-red-600 underline">PDF</a>
                              ) : (
                                <img src={mediaUrl(m.file_path)} alt="" className="h-9 w-14 rounded object-cover" />
                              )}
                            </td>
                            <td className={TYPO.td}>{m.original_name}</td>
                            <td className={`${TYPO.td} font-mono`}>{m.safe_filename}</td>
                            <td className={TYPO.td}>{m.file_size_kb} KB</td>
                            <td className={TYPO.td}>{m.uploaded_by_name || "-"}</td>
                            <td className={TYPO.td}>
                              <div className="flex justify-center">
                                <IconButton
                                  title="ลบไฟล์"
                                  variant="danger"
                                  onClick={() =>
                                    openConfirmDelete({
                                      title: "ยืนยันลบไฟล์ออกจากคลังสื่อ?",
                                      itemName: m.original_name,
                                      description:
                                        "หากไฟล์นี้ถูกใช้งานอยู่ในข่าว แบนเนอร์ หรือแบบฟอร์ม PDF อาจทำให้รูปภาพหรือลิงก์ดาวน์โหลดแสดงผลไม่ได้",
                                      onConfirm: async () => {
                                        await apiFetch(`admin_crud.php?resource=media_files&id=${m.id}`, {
                                          method: "DELETE",
                                        });
                                        flash("ลบไฟล์เรียบร้อย");
                                        loadTab("media");
                                      },
                                    })
                                  }
                                >
                                  <IconTrash />
                                </IconButton>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 12. SITE SETTINGS */}
              {activeTab === "site_settings" && (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await apiFetch("admin_crud.php?resource=site_settings", {
                      method: "PUT",
                      body: JSON.stringify({ settings: settingsMap }),
                    });
                    flash("บันทึกการตั้งค่ากลางเว็บไซต์เรียบร้อย");
                  }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className={TYPO.h2}>ตั้งค่าข้อมูลกลางทั้งเว็บไซต์</h2>
                    <button type="submit" className={`inline-flex items-center gap-1.5 rounded-lg bg-[#1EAA44] px-5 py-2 ${TYPO.body} text-white hover:bg-[#19933B]`}>
                      <IconCheck />
                      <span>บันทึก</span>
                    </button>
                  </div>
                  <FilterBar
                    search={search}
                    onSearchChange={setSearch}
                    placeholder="ค้นหาคีย์ตั้งค่าหรือข้อความ..."
                    count={filteredSettings.length}
                    total={Object.keys(settingsMap).length}
                    onReset={resetFilters}
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {filteredSettings.map(([key, val]) => (
                      <FormField key={key} label={key}>
                        <input
                          className={inputClass}
                          value={val || ""}
                          onChange={(e) => setSettingsMap({ ...settingsMap, [key]: e.target.value })}
                        />
                      </FormField>
                    ))}
                  </div>
                </form>
              )}

              {/* 13. USERS */}
              {activeTab === "users" && (
                <div className="space-y-5">
                  <SectionHeader
                    title="จัดการบัญชีเจ้าหน้าที่ (บังคับใช้ชื่อ-นามสกุลจริง)"
                    addLabel="เพิ่มผู้ใช้"
                    showForm={showForm}
                    onAddClick={() => { setUserForm(EMPTY_USER); setShowForm(true); }}
                    onCancelClick={() => { setUserForm(EMPTY_USER); setShowForm(false); }}
                  />

                  {showForm && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        await apiFetch("admin_crud.php?resource=users", {
                          method: userForm.id ? "PUT" : "POST",
                          body: JSON.stringify(userForm),
                        });
                        flash("บันทึกข้อมูลผู้ใช้เรียบร้อย");
                        setUserForm(EMPTY_USER);
                        setShowForm(false);
                        loadTab("users");
                      }}
                      className="grid grid-cols-1 items-end gap-4 rounded-xl border border-emerald-200 bg-emerald-50/30 p-5 sm:grid-cols-3"
                    >
                      <FormField label="Username (สำหรับเข้าสู่ระบบ)" required>
                        <input className={inputClass} placeholder="กรอกชื่อผู้ใช้" required disabled={!!userForm.id} value={userForm.username} onChange={(e) => setUserForm({ ...userForm, username: e.target.value })} />
                      </FormField>

                      <FormField label={userForm.id ? "รหัสผ่านใหม่ (เว้นว่างถ้าไม่เปลี่ยน)" : "รหัสผ่าน"} required={!userForm.id}>
                        <input type="password" className={inputClass} placeholder="กรอกรหัสผ่าน" required={!userForm.id} value={userForm.password} onChange={(e) => setUserForm({ ...userForm, password: e.target.value })} />
                      </FormField>

                      <FormField label="ชื่อ-นามสกุลจริง (ใช้บันทึกประวัติระบบ)" required>
                        <input className={inputClass} placeholder="เช่น นายสมชาย ใจดี" required value={userForm.full_name} onChange={(e) => setUserForm({ ...userForm, full_name: e.target.value })} />
                      </FormField>

                      <FormField label="สังกัดส่วนงาน">
                        <SelectInput value={userForm.department_id} onChange={(e) => setUserForm({ ...userForm, department_id: e.target.value })}>
                          <option value="">-- เลือกส่วนงาน --</option>
                          {departments.map((d) => <option key={d.id} value={d.id}>{d.dept_name}</option>)}
                        </SelectInput>
                      </FormField>

                      <FormField label="สิทธิ์การใช้งาน (Role)">
                        <SelectInput value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}>
                          <option value="super_admin">ผู้ดูแลระบบสูงสุด (super_admin)</option>
                          <option value="pr_admin">ประชาสัมพันธ์ (pr_admin)</option>
                          <option value="editor">เจ้าหน้าที่ส่วนงาน (editor)</option>
                        </SelectInput>
                      </FormField>

                      <div className="flex items-center gap-2">
                        <button type="submit" className={`inline-flex h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1EAA44] px-4 ${TYPO.body} text-white hover:bg-[#19933B]`}>
                          <IconCheck />
                          <span>บันทึก</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => { setUserForm(EMPTY_USER); setShowForm(false); }}
                          className={`inline-flex h-[38px] items-center justify-center rounded-lg border border-gray-200 bg-white px-4 ${TYPO.body} text-gray-600 hover:bg-gray-50`}
                        >
                          ยกเลิก
                        </button>
                      </div>
                    </form>
                  )}

                  <FilterBar
                    search={search}
                    onSearchChange={setSearch}
                    placeholder="ค้นหาชื่อ-นามสกุล, username..."
                    selects={[
                      {
                        label: "สิทธิ์",
                        value: filterA,
                        onChange: setFilterA,
                        options: [
                          { value: "super_admin", label: "super_admin" },
                          { value: "pr_admin", label: "pr_admin" },
                          { value: "editor", label: "editor" },
                        ],
                      },
                      {
                        label: "ส่วนงาน",
                        value: filterB,
                        onChange: setFilterB,
                        options: departments.map((d) => ({ value: String(d.id), label: d.dept_name })),
                      },
                    ]}
                    count={filteredUsers.length}
                    total={usersList.length}
                    onReset={resetFilters}
                  />

                  <div className={`divide-y divide-gray-100 rounded-xl border border-gray-200/80 ${TYPO.body}`}>
                    {filteredUsers.map((u) => (
                      <div key={u.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-gray-700">
                        <div>
                          <span className="font-medium text-gray-900">{u.full_name}</span> ({u.username}) — <span className={`font-mono ${TYPO.meta} text-[#246F3D]`}>{u.role}</span> • {u.dept_name || u.department_name}
                        </div>
                        <IconButton
                          title="แก้ไขผู้ใช้"
                          variant="edit"
                          onClick={() => {
                            setUserForm({ ...u, password: "", is_active: Boolean(Number(u.is_active)) });
                            setShowForm(true);
                          }}
                        >
                          <IconEdit />
                        </IconButton>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}
        </main>
      </div>

      {/* ── Custom Confirm Delete Modal ── */}
      <ConfirmModal
        open={confirmState.open}
        title={confirmState.title}
        itemName={confirmState.itemName}
        description={confirmState.description}
        loading={confirmLoading}
        onConfirm={handleConfirmAction}
        onCancel={closeConfirm}
      />
    </div>
  );
}

export default AdminDashboard;