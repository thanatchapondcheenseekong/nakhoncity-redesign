import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../../api/client";

function NewPost() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author_name: "",
    contact: "",
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const fd = new FormData();
      fd.append("title", formData.title);
      fd.append("content", formData.content);
      fd.append("author_name", formData.author_name);
      fd.append("contact", formData.contact);
      if (imageFile) {
        fd.append("image", imageFile);
      }

      const created = await apiFetch("post_webboard_topic.php", {
        method: "POST",
        body: fd,
      });
      navigate(`/webboard/${created.id}`);
    } catch (err) {
      setError(err.message || "ไม่สามารถบันทึกกระทู้ได้");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-[500px] px-5 py-8 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-[800px]">
        <h1 className="mt-4 text-center text-lg font-semibold underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:text-xl xl:text-2xl xl:underline-offset-[15px]">
          ตั้งกระทู้ใหม่
        </h1>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
        >
          {error && (
            <div className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700 sm:text-sm">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-5">
            <div>
              <label
                htmlFor="title"
                className="mb-1.5 block text-xs font-medium text-gray-700 sm:text-sm"
              >
                หัวข้อกระทู้ <span className="text-red-500">*</span>
              </label>
              <input
                id="title"
                name="title"
                type="text"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="ระบุหัวข้อเรื่องที่ต้องการสอบถาม หรือแจ้งปัญหา..."
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-xs outline-none transition-colors focus:border-[#1EAA44] sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="content"
                className="mb-1.5 block text-xs font-medium text-gray-700 sm:text-sm"
              >
                รายละเอียด <span className="text-red-500">*</span>
              </label>
              <textarea
                id="content"
                name="content"
                rows="5"
                required
                value={formData.content}
                onChange={handleChange}
                placeholder="อธิบายรายละเอียดเพิ่มเติม สถานที่ หรือจุดสังเกต..."
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-xs outline-none transition-colors focus:border-[#1EAA44] sm:text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-700 sm:text-sm">
                แนบรูปภาพประกอบ (ถ้ามี)
              </label>

              {!imagePreview ? (
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 py-6 text-gray-400 transition-colors hover:border-[#1EAA44] hover:text-[#1EAA44]">
                  <svg
                    className="mb-1.5 h-7 w-7"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="m21 15-5-5L5 21" />
                  </svg>
                  <span className="text-xs sm:text-sm">
                    คลิกเพื่อเลือกรูปภาพ (JPG, PNG, WEBP)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              ) : (
                <div className="relative inline-block">
                  <img
                    src={imagePreview}
                    alt="ตัวอย่างรูปภาพ"
                    className="max-h-56 rounded-xl border border-gray-200 object-cover"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    aria-label="ลบรูปภาพ"
                    className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs text-white shadow-md hover:bg-red-600"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="author_name"
                  className="mb-1.5 block text-xs font-medium text-gray-700 sm:text-sm"
                >
                  ชื่อผู้โพสต์ / นามแฝง <span className="text-red-500">*</span>
                </label>
                <input
                  id="author_name"
                  name="author_name"
                  type="text"
                  required
                  value={formData.author_name}
                  onChange={handleChange}
                  placeholder="เช่น สมชาย ใจดี"
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-xs outline-none transition-colors focus:border-[#1EAA44] sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="contact"
                  className="mb-1.5 block text-xs font-medium text-gray-700 sm:text-sm"
                >
                  เบอร์โทรติดต่อกลับ (ไม่แสดงสาธารณะ)
                </label>
                <input
                  id="contact"
                  name="contact"
                  type="tel"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="08X-XXX-XXXX"
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-xs outline-none transition-colors focus:border-[#1EAA44] sm:text-sm"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => navigate("/webboard")}
                className="rounded-xl border border-gray-300 px-6 py-2.5 text-center text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 sm:text-sm"
              >
                ยกเลิก
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-[#1EAA44] px-6 py-2.5 text-center text-xs font-medium text-white transition-colors hover:bg-[#1a8c38] active:scale-95 disabled:opacity-50 sm:text-sm"
              >
                {submitting ? "กำลังบันทึก..." : "โพสต์กระทู้"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}

export default NewPost;
