import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../../assets/Logo.png";
import { apiFetch, getStoredUser, setAuthSession } from "../../api/client";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (getStoredUser()) {
      navigate("/admin", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await apiFetch("auth_login.php", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });
      setAuthSession(res.token, res.user);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message || "เข้าสู่ระบบไม่สำเร็จ");
    } finally {
      setLoading(false);
    }
  };

  const quickFill = (u) => {
    setUsername(u);
    setPassword("Admin@1234");
  };

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#F4F8F5] px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
        <div className="bg-[#246F3D] px-6 py-7 text-center text-white">
          <img
            src={Logo}
            alt="เทศบาลนครนครศรีธรรมราช"
            className="mx-auto h-16 w-auto object-contain"
          />
          <h1 className="mt-3 text-xl font-semibold">
            เข้าสู่ระบบจัดการหลังบ้าน
          </h1>
          <p className="mt-1 text-xs text-white/80">
            สำนักงานเทศบาลนครนครศรีธรรมราช
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-8">
          {error && (
            <div className="rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700 sm:text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-700 sm:text-sm">
              ชื่อบัญชีผู้ใช้ (Username)
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="กรอกชื่อบัญชีเจ้าหน้าที่"
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#1EAA44]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-700 sm:text-sm">
              รหัสผ่าน (Password)
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#1EAA44]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer rounded-xl bg-[#1EAA44] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#189139] disabled:opacity-50"
          >
            {loading ? "กำลังตรวจสอบสิทธิ์..." : "เข้าสู่ระบบ"}
          </button>

          {/* บัญชีสำหรับทดสอบระบบ */}
          <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3.5 text-xs text-gray-600">
            <p className="font-semibold text-[#246F3D]">
              บัญชีทดสอบตามบทบาท (รหัสผ่าน: Admin@1234)
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => quickFill("ict_admin")}
                className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] hover:bg-emerald-100"
              >
                ict_admin (super_admin)
              </button>
              <button
                type="button"
                onClick={() => quickFill("pr_admin")}
                className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] hover:bg-emerald-100"
              >
                pr_admin (ฝ่ายประชาสัมพันธ์)
              </button>
              <button
                type="button"
                onClick={() => quickFill("finance_01")}
                className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] hover:bg-emerald-100"
              >
                finance_01 (สำนักคลัง)
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}

export default Login;
