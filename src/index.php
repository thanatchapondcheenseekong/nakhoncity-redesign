
<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);
// เรียกไฟล์เชื่อมต่อฐานข้อมูล (ที่มีตัวแปร $conn)
require_once 'config.php';

// 1. ดึงรูปแบนเนอร์เฉพาะโซน 'hero_banner'
$stmt_banner = $conn->prepare("
    SELECT b.id, b.link_url, m.file_path, m.alt_text
    FROM banners b
    LEFT JOIN media_files m ON b.media_id = m.id
    WHERE b.zone = 'hero_banner' AND b.is_active = 1
    ORDER BY b.sort_order ASC
");
$stmt_banner->execute();
$banners = $stmt_banner->fetchAll(PDO::FETCH_ASSOC);

// 2. ดึงข่าวประชาสัมพันธ์ล่าสุด 3 ข่าว (เรียงตามปักหมุดก่อน แล้วตามวันที่ล่าสุด)
$stmt_news = $conn->prepare("
    SELECT p.id, p.title_th, p.published_at, p.is_pinned, m.file_path, m.alt_text
    FROM posts p
    LEFT JOIN media_files m ON p.cover_media_id = m.id
    WHERE p.category = 'news'
    ORDER BY p.is_pinned DESC, p.published_at DESC
    LIMIT 3
");
$stmt_news->execute();
$news_list = $stmt_news->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>เทศบาลนครนครศรีธรรมราช</title>
</head>
<body>

    <!-- โซนแสดงแบนเนอร์หน้าแรก (แสดงเฉพาะรูป) -->
    <section class="hero-banner">
        <?php foreach ($banners as $b): ?>
            <a href="<?= htmlspecialchars($b['link_url'] ?? '#') ?>">
                <img 
                    src="<?= htmlspecialchars($b['file_path']) ?>" 
                    alt="<?= htmlspecialchars($b['alt_text'] ?? '') ?>"
                    style="width: 100%; height: auto; display: block;"
                >
            </a>
        <?php endforeach; ?>
    </section>

    <!-- โซนแสดงข่าวประชาสัมพันธ์ล่าสุด 3 ข่าว -->
    <section class="news-section" style="max-width: 1200px; margin: 40px auto; padding: 0 20px;">
        <h2>ข่าวประชาสัมพันธ์</h2>
        <div class="news-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
            <?php foreach ($news_list as $n): ?>
                <article class="news-card" style="border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
                    <a href="news_detail.php?id=<?= (int)$n['id'] ?>" style="text-decoration: none; color: inherit;">
                        <img 
                            src="<?= htmlspecialchars($n['file_path'] ?? '/uploads/no-image.png') ?>" 
                            alt="<?= htmlspecialchars($n['alt_text'] ?? $n['title_th']) ?>"
                            style="width: 100%; height: 200px; object-fit: cover; display: block;"
                        >
                        <div style="padding: 15px;">
                            <?php if ($n['is_pinned']): ?>
                                <span style="background: #d9534f; color: #fff; font-size: 12px; padding: 2px 6px; border-radius: 4px;">ปักหมุด</span>
                            <?php endif; ?>
                            <h4 style="margin: 8px 0; font-size: 16px;">
                                <?= htmlspecialchars($n['title_th']) ?>
                            </h4>
                            <small style="color: #666;">
                                <?= date('d/m/Y', strtotime($n['published_at'])) ?>
                            </small>
                        </div>
                    </a>
                </article>
            <?php endforeach; ?>
        </div>
    </section>

</body>
</html>