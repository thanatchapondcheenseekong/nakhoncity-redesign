import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Logo from "../../assets/Logo.png";
import { apiFetch, mediaUrl, formatThaiDate, getStoredUser } from "../../api/client";

function PostDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [topic, setTopic] = useState(null);
  const [comments, setComments] = useState([]);
  const [loadedId, setLoadedId] = useState("");
  const [likedIds, setLikedIds] = useState({});
  const loading = loadedId !== String(id);

  const currentUser = getStoredUser();
  const [authorName, setAuthorName] = useState(
    currentUser?.department_name || currentUser?.full_name || ""
  );
  const [commentText, setCommentText] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [expandedReplies, setExpandedReplies] = useState({});

  const loadTopic = (noInc = false) => {
    apiFetch(`get_webboard.php?id=${encodeURIComponent(id)}${noInc ? "&no_inc=1" : ""}`)
      .then((data) => {
        setTopic(data);
        setComments(Array.isArray(data.replies) ? data.replies : []);
        const initExp = {};
        (data.replies || []).forEach((c) => {
          if (c.replies?.length > 0) initExp[c.id] = true;
        });
        setExpandedReplies((prev) => ({ ...initExp, ...prev }));
      })
      .catch(() => {})
      .finally(() => setLoadedId(String(id)));
  };

  useEffect(() => {
    let active = true;
    apiFetch(`get_webboard.php?id=${encodeURIComponent(id)}`)
      .then((data) => {
        if (!active) return;
        setTopic(data);
        setComments(Array.isArray(data.replies) ? data.replies : []);
        const initExp = {};
        (data.replies || []).forEach((c) => {
          if (c.replies?.length > 0) initExp[c.id] = true;
        });
        setExpandedReplies((prev) => ({ ...initExp, ...prev }));
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadedId(String(id));
      });
    return () => { active = false; };
  }, [id]);

  const OfficialBadge = () => (
    <span
      title="เจ้าหน้าที่เทศบาลนครนครศรีธรรมราช (บัญชีทางการ)"
      className="inline-flex shrink-0 items-center"
    >
      <svg className="h-4 w-4 text-[#1EAA44]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l1.5-1.5 2.6 2.6 6.4-6.4 1.5 1.5-7.9 7.9z" />
      </svg>
    </span>
  );

  const UserAvatar = ({ name, isOfficial, size = "md" }) => {
    const sizeClass = size === "sm" ? "h-7 w-7 text-xs" : "h-9 w-9 text-sm";
    if (isOfficial) {
      return (
        <div
          className={`${sizeClass} flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#246F3D]/30 bg-[#246F3D]/10 p-1`}
        >
          <img src={Logo} alt="Official" className="h-full w-full object-contain" />
        </div>
      );
    }
    return (
      <div
        className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full bg-gray-200 font-medium text-gray-600`}
      >
        {(name || "ป").charAt(0)}
      </div>
    );
  };

  const handleToggleLike = async (replyId) => {
    const alreadyLiked = !!likedIds[replyId];
    setLikedIds((prev) => ({ ...prev, [replyId]: !alreadyLiked }));
    try {
      await apiFetch("like_webboard_reply.php", {
        method: "POST",
        body: JSON.stringify({ id: replyId, unlike: alreadyLiked }),
      });
      loadTopic(true);
    } catch { /* ignore */ }
  };

  const handleSendComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      await apiFetch("post_webboard_reply.php", {
        method: "POST",
        body: JSON.stringify({
          topic_id: Number(id),
          parent_reply_id: replyingTo ? replyingTo.id : null,
          author_name: authorName.trim() || "ประชาชนทั่วไป",
          comment_text: commentText.trim(),
        }),
      });
      setCommentText("");
      if (replyingTo) {
        setExpandedReplies((prev) => ({ ...prev, [replyingTo.id]: true }));
        setReplyingTo(null);
      }
      loadTopic(true);
    } catch (err) {
      alert(err.message || "ส่งความคิดเห็นไม่สำเร็จ");
    }
  };

  const totalComments = comments.reduce(
    (acc, c) => acc + 1 + (c.replies?.length || 0),
    0
  );

  if (loading) {
    return (
      <main className="min-h-[60vh] px-4 py-16 text-center text-sm text-gray-400">
        กำลังโหลดกระทู้...
      </main>
    );
  }

  if (!topic) {
    return (
      <main className="min-h-[60vh] px-4 py-16 text-center">
        <p className="text-sm text-gray-500">ไม่พบกระทู้ที่ต้องการ</p>
        <button
          type="button"
          onClick={() => navigate("/webboard")}
          className="mt-4 rounded-xl bg-[#1EAA44] px-5 py-2 text-xs text-white"
        >
          กลับหน้าเว็บบอร์ด
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-[500px] px-4 py-8 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-[850px]">
        <article className="mt-2 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
          {topic.status && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-light text-amber-700 sm:text-xs">
                {topic.status}
              </span>
            </div>
          )}

          <h1 className="mt-3 text-base font-semibold text-gray-800 sm:text-2xl">
            {topic.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3 border-b border-gray-100 pb-4 text-xs text-gray-400 sm:gap-4 sm:text-sm">
            <span>โดย: {topic.author_name}</span>
            <span>•</span>
            <span>{formatThaiDate(topic.post_date)}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              {topic.view_count}
            </span>
          </div>

          <p className="mt-4 whitespace-pre-line text-justify text-xs leading-relaxed text-gray-700 sm:mt-5 sm:text-sm xl:text-base">
            {topic.content}
          </p>

          {topic.image_path && (
            <img
              src={mediaUrl(topic.image_path)}
              alt="รูปประกอบกระทู้"
              className="mt-5 max-h-96 rounded-xl border border-gray-200 object-contain"
            />
          )}
        </article>

        <section className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 py-3.5 text-center text-sm font-medium text-gray-800 sm:text-base">
            {totalComments} ความคิดเห็น
          </div>

          <div className="flex flex-col gap-5 p-4 sm:p-6">
            {comments.map((comment) => {
              const isExpanded = !!expandedReplies[comment.id];

              return (
                <div key={comment.id} className="flex flex-col">
                  <div className="flex items-start gap-3">
                    <UserAvatar
                      name={comment.author_name}
                      isOfficial={comment.is_official}
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-xs font-medium text-gray-700 sm:text-sm">
                          {comment.author_name}
                        </span>
                        {comment.is_official && <OfficialBadge />}
                      </div>

                      <div className="mt-1 inline-block max-w-full rounded-2xl bg-gray-100 px-3.5 py-2 text-xs leading-relaxed text-gray-800 sm:text-sm">
                        {comment.comment_text}
                      </div>

                      <div className="mt-1.5 flex items-center gap-4 text-[11px] text-gray-400 sm:text-xs">
                        <span>{formatThaiDate(comment.created_at, true)}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setReplyingTo({
                              id: comment.id,
                              author_name: comment.author_name,
                            })
                          }
                          className="font-medium text-gray-500 transition-colors hover:text-[#246F3D]"
                        >
                          ตอบกลับ
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleLike(comment.id)}
                      className="flex shrink-0 flex-col items-center pt-4 text-gray-400 transition-transform active:scale-90"
                    >
                      <svg
                        className={`h-4 w-4 sm:h-5 sm:w-5 ${
                          likedIds[comment.id]
                            ? "fill-red-500 text-red-500"
                            : "text-gray-400 hover:text-gray-600"
                        }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                      {comment.like_count > 0 && (
                        <span className="mt-0.5 text-[10px] text-gray-400 sm:text-[11px]">
                          {comment.like_count}
                        </span>
                      )}
                    </button>
                  </div>

                  {comment.replies?.length > 0 && (
                    <div className="mt-2 ml-4 border-l-2 border-gray-200 pl-5 sm:ml-5 sm:pl-6">
                      {!isExpanded ? (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedReplies((prev) => ({
                              ...prev,
                              [comment.id]: true,
                            }))
                          }
                          className="mt-1 text-xs font-medium text-gray-500 hover:text-[#246F3D]"
                        >
                          ดูการตอบกลับ ({comment.replies.length})
                        </button>
                      ) : (
                        <div className="mt-2 flex flex-col gap-3.5">
                          {comment.replies.map((reply) => (
                            <div
                              key={reply.id}
                              className="flex items-start gap-2.5"
                            >
                              <UserAvatar
                                name={reply.author_name}
                                isOfficial={reply.is_official}
                                size="sm"
                              />

                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5">
                                  <span className="truncate text-xs font-medium text-gray-700">
                                    {reply.author_name}
                                  </span>
                                  {reply.is_official && <OfficialBadge />}
                                </div>

                                <div className="mt-1 inline-block max-w-full rounded-2xl bg-gray-100 px-3 py-1.5 text-xs leading-relaxed text-gray-800 sm:text-sm">
                                  {reply.comment_text}
                                </div>

                                <div className="mt-1 flex items-center gap-4 text-[11px] text-gray-400">
                                  <span>
                                    {formatThaiDate(reply.created_at, true)}
                                  </span>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleToggleLike(reply.id)}
                                className="flex shrink-0 flex-col items-center pt-3 text-gray-400 transition-transform active:scale-90"
                              >
                                <svg
                                  className={`h-4 w-4 ${
                                    likedIds[reply.id]
                                      ? "fill-red-500 text-red-500"
                                      : "text-gray-400"
                                  }`}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                >
                                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                                {reply.like_count > 0 && (
                                  <span className="mt-0.5 text-[10px] text-gray-400">
                                    {reply.like_count}
                                  </span>
                                )}
                              </button>
                            </div>
                          ))}

                          <button
                            type="button"
                            onClick={() =>
                              setExpandedReplies((prev) => ({
                                ...prev,
                                [comment.id]: false,
                              }))
                            }
                            className="self-start text-[11px] text-gray-400 hover:text-gray-600"
                          >
                            ซ่อนการตอบกลับ
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleSendComment}
            className="border-t border-gray-100 bg-gray-50/70 p-3 sm:p-4"
          >
            {currentUser && (
              <p className="mb-2 text-[11px] font-medium text-[#246F3D]">
                ✓ กำลังแสดงความคิดเห็นในนามเจ้าหน้าที่ ({currentUser.full_name})
              </p>
            )}

            {replyingTo && (
              <div className="mb-2 flex items-center justify-between rounded-lg bg-[#246F3D]/10 px-3 py-1.5 text-xs text-[#246F3D]">
                <span>
                  กำลังตอบกลับคุณ <strong>{replyingTo.author_name}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setReplyingTo(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
            )}

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="ชื่อของคุณ (ไม่ระบุ = ประชาชนทั่วไป)"
                className="w-full rounded-full border border-gray-200 bg-white px-4 py-2 text-xs outline-none focus:border-[#1EAA44] sm:w-56 sm:text-sm"
              />

              <div className="flex flex-1 items-center gap-2 rounded-full border border-gray-200 bg-white py-1.5 pr-1.5 pl-4 focus-within:border-[#1EAA44]">
                <input
                  type="text"
                  required
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder={
                    replyingTo
                      ? `ตอบกลับ ${replyingTo.author_name}...`
                      : "เพิ่มความคิดเห็น..."
                  }
                  className="min-w-0 flex-1 bg-transparent text-xs outline-none sm:text-sm"
                />

                <button
                  type="submit"
                  aria-label="ส่งความคิดเห็น"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1EAA44] text-white transition-colors hover:bg-[#1a8c38] active:scale-95"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 19V5" />
                    <path d="m5 12 7-7 7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

export default PostDetail;
