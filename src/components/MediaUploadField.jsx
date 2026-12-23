import { useState } from "react";
import { uploadMediaFile, mediaUrl } from "../api/client";

function MediaUploadField({
  label,
  folder = "news",
  accept = "image/*",
  mediaId,
  previewPath,
  onUploaded,
}) {
  const [uploading, setUploading] = useState(false);
  const [localPreview, setLocalPreview] = useState("");
  const [err, setErr] = useState("");

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErr("");
    try {
      const res = await uploadMediaFile(file, folder, file.name);
      setLocalPreview(res.file_path);
      onUploaded(res.id, res);
    } catch (error) {
      setErr(error.message || "อัปโหลดไม่สำเร็จ");
    } finally {
      setUploading(false);
    }
  };

  const shownPath = localPreview || previewPath;

  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-gray-700">{label}</span>
        {mediaId && (
          <span className="rounded-full bg-[#E2F3E7] px-2.5 py-0.5 text-[11px] text-[#246F3D]">
            media_id #{mediaId} (UUID Ready)
          </span>
        )}
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-3">
        <label className="cursor-pointer rounded-lg border border-[#1EAA44] bg-white px-3 py-1.5 text-xs font-medium text-[#1EAA44] transition-colors hover:bg-[#E2F3E7]">
          {uploading ? "กำลังอัปโหลด (สร้าง UUID)..." : "เลือกไฟล์อัปโหลด"}
          <input
            type="file"
            accept={accept}
            onChange={handleFile}
            disabled={uploading}
            className="hidden"
          />
        </label>

        {shownPath && !shownPath.endsWith(".pdf") && (
          <img
            src={mediaUrl(shownPath)}
            alt="Preview"
            className="h-12 w-16 rounded-md border border-gray-200 object-cover"
          />
        )}

        {shownPath && shownPath.endsWith(".pdf") && (
          <a
            href={mediaUrl(shownPath)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-600 underline"
          >
            เปิดดูไฟล์ PDF ที่อัปโหลด
          </a>
        )}
      </div>

      {err && <p className="mt-1.5 text-xs text-red-600">{err}</p>}
    </div>
  );
}

export default MediaUploadField;
