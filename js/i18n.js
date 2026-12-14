/**
 * personal-portfolio — i18n.js
 * EN/VI switcher, zero dependencies.
 *  - English is the source of truth and lives in index.html.
 *  - This file holds the Vietnamese strings only (PF_I18N.VI).
 *  - Elements carry data-i18n="<key>"; data-i18n-type="html" means
 *    the value replaces innerHTML, otherwise textContent.
 *  - The user's choice is stored in localStorage ("pf-lang").
 *  - With JS disabled the site simply stays in English.
 */
window.PF_I18N = (function () {
  "use strict";

  var STORAGE_KEY = "pf-lang";

  var VI = {
    /* nav */
    "nav.home": "Trang chủ",
    "nav.about": "Giới thiệu",
    "nav.projects": "Dự án",
    "nav.skills": "Kỹ năng",
    "nav.exp": "Kinh nghiệm",
    "nav.contact": "Liên hệ",
    "nav.resume": "CV",

    /* hero */
    "hero.issue": "Hồ sơ Kỹ thuật Dữ liệu · 2026",
    "hero.title": "Xây dựng <span class=\"hero-accent\">hệ thống dữ liệu kiểm chứng được</span> &amp; thị giác máy tính.",
    "hero.lede":
      "Tôi là Tấn Lộc, sinh viên Kỹ thuật Dữ liệu tại HCMUTE (khóa tốt nghiệp 2027). " +
      "Tôi tập trung xây dựng Lakehouse Apache Iceberg trên AWS và pipeline thị giác máy tính phân tầng theo metadata — " +
      "đang tìm cơ hội thực tập DE, DA hoặc CV tại TP.HCM & Đồng Nai.",
    "hero.cta.primary": "Xem dự án",
    "hero.cta.resume": "Xem CV (PDF) <span aria-hidden=\"true\">↗</span>",
    "hero.figcap":
      "<span class=\"fig-label\">Kiến trúc</span> — pipeline tiêu biểu tôi thiết kế và kiểm thử: " +
      "source → stream → store, nhánh model nhận dữ liệu từ stream.",
    "hero.note.label": "Nguyên tắc thiết kế",
    "hero.note.text":
      "Mỗi tầng một nguồn sự thật — nếu một con số lệch, ta tìm được chỗ lệch.",

    /* about */
    "about.badge": "Giới thiệu · Bản thân",
    "about.title": "Đôi nét trung thực về bản thân",
    "about.p1":
      "Tôi là sinh viên ngành Kỹ thuật Dữ liệu tại HCMUTE (dự kiến tốt nghiệp 2027), với định hướng chuyên môn trọng tâm là Data Engineering (DE), tiếp nối bởi Data Analytics (DA) và Computer Vision (CV). Tôi yêu thích việc tự động hóa các luồng dữ liệu thô thành tài sản dữ liệu có cấu trúc và tin cậy.",
    "about.p2":
      "<strong>Kinh nghiệm thực tế &amp; Nghiên cứu:</strong> Tôi đã tích lũy kinh nghiệm thực tế qua kỳ thực tập Data Analyst tại QT-Data VN và chương trình AWS First Cloud AI Journey (FCAJ), đồng thời là đồng tác giả bài báo nghiên cứu khoa học xuất bản trên Tạp chí Giáo dục Kỹ thuật (JTE).",
    "about.p3":
      "<strong>Mục tiêu hiện tại:</strong> Tìm kiếm cơ hội thực tập (Internship) tại khu vực TP.HCM hoặc Đồng Nai để trực tiếp tham gia xây dựng pipeline dữ liệu, hệ thống phân tích và ứng dụng thị giác máy tính trong môi trường doanh nghiệp.",
    "about.margin":
      "Ranh giới giữa sản phẩm thật và bản vẽ lý thuyết: " +
      "nhận định chưa chứng minh chỉ là <em>ước tính</em>, không bao giờ nhận là kết quả.",
    "about.portrait.cap": "Tấn Lộc · Kỹ thuật Dữ liệu",
    "bento.story.tag": "Câu chuyện & Phương pháp",
    "bento.quote":
      "“Ưu tiên pipeline đơn giản, chạy lặp an toàn (idempotent) và có kiểm thử tự động hơn là kiến trúc phức tạp nhưng khó tái lập.”",
    "bento.stats.tag": "Điểm nhấn & Nghiên cứu",
    "bento.stat.paper.title": "Công bố khoa học",
    "bento.stat.paper.desc": "Đồng tác giả bài báo JTE (2026)",
    "paper.btn.view": "Đọc bài báo ↗",
    "about.principle.title": "Nguyên tắc làm việc",
    "about.principle.tag": "Quy chuẩn minh chứng",
    "bento.connect.tag": "Hồ sơ & Kết nối",
    "about.f.edu.d": "Học vấn",
    "about.f.edu.v": "HCMUTE · Kỹ sư Kỹ thuật Dữ liệu",
    "about.f.cert.d": "Chứng chỉ",
    "about.f.cert.v": "Big Data — Samsung Innovation Campus",
    "about.f.base.d": "Đóng tại",
    "about.f.base.v": "TP.HCM & Đồng Nai, Việt Nam",
    "about.f.open.v": "Thực tập: DE · DA · CV (TP.HCM / Đồng Nai)",
    "about.f.lang.d": "Ngoại ngữ",
    "about.f.lang.v": "Tiếng Anh, Tiếng Việt (mẹ đẻ)",

    /* projects */
    "projects.badge": "Dự án · Kỹ nghệ",
    "projects.title": "Dự án chọn lọc, theo lĩnh vực",
    "projects.note":
      "Lakehouse tách rời Compute & Storage, phân tích hỗ trợ quyết định và Active Learning phân tầng theo Metadata.",
    "p.status.done": "hoàn thành",
    "p.techlabel": "công nghệ",
    "p.flowlabel": "Kiến trúc luồng dữ liệu",
    "p.resultlabel": "Kết quả & kiểm định",
    "p.casestudy": "Chi tiết kiến trúc",
    "p.repo": 'Mã nguồn <span aria-hidden="true">→</span>',
    "p1.name": "PropMatch Engine — Lakehouse hợp nhất & chấm điểm BĐS",
    "p1.problem":
      "Tin đăng bất động sản Việt Nam (Chợ Tốt, Mogi) bị trùng lặp thực thể, lệch chuẩn giá/tọa độ và bất thường giá — cần Lakehouse chuẩn ACID ($0) với cam kết 0% gộp nhầm và không mất dữ liệu âm thầm.",
    "p1.impl":
      "Thu thập đa luồng qua <strong>Redpanda</strong> → MinIO Raw bất biến (Versioning + Host Cold Backup) → Polars &amp; Pydantic → <strong>Apache Iceberg</strong> Silver &amp; Gold (3-pass blocking + NetworkX Graph Refinement) → <code>dbt-duckdb</code> Spatial Marts &amp; Z-score/IQR Risk Scoring điều phối bằng <strong>Dagster</strong> + GitHub Actions CI.",
    "p1.result":
      "66/66 pytest &amp; 20/20 dbt build PASS; Entity Resolution đạt Precision 100% (F1 = 0.7647, 0 hard violations); truy vấn DuckDB Spatial 101.87 ms; Smoke Test E2E trọn vòng 7.58s ($0 hạ tầng)",
    "p1.evlabel": "propmatch · 66 pytest · 20 dbt",
    "p1.evl2": "66/66 pytest · 20/20 dbt PASS · Smoke E2E 7.58s · P=100% (0 hard violations)",
    "p4.name": "GHN Logistics Serverless Lakehouse (Apache Iceberg)",
    "p4.problem":
      "Webhook vận đơn GHN thời gian thực đến sai thứ tự và trùng lặp vượt cửa sổ dedup 5 phút của SQS — cần Lakehouse Medallion chuẩn ACID đảm bảo không đếm trùng và không rò rỉ PII sang bảng KPI.",
    "p4.impl":
      "Phụ trách toàn bộ <strong>Module 03 — Apache Iceberg Lakehouse</strong> (nhóm 5 thành viên AWS Workshop): Bronze → Staging → Silver (<code>order_events</code>, <code>orders</code> + Star Schema dimensions) → 3 bảng Gold SLA (<code>delivery_kpis</code>, <code>shop_daily_kpis</code>, <code>route_kpis</code>) trên Trino 435 / Athena v3, tự động hóa qua AWS CDK Step Functions &amp; 60-day backfill.",
    "p4.result":
      "MERGE idempotent 100% khi bắn lặp webhook (giữ đúng rows=1), 3 bảng Gold SLA không chứa PII với 60-day backfill và 20 unit/CDK tests pass",
    "p4.evlabel": "aws-workshop · module 03 · 20 tests",
    "p4.evl2": "20 passed · kiểm định Silver/Gold MERGE INTO + OPTIMIZE BIN_PACK + 60-day backfill",
    "p3.name": "Active Learning phân tầng theo Metadata (BDD100K)",
    "p3.problem":
      "Chọn mẫu theo độ bất định truyền thống trong phát hiện vật thể xe tự hành bị sụp đổ độ đa dạng (Batch Diversity Collapse), làm suy giảm mAP ở các lát cắt hiếm (thời tiết xấu, ban đêm).",
    "p3.impl":
      "Lọc khó Hybrid Top-K, phân bổ quota căn bậc hai (w_k ∝ √N_k) và cân bằng biên 3 chiều IPF / Sinkhorn có giới hạn sức chứa (L1 ≤ 4 trên weather, scene, timeofday) huấn luyện YOLOv8n trên Kaggle GPU T4.",
    "p3.result":
      "+2.08% mAP<sub>50</sub> trên miền adverse_weather ở cả 3 seeds; Shannon entropy đạt 5.20 so với 3.84 bits (p = 0.00076, Cohen's d = 20.93)",
    "p3.evlabel": "bdd100k · 3 seeds · 35/35 tests",
    "p3.evl2": "35/35 tests pass · adverse_weather mAP50: 0.3430 vs 0.3223 (+2.08%) · L1 ≤ 4",
    "projects.more.a": "Thêm dự án khác trên",
    "projects.more.b": "— gồm môn học và các project tooling.",
    "bento.pitch.k": "Tóm tắt 30s",
    "bento.pitch.v": "Sao chép hồ sơ ⎘",

    /* skills */
    "skills.badge": "Kỹ năng · Công nghệ",
    "skills.title": "Cái tôi thực sự dùng",
    "skills.note": "Chỉ các công cụ tôi đã trực tiếp sử dụng trong đồ án và công việc thực tế.",
    "skills.cat.de": "Kỹ nghệ Dữ liệu & Ngôn ngữ",
    "skills.cat.da": "Đám mây, Query Engine & Lưu trữ",
    "skills.cat.cv": "Thị giác Máy tính & AI",
    "skills.cat.infra": "Kiểm thử & Hạ tầng",
    "skills.proof.default": "Bấm hoặc rê chuột vào bất kỳ công cụ nào ở trên để xem ngữ cảnh tôi sử dụng thực tế.",

    /* experience */
    "exp.badge": "Kinh nghiệm · Lộ trình",
    "exp.title": "Nơi công việc đã diễn ra",
    "tl1.date":
      "10/2026 — 12/2026<span class=\"now-label\" aria-label=\"current\">trainee</span>",
    "tl1.title": "Học viên Cloud & Kỹ thuật Dữ liệu (Tự học)",
    "tl1.org": "AWS First Cloud AI Journey (FCAJ)",
    "tl1.desc":
      "Thực hành các bài lab AWS (IAM, S3, Glue, Athena, Step Functions, CDK) và phụ trách xây dựng module Apache Iceberg Serverless Lakehouse trong dự án capstone nhóm 5 thành viên.",
    "tl2.date": "09/2026 — 11/2026",
    "tl2.title": "Thực tập sinh Phân tích Dữ liệu (Remote)",
    "tl2.org": "QT-Data Việt Nam (QT-Data VN)",
    "tl2.desc":
      "Xây dựng pipeline Python (pandas, Selenium) tự động với khử trùng khóa ghép, kiểm soát chất lượng 5 tiêu chí DAMA và cơ chế tự khôi phục (3x retry, 10x reconnect), cùng luồng làm giàu dữ liệu qua Gemini API & Google Apps Script có vùng trung gian và cổng duyệt trước khi ghi bảng tổng.",
    "tl3.date": "03/2026 — 08/2026",
    "tl3.title": "Nghiên cứu khoa học · Bài báo Tạp chí JTE",
    "tl3.org": "HCMUTE · Tạp chí Giáo dục Kỹ thuật",
    "tl3.desc":
      "Đồng tác giả nghiên cứu 'Application of Comics Generation Techniques in the Visualization of Vietnamese Folk Tales', xuất bản chính thức trên Tạp chí Giáo dục Kỹ thuật JTE (DOI: 10.54644/jte.2026.2148).",
    "tl6.date":
      "2025 — Hiện tại<span class=\"now-label\" aria-label=\"current\">mentor</span>",
    "tl6.title": "Cố vấn / Mentor CLB (Data, NCKH & Truyền thông)",
    "tl6.org": "CLB Nghiên cứu Công nghệ và Đổi mới (HCMUTE RTIC)",
    "tl6.desc":
      "Hướng dẫn thành viên CLB về nền tảng kiến thức dữ liệu (Data), phương pháp nghiên cứu khoa học (NCKH) và mảng truyền thông của CLB.",
    "tl4.date": "2024",
    "tl4.title": "Chứng chỉ Big Data",
    "tl4.org": "Samsung Innovation Campus (SIC)",
    "tl4.desc":
      "Đào tạo chuyên sâu về Big Data, xử lý dữ liệu phân tán với Apache Spark và kiến trúc kỹ nghệ dữ liệu quy mô lớn.",
    "tl5.date": "2023 — 2027",
    "tl5.title": "Kỹ sư Kỹ thuật Dữ liệu",
    "tl5.org": "ĐH Sư phạm Kỹ thuật TP.HCM (HCMUTE)",
    "tl5.desc":
      "Chuyên ngành Kỹ thuật Dữ liệu: pipeline dữ liệu, hệ thống phân tán, phân tích dữ liệu và thị giác máy tính. GPA: 3.24/4.00 · Dự kiến tốt nghiệp: 2027.",

    /* cert modal */
    "cert.btn.view": "Xem chứng chỉ ↗",
    "cert.modal.title": "Chứng chỉ Big Data",
    "cert.modal.sub": "Samsung Innovation Campus · Cấp cho Nguyễn Đình Tấn Lộc",

    /* endorsements */
    "end.badge": "Tham chiếu · Đánh giá",
    "end.title": "Nhận xét từ người hướng dẫn",
    "end.note": "Đánh giá từ giảng viên hướng dẫn và mentor trong quá trình nghiên cứu và thực tập.",

    /* contact */
    "contact.badge": "Liên hệ · Hộp thư",
    "contact.title": "Cùng nói chuyện về pipeline, dữ liệu hay thị giác",
    "contact.note": "Cách nhanh nhất là email. Bằng cấp và lịch sử đầy đủ: xem CV.",
    "contact.sub.direct": "Kênh trực tiếp",
    "c.phone.k": "Điện thoại",
    "c.copy": "chép",
    "c.resume.k": "CV",
    "c.resume.v": "Tải PDF ↓",
    "c.resume.preview": "xem",
    "resume.modal.title": "Hồ sơ Résumé — Nguyễn Đình Tấn Lộc",
    "resume.modal.sub": "Kỹ nghệ Dữ liệu · Phân tích · Thị giác Máy tính",

    /* contact form */
    "form.title": "Gửi tin nhắn nhanh",
    "form.desc": "Tin nhắn gửi thẳng về hộp thư của tôi. Tôi thường phản hồi trong vòng 24 giờ.",
    "form.name": "Họ và tên",
    "form.email": "Email của bạn",
    "form.message": "Nội dung tin nhắn / Cơ hội",
    "form.submit": "Gửi tin nhắn →",

    /* footer */
    "footer.meta": "Trình bày bằng Inter &amp; IBM Plex Mono — không framework, không build step.",
    "footer.name": "Nguyễn Đình Tấn Lộc",

    /* project discipline filters */
    "p.filter.all": "Tất cả",
    "p.filter.de": "Kỹ nghệ Dữ liệu",
    "p.filter.cv": "Thị giác Máy tính",

    /* terminal test runner */
    "bento.term.run": "Chạy kiểm thử",

    /* command palette */
    "cmd.btn.label": "Menu lệnh (⌘K)",
    "cmd.placeholder": "Gõ lệnh hoặc nhảy tới mục...",
    "cmd.group.nav": "Điều hướng",
    "cmd.group.actions": "Tác vụ nhanh",
    "cmd.item.home": "Trang chủ / Đầu trang",
    "cmd.item.about": "Giới thiệu Tấn Lộc",
    "cmd.item.projects": "Dự án kỹ nghệ tiêu biểu",
    "cmd.item.skills": "Kỹ năng chuyên môn & Công nghệ",
    "cmd.item.exp": "Kinh nghiệm & Học vấn",
    "cmd.item.endorsements": "Nhận xét từ người hướng dẫn",
    "cmd.item.contact": "Liên hệ & Gửi tin nhắn",
    "cmd.item.theme": "Đổi giao diện Sáng / Tối",
    "cmd.item.lang": "Đổi ngôn ngữ (EN / VI)",
    "cmd.item.resume": "Xem trước / Tải Résumé PDF",
    "cmd.item.pitch": "Sao chép tóm tắt hồ sơ 30s (Recruiter)",
    "cmd.item.vcard": "Lưu danh bạ điện thoại (.vcf)",
    "cmd.item.cert": "Xem chứng chỉ Big Data SIC",
    "cmd.item.print": "In hồ sơ A4 (Print Profile)",

    /* vcard, intent chips, share & shortcuts */
    "c.vcard.k": "Danh bạ",
    "c.vcard.v": "Lưu danh bạ (.vcf) ↓",
    "form.chip.intern": "+ Thực tập DE/DA/CV",
    "form.chip.project": "+ Trao đổi dự án",
    "form.chip.info": "+ Xin thêm thông tin",
    "cs.share": "Sao chép link trực tiếp ⎘",
    "footer.shortcuts": "Phím tắt"
  };

  // key -> [{el, original, asHtml, isPlaceholder}] (some keys are used on several elements)
  var els = {};

  function collect() {
    var nodes = document.querySelectorAll("[data-i18n], [data-i18n-placeholder], [data-i18n-title]");
    Array.prototype.forEach.call(nodes, function (el) {
      var key = el.getAttribute("data-i18n");
      var pKey = el.getAttribute("data-i18n-placeholder");
      var tKey = el.getAttribute("data-i18n-title");

      if (key && Object.prototype.hasOwnProperty.call(VI, key)) {
        var asHtml = el.getAttribute("data-i18n-type") === "html";
        var entry = { el: el, original: asHtml ? el.innerHTML : el.textContent, asHtml: asHtml };
        (els[key] = els[key] || []).push(entry);
      }

      if (pKey && Object.prototype.hasOwnProperty.call(VI, pKey)) {
        var pEntry = { el: el, original: el.placeholder || "", isPlaceholder: true };
        (els[pKey] = els[pKey] || []).push(pEntry);
      }

      if (tKey && Object.prototype.hasOwnProperty.call(VI, tKey)) {
        var tEntry = { el: el, original: el.title || "", isTitle: true };
        (els[tKey] = els[tKey] || []).push(tEntry);
      }
    });
  }

  function updateLangToggleUI(lang) {
    var btn = document.querySelector(".lang-toggle");
    if (!btn) return;
    var opts = btn.querySelectorAll(".lang-opt");
    if (opts && opts.length >= 2) {
      opts.forEach(function (opt) {
        var optLang = opt.getAttribute("data-lang");
        opt.classList.toggle("is-active", optLang === lang);
      });
      btn.setAttribute(
        "aria-label",
        lang === "vi"
          ? "Chuyển sang Tiếng Anh (hiện là Tiếng Việt)"
          : "Switch to Vietnamese (currently English)"
      );
    } else {
      btn.textContent = lang === "vi" ? "EN" : "VN";
    }
  }

  function apply(lang) {
    Object.keys(els).forEach(function (key) {
      var value = lang === "vi" ? VI[key] : null;
      els[key].forEach(function (entry) {
        var text = value !== null ? value : entry.original;
        if (entry.isPlaceholder) {
          entry.el.placeholder = text;
        } else if (entry.isTitle) {
          entry.el.title = text;
        } else if (entry.asHtml) {
          entry.el.innerHTML = text;
        } else {
          entry.el.textContent = text;
        }
      });
    });
    document.documentElement.setAttribute("lang", lang);
    updateLangToggleUI(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* private mode — choice simply won't persist */
    }
    try {
      document.dispatchEvent(new CustomEvent("pf:langchange", { detail: { lang: lang } }));
    } catch (e) {}
  }

  function current() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "vi" ? "vi" : "en";
    } catch (e) {
      return "en";
    }
  }

  var isTransitioning = false;

  function switchLang(targetLang) {
    if (!targetLang) targetLang = current() === "vi" ? "en" : "vi";
    if (targetLang === current() && document.documentElement.getAttribute("lang") === targetLang) {
      return;
    }
    if (isTransitioning) return;

    var prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      apply(targetLang);
      return;
    }

    isTransitioning = true;
    document.body.classList.add("is-lang-transitioning");
    var scrollBefore = window.scrollY;

    setTimeout(function () {
      apply(targetLang);
      // Text length changes between EN and VI; keep the reader at the same
      // visual anchor (top of the section in view) instead of a raw pixel offset.
      requestAnimationFrame(function () {
        var active = document.querySelector("a[data-spy].is-active");
        if (active) {
          var target = document.getElementById(active.getAttribute("href").slice(1));
          if (target && Math.abs(window.scrollY - scrollBefore) > 4) {
            var rect = target.getBoundingClientRect();
            window.scrollBy(0, Math.round(rect.top) + 48);
          }
        }
        document.body.classList.remove("is-lang-transitioning");
        setTimeout(function () {
          isTransitioning = false;
        }, 120);
      });
    }, 120);
  }

  function init() {
    collect();
    var initialLang = current();
    try {
      var qLang = new URLSearchParams(window.location.search).get("lang");
      if (qLang === "vi" || qLang === "en") {
        initialLang = qLang;
      }
    } catch (e) {}
    apply(initialLang);
    var btn = document.querySelector(".lang-toggle");
    if (btn) {
        btn.addEventListener("click", function (e) {
          var targetOpt = e.target.closest("[data-lang]");
          var targetLang = targetOpt
            ? targetOpt.getAttribute("data-lang")
            : current() === "vi"
              ? "en"
              : "vi";
          switchLang(targetLang);
        });
      }
  }

    // both scripts are deferred → DOM is parsed, safe to run now
    init();

    return {
      apply: apply,
      current: current,
      switchLang: switchLang,
      VI: VI
    };
  }) ();
