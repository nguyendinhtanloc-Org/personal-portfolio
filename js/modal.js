/**
 * personal-portfolio — js/modal.js
 * Controls:
 *  1. Certificate Lightbox Modal (#cert-modal)
 *  2. Project Architecture Case Study Modal (#case-study-modal)
 *  3. Inline Résumé PDF Preview Modal (#resume-modal)
 *  4. Interactive Hero Pipeline SVG Nodes (.pipe-group[data-node])
 */
(function () {
  "use strict";

  var lastFocused = null;

  function getLang() {
    if (window.PF_I18N && typeof window.PF_I18N.current === "function") {
      return window.PF_I18N.current();
    }
    return document.documentElement.getAttribute("lang") === "vi" ? "vi" : "en";
  }

  function openDialog(modalEl, focusEl) {
    if (!modalEl) return;
    lastFocused = document.activeElement;
    modalEl.classList.add("is-active");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (focusEl && focusEl.focus) focusEl.focus();
  }

  function closeDialog(modalEl) {
    if (!modalEl || !modalEl.classList.contains("is-active")) return;
    modalEl.classList.remove("is-active");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
    lastFocused = null;
  }

  /* ---------- 1. Certificate Lightbox Modal ---------- */
  var certModal = document.getElementById("cert-modal");
  var certCloseBtn = document.getElementById("cert-modal-close");
  var certBackdrop = document.getElementById("cert-modal-backdrop");
  var certTriggers = document.querySelectorAll(".btn-cert-link[data-cert]");

  certTriggers.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var certSrc = btn.getAttribute("data-cert");
      if (certSrc && certModal) {
        var modalImg = certModal.querySelector(".cert-full-image");
        var modalLink = certModal.querySelector(".cert-modal-external");
        if (modalImg) modalImg.src = certSrc;
        if (modalLink) modalLink.href = certSrc;
      }
      openDialog(certModal, certCloseBtn);
    });
  });

  if (certCloseBtn) {
    certCloseBtn.addEventListener("click", function () {
      closeDialog(certModal);
    });
  }
  if (certBackdrop) {
    certBackdrop.addEventListener("click", function () {
      closeDialog(certModal);
    });
  }

  /* ---------- 2. Project Architecture Case Study Modal ---------- */
  var CASE_STUDIES = {
    p1: {
      cat: "Data Engineering · PropTech Data Lakehouse (Completed)",
      repo: "https://github.com/nguyendinhtanloc-Org/propmatch-engine",
      en: {
        title: "PropMatch Engine — Local PropTech Data Lakehouse",
        summary:
          "Solo 10-week production-grade local Data Lakehouse ($0 infra, 6 Docker containers) solving Vietnamese real-estate Entity Resolution (Chợ Tốt & Mogi), spatial price analytics, and robust Z-score/IQR risk scoring with Redpanda, Apache Iceberg (ACID/Time Travel), DuckDB Spatial, dbt-duckdb, Dagster, and GitHub Actions CI.",
        highlightsTitle: "Core Architectural Guarantees & Verified Results",
        highlights: [
          "Resilient Streaming & ACID Storage: Multi-stream ingestion via Redpanda (Kafka-compatible), MinIO Bucket Versioning + Host Cold Backup (./backups/raw/), and Apache Iceberg ACID / Time Travel tables.",
          "Zero False Merge & No Silent Loss: 3-Pass Union Blocking (recall = 1.0, dedup = 31.04%) + Dynamic Similarity (≥ 0.82) + NetworkX Graph Refinement achieves Precision = 100% (F1(H) = 0.7647, 0 hard violations); corrupt payloads route to DLQ and ambiguous clusters to Review Queue.",
          "Orchestrated & CI-Verified: Dagster Web UI asset lineage with concurrency locks, 66/66 pytest unit & integration tests, 20/20 dbt-duckdb spatial mart builds PASS, and 7.58s full E2E smoke test."
        ],
        tableTitle: "10-Week Engineering Verification Matrix",
        figuresTitle: "Dagster Global Asset Lineage (Production Local UI)",
        figures: [
          {
            src: "assets/images/projects/propmatch-dagster-lineage.jpg",
            alt: "PropMatch Engine Dagster Global Asset Lineage graph from Redpanda ingestion through Iceberg Silver/Gold to dbt spatial marts",
            caption: "Dagster Global Asset Lineage — orchestrating Redpanda ingestion, MinIO cold backup, Apache Iceberg Silver/Gold ER, Risk Scoring & dbt-duckdb spatial marts."
          }
        ],
        headers: ["Benchmark / Gate", "Result", "Verification Artifact"],
        rows: [
          ["Unit & Integration Suite", "66 / 66 pytest passed", "GitHub Actions CI + MinIO kill-tests"],
          ["dbt-duckdb Spatial Marts", "20 / 20 models & tests PASS", "DuckDB Spatial benchmark: 101.87 ms"],
          ["3-Pass Blocking & ER", "Recall = 1.0 · Precision = 100%", "F1(H) = 0.7647 · 0 hard violations in Gold"],
          ["Full E2E Smoke Test", "7.58 seconds ($0 Docker)", "Seed → Redpanda → Iceberg → Risk → Eval"],
          ["Architecture Docs", "8 ADRs (ADR-001 → ADR-008)", "Final Report + 4-level Ablation Study"]
        ],
        adrTitle: "Key Tech Trade-off · Why Redpanda + Apache Iceberg + Polars + DuckDB ($0) instead of Spark?",
        adrSummary:
          "For <1M real-estate listings (<50GB Parquet/Iceberg), a distributed JVM Spark cluster adds heavy memory overhead, 45–90s cold starts, and $150–$400/mo cloud cost without outperforming vectorized single-node execution.",
        adrPoints: [
          "Zero JVM Overhead: Polars (Rust Arrow), PyIceberg, and DuckDB Spatial execute vectorized queries in-process (101.87 ms spatial benchmark, 7.58s E2E smoke test).",
          "Production-Grade Semantics Locally: Redpanda (Kafka-compatible), MinIO S3 Versioning + Cold Backup, Apache Iceberg ACID/Time Travel, and Dagster mirror cloud production at $0."
        ]
      },
      vi: {
        title: "PropMatch Engine — Lakehouse hợp nhất & chấm điểm BĐS",
        summary:
          "Dự án cá nhân 10 tuần xây dựng Modern Data Lakehouse hoàn chỉnh (6 container Docker, chi phí $0) giải quyết 3 bài toán cốt lõi của dữ liệu BĐS Việt Nam (Chợ Tốt & Mogi): Entity Resolution (0% gộp nhầm), chấm điểm rủi ro giá Z-score/IQR và phân tích không gian địa lý với Redpanda, Apache Iceberg (ACID/Time Travel), DuckDB Spatial, dbt-duckdb, Dagster và GitHub Actions CI.",
        highlightsTitle: "Cam kết Kiến trúc & Kết quả Kiểm định Thực tế",
        highlights: [
          "Streaming & Lưu trữ chuẩn ACID: Thu thập đa luồng qua Redpanda (tương thích Kafka), chống mất dữ liệu Raw bằng MinIO Bucket Versioning + Host Cold Backup (./backups/raw/) và bảng Apache Iceberg hỗ trợ ACID / Time Travel.",
          "Zero False Merge & Không mất dữ liệu âm thầm: 3-Pass Union Blocking (recall = 1.0, dedup = 31.04%) + Dynamic Similarity (≥ 0.82) + NetworkX Graph Refinement đạt Precision = 100% (F1(H) = 0.7647, 0 hard violations); bản ghi lỗi vào DLQ, cụm nghi ngờ vào Review Queue.",
          "Điều phối & Kiểm thử CI: Dagster Web UI quản lý Asset Lineage + concurrency lock, pass 66/66 pytest, 20/20 dbt-duckdb spatial marts và Smoke Test E2E trọn vòng chỉ 7.58 giây."
        ],
        tableTitle: "Bảng Kết quả Kiểm định 10 Tuần",
        figuresTitle: "Giao diện Vận hành Thực tế (Dagster Global Asset Lineage)",
        figures: [
          {
            src: "assets/images/projects/propmatch-dagster-lineage.jpg",
            alt: "Biểu đồ Dagster Global Asset Lineage của PropMatch Engine từ Redpanda, MinIO, Apache Iceberg đến dbt-duckdb",
            caption: "Dagster Global Asset Lineage — điều phối xuyên suốt từ Redpanda ingestion, Cold Backup, Apache Iceberg Silver/Gold ER, Risk Scoring đến dbt-duckdb spatial marts."
          }
        ],
        headers: ["Hạng mục Kiểm định", "Kết quả đo đạc", "Bằng chứng / Ghi chú"],
        rows: [
          ["Unit & Integration Tests", "66 / 66 pytest passed", "GitHub Actions CI + MinIO kill-tests"],
          ["dbt-duckdb Spatial Marts", "20 / 20 models & tests PASS", "DuckDB Spatial benchmark: 101.87 ms"],
          ["3-Pass Blocking & ER", "Recall = 1.0 · Precision = 100%", "F1(H) = 0.7647 · 0 hard violations tại Gold"],
          ["Smoke Test E2E trọn vòng", "7.58 giây ($0 Docker)", "Seed → Redpanda → Iceberg → Risk → Eval"],
          ["Tài liệu Kiến trúc", "8 ADRs (ADR-001 → ADR-008)", "Final Report + Ablation Study 4 mức"]
        ],
        adrTitle: "Quyết định Chọn Công nghệ · Vì sao chọn Redpanda + Iceberg + Polars + DuckDB ($0) thay vì Spark?",
        adrSummary:
          "Với quy mô dưới 1 triệu tin đăng (<50GB Parquet/Iceberg), cụm Spark phân tán (JVM) gây tốn RAM, khởi động chậm (45–90s) và tốn $150–$400/tháng mà không nhanh hơn xử lý vector hóa in-process.",
        adrPoints: [
          "Loại bỏ JVM Overhead: Polars (Rust Arrow), PyIceberg và DuckDB Spatial thực thi in-process (benchmark không gian 101.87 ms, toàn bộ Smoke Test E2E 7.58 giây).",
          "Chuẩn Production ngay trên Local: Redpanda (Kafka API), MinIO Versioning + Cold Backup, Apache Iceberg ACID/Time Travel và Dagster tái hiện đầy đủ kiến trúc doanh nghiệp với chi phí $0."
        ]
      }
    },
    p4: {
      cat: "Data Engineering · AWS Serverless Iceberg (Completed)",
      repo: "https://github.com/nguyendinhtanloc-Org/aws-workshop",
      en: {
        title: "GHN Logistics Serverless Lakehouse (Apache Iceberg)",
        summary:
          "Owned Module 03 (Data Lakehouse Core & Apache Iceberg) in a 5-member AWS Workshop building a real-time Giao Hàng Nhanh (GHN) analytics platform. Upgraded to a Multi-Shop Star Schema with 3 zero-PII Gold SLA marts, 60-day backfill, and pure serverless SQL MERGE INTO on Trino 435 / Amazon Athena v3.",
        highlightsTitle: "Core Lakehouse Ownership & Verification",
        highlights: [
          "Medallion Iceberg & Star Schema: Authored DDL/DML for bronze_staging.normalized_orders, append-only silver order_events, Two-Level State Machine silver orders, master data dimensions, and 3 zero-PII Gold SLA marts (delivery_kpis, shop_daily_kpis, route_kpis).",
          "Strict Idempotency & 60-Day Backfill: Verified via verify_webhook_replay.py (rows=1 under duplicate webhooks beyond SQS 5-min dedup) plus 60-day multi-shop backfill and 20 automated tests (18 projection + 2 CDK stack).",
          "Automated IaC & Maintenance: Built AWS CDK AnalyticsStack (Glue Data Catalog, Athena v3 Workgroup, hourly LakehouseCurationStateMachine at :15, and daily 02:00 ICT LakehouseMaintenanceStateMachine running OPTIMIZE BIN_PACK & VACUUM)."
        ],
        tableTitle: "Local Docker Mirror vs. AWS CDK Production Stack",
        headers: ["Component", "Local Dev (Docker)", "AWS Production (CDK AnalyticsStack)"],
        rows: [
          ["Object Storage", "MinIO (warehouse, ghn-analytics-bronze)", "Amazon S3 (CuratedBucket + AthenaResultsBucket)"],
          ["Table Catalog", "Iceberg REST Catalog (:8181)", "AWS Glue Data Catalog (ghn_analytics, bronze_staging)"],
          ["SQL Compute Engine", "Trino 435 (:8080, Athena v3 syntax parity)", "Amazon Athena Engine v3 Workgroup (ghn-analytics)"],
          ["Gold SLA Marts", "delivery_kpis · shop_daily_kpis · route_kpis", "Zero-PII Star Schema + QuickSight BI kit"],
          ["Automated Tests", "pytest (18 projection + 2 CDK tests)", "20 / 20 passed · 60-day backfill verified"]
        ],
        adrTitle: "Architecture Trade-off (ADR 003 & 005) · Why Serverless Athena v3 + Iceberg over Glue PySpark / Redshift?",
        adrSummary:
          "For event-driven logistics analytics with moderate hourly volume, running Glue PySpark DPUs or provisioned Redshift clusters creates idle compute burn and slow JVM startup.",
        adrPoints: [
          "Pay-Per-Query Serverless SQL: Athena Engine v3 executes native Iceberg MERGE INTO, OPTIMIZE BIN_PACK, and VACUUM with zero cluster provisioning.",
          "100% Local-Cloud Syntax Parity: Trino 435 shares the same SQL engine foundation as Athena v3, allowing full offline unit & integration testing at $0 cost."
        ]
      },
      vi: {
        title: "GHN Logistics Serverless Lakehouse (Apache Iceberg)",
        summary:
          "Phụ trách Module 03 (Data Lakehouse Core & Apache Iceberg) trong dự án nhóm 5 thành viên AWS Workshop xây dựng nền tảng phân tích vận đơn Giao Hàng Nhanh (GHN). Đã hoàn thiện nâng cấp Multi-Shop Star Schema với 3 bảng Gold SLA (0 PII), 60-day backfill và Serverless SQL MERGE INTO trên Trino 435 / Amazon Athena v3.",
        highlightsTitle: "Phạm vi Phụ trách & Kết quả Kiểm định",
        highlights: [
          "Medallion Iceberg & Star Schema: Xây dựng DDL/DML cho bronze_staging, bảng lịch sử bất biến order_events, bảng trạng thái orders (Two-Level State Machine), bảng chiều master data và 3 bảng Gold SLA không chứa PII (delivery_kpis, shop_daily_kpis, route_kpis).",
          "Idempotency & 60-Day Backfill: Kiểm chứng qua verify_webhook_replay.py (giữ đúng rows=1 dù bắn lặp webhook vượt cửa sổ dedup 5 phút của SQS), chạy nạp bù 60 ngày đa cửa hàng và pass 20 unit/CDK tests (18 projection + 2 CDK stack).",
          "Tự động hóa Hạ tầng IaC & Bảo trì: Xây dựng AWS CDK AnalyticsStack gồm Glue Data Catalog, Athena v3 Workgroup và 2 Step Functions (Curation mỗi giờ lúc :15 và Maintenance chạy OPTIMIZE BIN_PACK & VACUUM lúc 02:00 ICT)."
        ],
        tableTitle: "Đối chiếu Môi trường Local (Docker) & AWS CDK",
        headers: ["Thành phần", "Môi trường Local (Docker)", "Hạ tầng AWS (CDK AnalyticsStack)"],
        rows: [
          ["Lưu trữ Object", "MinIO (warehouse, ghn-analytics-bronze)", "Amazon S3 (CuratedBucket + AthenaResultsBucket)"],
          ["Metadata Catalog", "Iceberg REST Catalog (:8181)", "AWS Glue Data Catalog (ghn_analytics, bronze_staging)"],
          ["SQL Compute Engine", "Trino 435 (:8080, khớp cú pháp Athena v3)", "Amazon Athena Engine v3 Workgroup (ghn-analytics)"],
          ["Tầng Gold SLA Marts", "delivery_kpis · shop_daily_kpis · route_kpis", "Star Schema 0 PII + bộ truy vấn QuickSight BI"],
          ["Kiểm thử tự động", "pytest (18 projection + 2 CDK tests)", "20 / 20 passed · kiểm chứng 60-day backfill"]
        ],
        adrTitle: "Quyết định Kiến trúc (ADR 003 & 005) · Vì sao chọn Serverless Athena v3 + Iceberg thay vì Glue PySpark / Redshift?",
        adrSummary:
          "Với lưu lượng vận đơn cập nhật theo giờ, việc duy trì cụm AWS Glue PySpark hoặc Redshift tốn chi phí chờ (idle cost) và thời gian khởi động JVM lâu.",
        adrPoints: [
          "Serverless SQL trả tiền theo lượng quét: Athena Engine v3 thực thi trực tiếp Iceberg MERGE INTO, OPTIMIZE BIN_PACK và VACUUM mà không cần cấp phát cluster.",
          "Đồng nhất 100% giữa Local và Cloud: Trino 435 cùng nền tảng SQL với Athena v3, cho phép kiểm thử đầy đủ offline với chi phí $0."
        ]
      }
    },
    p3: {
      cat: "Computer Vision · Active Learning (Completed)",
      repo: "https://github.com/nguyendinhtanloc-Org/metadata-stratified-active-learning",
      en: {
        title: "Metadata-Stratified Active Learning (BDD100K)",
        summary:
          "Specialized Data Engineering capstone at HCMUTE (Advisor: Dr. Nguyen Thanh Tuan). Solves Batch Diversity Collapse in autonomous-driving object detection by combining box-level uncertainty filtering with 3D physical metadata stratification across weather, scene, and timeofday.",
        highlightsTitle: "3-Stage Sampling Pipeline & Ablation Proof",
        highlights: [
          "Stage 1 — Hybrid Top-K Uncertainty Filtering: isolates high-uncertainty candidate frames from unlabeled BDD100K pool using box confidence and class entropy.",
          "Stage 2 — Square-Root Frequency Quota (w_k ∝ √N_k): outperforms 5 ablation modes on seed 42 with highest entropy (5.1261 bits, +39.8%) and best adverse_weather mAP50 (0.334).",
          "Stage 3 — Capacity-Constrained 3D IPF / Sinkhorn: enforces simultaneous 3D marginal constraints with L1 ≤ 4 (vs. L1 = 122–276 for Inverse/Equal quotas that exceed rare-stratum capacity)."
        ],
        tableTitle: "BDD100K Benchmark (3 Seeds: 42, 123, 456 · 2,000 Fixed Test Images)",
        figuresTitle: "Experimental Charts (3 Seeds & Quota Ablation)",
        figures: [
          {
            src: "assets/images/projects/bdd100k-entropy-by-round.png",
            alt: "Batch Shannon entropy by Active Learning round: Baseline vs Stratified across 3 seeds",
            caption: "Fig 1. Batch Entropy across AL rounds — Baseline collapses to 3.70 bits while Stratified reaches 5.20 bits (p = 0.00076)."
          },
          {
            src: "assets/images/projects/bdd100k-quota-l1.png",
            alt: "Quota L1 marginal error across weather, scene, and timeofday: Equal vs Inverse vs Sqrt",
            caption: "Fig 2. Capacity-Constrained 3D IPF L1 error — Sqrt keeps L1 ≤ 4 vs. 122–276 for Equal/Inverse."
          }
        ],
        headers: ["Metric", "Baseline (Uncertainty)", "Stratified (Ours)", "Statistical Proof / Note"],
        rows: [
          ["Batch Entropy (Round 1)", "3.8366 ± 0.0353 bits", "5.2031 ± 0.0494 bits", "t = 36.26, p = 0.00076 (d = 20.93)"],
          ["Batch Entropy (Round 2)", "3.7010 ± 0.0909 bits", "5.0640 ± 0.0605 bits", "t = 16.82, p = 0.00352 (d = 9.71)"],
          ["adverse_weather mAP50", "0.3223 ± 0.0055", "0.3430 ± 0.0147", "+2.08% gain across all 3 seeds"],
          ["Overall mAP50 (Round 2)", "0.3775 ± 0.0009", "0.3655 ± 0.0062", "-0.0120 rare-domain safety trade-off"],
          ["Overall mAP50-95 (Round 2)", "0.2026 ± 0.0019", "0.1958 ± 0.0043", "-0.0068 (-3.4%) strict-IoU trade-off"],
          ["Automated Test Suite", "pytest test/ -v", "35 / 35 passed", "Entropy, quota & L1 regression verified"]
        ],
        adrTitle: "Design Decision · Why Square-Root Quota + Capacity-Constrained 3D IPF?",
        adrSummary:
          "Pure uncertainty sampling selects visually similar daytime frames, starving rare safety-critical slices like adverse weather and night driving.",
        adrPoints: [
          "Why Square-Root Quota (w_k ∝ √N_k)? Across 5 ablation modes, Inverse/Equal quotas exceed rare-cell pool capacity (spiking L1 error to 122–276), while Proportional starves rare slices. Sqrt is the Pareto optimum (L1 ≤ 4).",
          "Why Capacity-Constrained 3D IPF / Sinkhorn? Stratifying each axis independently breaks joint marginals; capacity-clamped IPF balances (weather, scene, timeofday) simultaneously while respecting real pool limits.",
          "Honest Trade-off: Deliberately trades -1.2% overall mAP50 on abundant clear-daytime frames to gain +2.08% mAP50 on safety-critical adverse_weather."
        ]
      },
      vi: {
        title: "Active Learning phân tầng theo Metadata (BDD100K)",
        summary:
          "Tiểu luận chuyên ngành Kỹ thuật Dữ liệu tại HCMUTE (GVHD: TS. Nguyễn Thanh Tuấn). Khắc phục hiện tượng Sụp đổ độ đa dạng (Batch Diversity Collapse) cho phát hiện vật thể xe tự hành bằng phân tầng đa chiều theo Metadata vật lý (weather, scene, timeofday) kết hợp YOLOv8n.",
        highlightsTitle: "Quy trình Chọn mẫu 3 Giai đoạn & Kiểm định Ablation",
        highlights: [
          "Giai đoạn 1 — Lọc khó đa tầng (Hybrid Top-K Filtering): Chọn tập ứng viên có độ bất định bounding-box và entropy phân phối lớp cao nhất.",
          "Giai đoạn 2 — Phân bổ Quota Căn bậc hai tần suất (w_k ∝ √N_k): Dẫn đầu 5 cấu hình ablation (seed 42) với entropy cao nhất (5.1261 bits, +39.8%) và mAP50 miền adverse_weather cao nhất (0.334).",
          "Giai đoạn 3 — Cân bằng biên 3 chiều IPF / Sinkhorn có giới hạn sức chứa: Đạt sai số biên L1 ≤ 4 (so với L1 = 122–276 ở Inverse/Equal do vượt sức chứa stratum hiếm)."
        ],
        tableTitle: "Kết quả Thực nghiệm BDD100K (3 Seeds: 42, 123, 456 · 2.000 ảnh Test cố định)",
        figuresTitle: "Biểu đồ Kết quả Thực nghiệm (3 Seeds & Ablation Quota)",
        figures: [
          {
            src: "assets/images/projects/bdd100k-entropy-by-round.png",
            alt: "Biểu đồ Entropy batch theo vòng Active Learning giữa Baseline và Stratified qua 3 seeds",
            caption: "Hình 1. Entropy theo vòng AL — Baseline sụp đổ xuống 3.70 bits trong khi Stratified đạt 5.20 bits (p = 0.00076)."
          },
          {
            src: "assets/images/projects/bdd100k-quota-l1.png",
            alt: "Biểu đồ sai số biên L1 theo trường weather, scene, timeofday giữa Equal, Inverse và Sqrt",
            caption: "Hình 2. Sai số biên 3 chiều IPF/Sinkhorn — cấu hình Sqrt đạt L1 ≤ 4 so với 122–276 ở Equal/Inverse."
          }
        ],
        headers: ["Chỉ số thực nghiệm", "Baseline (Uncertainty)", "Stratified (Đề xuất)", "Kiểm định thống kê / Ghi chú"],
        rows: [
          ["Entropy Batch Round 1", "3.8366 ± 0.0353 bits", "5.2031 ± 0.0494 bits", "t = 36.26, p = 0.00076 (d = 20.93)"],
          ["Entropy Batch Round 2", "3.7010 ± 0.0909 bits", "5.0640 ± 0.0605 bits", "t = 16.82, p = 0.00352 (d = 9.71)"],
          ["adverse_weather mAP50", "0.3223 ± 0.0055", "0.3430 ± 0.0147", "+2.08% vượt Baseline ở cả 3 seeds"],
          ["Overall mAP50 (Round 2)", "0.3775 ± 0.0009", "0.3655 ± 0.0062", "-0.0120 (Đánh đổi an toàn miền hiếm)"],
          ["Overall mAP50-95 (Round 2)", "0.2026 ± 0.0019", "0.1958 ± 0.0043", "-0.0068 (-3.4% trên IoU khắt khe)"],
          ["Kiểm thử tự động", "pytest test/ -v", "35 / 35 passed", "Kiểm định Shannon entropy & sai số L1"]
        ],
        adrTitle: "Quyết định Thiết kế · Vì sao chọn Quota Căn bậc hai + IPF / Sinkhorn 3 chiều?",
        adrSummary:
          "Chọn mẫu chỉ dựa trên độ bất định (Uncertainty) sẽ gom toàn ảnh ban ngày quen thuộc, bỏ đói các miền hiếm nguy hiểm như mưa tuyết và ban đêm.",
        adrPoints: [
          "Vì sao dùng Quota Căn bậc hai (w_k ∝ √N_k)? Trong ablation 5 cấu hình, Inverse/Equal vượt sức chứa tầng hiếm làm sai số L1 vọt lên 122–276, còn chia tỷ lệ tự nhiên bỏ sót thời tiết xấu — Sqrt đạt điểm tối ưu Pareto (L1 ≤ 4).",
          "Vì sao dùng IPF / Sinkhorn 3 chiều có chặn sức chứa? Phân tầng rời từng trục sẽ làm lệch biên 2 trục còn lại; IPF có chặn trần cell cân bằng đồng thời (weather, scene, timeofday) sát thực tế.",
          "Đánh đổi minh bạch: Chấp nhận giảm nhẹ -1.2% Overall mAP50 trên miền phổ biến để tăng +2.08% mAP50 trên miền an toàn trọng yếu adverse_weather."
        ]
      }
    },
    adr1: {
      cat: "ADR-01 · PropMatch Engine Lakehouse",
      repo: "https://github.com/nguyendinhtanloc-Org/propmatch-engine",
      en: {
        title: "Why MinIO + Polars + DuckDB Spatial ($0) instead of a Spark Cluster",
        summary:
          "For datasets under 1 million real-estate listings (<50GB Parquet), a distributed JVM Spark cluster introduces heavy memory overhead, slow startup, and cloud costs without throughput benefits over vectorized single-node execution.",
        highlightsTitle: "Engineering Trade-off Analysis",
        highlights: [
          "Zero JVM Overhead: Polars (Rust Arrow engine) + DuckDB Spatial execute vectorized columnar queries in-process inside a single Docker container.",
          "True Compute-Storage Separation: MinIO serves S3-compatible buckets locally; switching to AWS S3 in production only changes environment variables.",
          "Deterministic Replay: Immutable Raw HTML/JSON + SHA-256 hashes allow rebuilding Silver & Gold GeoParquet tables from scratch in 15–20 minutes."
        ],
        tableTitle: "Stack Comparison (<1M Listings Workload)",
        headers: ["Dimension", "Spark + Cloud Warehouse", "MinIO + Polars + DuckDB Spatial"],
        rows: [
          ["Infrastructure Cost", "$150–$400 / month", "$0 (Local Docker Compose)"],
          ["Cold Start / ETL Spin-up", "45–90 seconds (JVM / YARN)", "< 1.5 seconds (In-process)"],
          ["Spatial Join Engine", "Sedona / Custom UDFs", "Native DuckDB Spatial + OGC GeoParquet"],
          ["Transformation & Tests", "External dbt adapter", "In-process dbt-duckdb + pytest"]
        ]
      },
      vi: {
        title: "Vì sao chọn MinIO + Polars + DuckDB Spatial ($0) thay vì cụm Spark?",
        summary:
          "Với quy mô dưới 1 triệu tin đăng bất động sản (<50GB Parquet), việc dựng cụm Spark phân tán (JVM) gây tốn RAM, khởi động chậm và đội chi phí cloud mà không nhanh hơn xử lý vector hoá in-process trên single-node.",
        highlightsTitle: "Phân tích Đánh đổi Kỹ thuật (Trade-offs)",
        highlights: [
          "Loại bỏ JVM Overhead: Polars (Rust Arrow) + DuckDB Spatial thực thi truy vấn cột vector hoá trực tiếp trong tiến trình container ETL.",
          "Tách rời Compute & Storage chuẩn S3: MinIO đóng vai trò Object Storage cục bộ; khi lên AWS S3 thật chỉ cần đổi biến môi trường.",
          "Replay Tái lập 100%: Tầng Raw lưu HTML/JSON bất biến kèm mã băm SHA-256, cho phép chạy lại toàn bộ Silver & Gold GeoParquet trong 15–20 phút."
        ],
        tableTitle: "So sánh Kiến trúc (Quy mô <1 Triệu Tin đăng)",
        headers: ["Tiêu chí", "Cụm Spark + Cloud Warehouse", "MinIO + Polars + DuckDB Spatial"],
        rows: [
          ["Chi phí Hạ tầng", "$150–$400 / tháng", "$0 (Local Docker Compose)"],
          ["Thời gian Khởi động Job", "45–90 giây (JVM / Cluster)", "< 1.5 giây (In-process)"],
          ["Xử lý Không gian Địa lý", "Apache Sedona / UDF phức tạp", "DuckDB Spatial + chuẩn OGC GeoParquet"],
          ["Kiểm thử & Biến đổi", "Cần cluster đang chạy", "dbt-duckdb + pytest chạy cục bộ"]
        ]
      }
    },
    adr2: {
      cat: "ADR-02 · Computer Vision Active Learning",
      repo: "https://github.com/nguyendinhtanloc-Org/metadata-stratified-active-learning",
      en: {
        title: "Preventing Batch Diversity Collapse with 3D IPF / Sinkhorn",
        summary:
          "In autonomous driving (BDD100K), pure uncertainty sampling selects visually similar daytime frames, starving rare safety-critical slices like adverse weather and night driving.",
        highlightsTitle: "Mathematical Design Choices",
        highlights: [
          "Why Square-Root Quota (w_k ∝ √N_k)? Uniform allocation over-samples tiny noisy slices, while proportional allocation ignores rare weather. Square-root weighting is the Pareto midpoint.",
          "Why 3D IPF / Sinkhorn? Stratifying independently on weather, scene, or timeofday breaks joint marginals. IPF converges to a 3D contingency tensor with L1 marginal error ≈ 0.",
          "Verified Statistical Significance: Paired t-test across 3 seeds confirms batch entropy jump from 3.84 to 5.20 bits (p = 0.00076) and +2.08% mAP50 on adverse_weather."
        ],
        tableTitle: "Ablation & Design Summary",
        headers: ["Component", "Failure Mode Without It", "Guarantee With It"],
        rows: [
          ["Hybrid Top-K Filter", "Random easy frames enter batch", "Only informative high-uncertainty candidates"],
          ["Square-Root Quota", "Rare weather starved or over-duplicated", "Balanced rare-slice representation"],
          ["3D IPF / Sinkhorn", "Single-axis drift across 3 metadata axes", "Simultaneous 3D marginal balance (L1 ≈ 0)"]
        ]
      },
      vi: {
        title: "Chống sụp đổ độ đa dạng trên BDD100K bằng IPF / Sinkhorn 3 chiều",
        summary:
          "Trong bài toán phát hiện vật thể xe tự hành (BDD100K), chọn mẫu chỉ dựa vào độ bất định (Uncertainty) sẽ gom toàn ảnh ban ngày quen thuộc, bỏ đói các miền hiếm nguy hiểm như mưa tuyết và ban đêm.",
        highlightsTitle: "Quyết định Thiết kế Toán học",
        highlights: [
          "Vì sao dùng Quota Căn bậc hai (w_k ∝ √N_k)? Chia đều sẽ lấy quá nhiều nhiễu ở lát cắt siêu nhỏ, còn chia theo tỷ lệ tự nhiên sẽ bỏ sót thời tiết xấu. Căn bậc hai là điểm cân bằng Pareto.",
          "Vì sao dùng IPF / Sinkhorn 3 chiều? Phân tầng rời rạc từng trục sẽ làm lệch biên hai trục còn lại. IPF hội tụ đồng thời trên cả 3 trục (weather, scene, timeofday) với sai số L1 ≈ 0.",
          "Kiểm định Thống kê Chặt chẽ: Kiểm định Paired t-test qua 3 seeds chứng minh entropy tăng từ 3.84 lên 5.20 bits (p = 0.00076) và tăng +2.08% mAP50 trên miền adverse_weather."
        ],
        tableTitle: "Tóm tắt Vai trò Từng Thành phần",
        headers: ["Thành phần", "Rủi ro nếu thiếu", "Đảm bảo đạt được"],
        rows: [
          ["Lọc khó Hybrid Top-K", "Chọn nhầm các ảnh dễ, ít thông tin", "Chỉ giữ ứng viên có độ bất định cao"],
          ["Quota Căn bậc hai", "Bỏ đói miền hiếm hoặc lặp ảnh", "Tăng độ phủ miền hiếm có kiểm soát"],
          ["IPF / Sinkhorn 3D", "Lệch phân phối đồng thời 3 trục", "Cân bằng biên đa chiều (sai số L1 ≈ 0)"]
        ]
      }
    },
    adr3: {
      cat: "JTE-26 · Peer-Reviewed Journal Paper",
      repo: "https://jte.edu.vn/index.php/jte/article/view/2148",
      en: {
        title: "Application of Comics Generation Techniques in Visualizing Vietnamese Folk Tales",
        summary:
          "Co-authored peer-reviewed paper published in the Journal of Technical Education Science (JTE, HCMUTE) on August 25, 2026 (DOI: 10.54644/jte.2026.2148) with Advisor M.Sc. Le Minh Tan.",
        highlightsTitle: "Research Contributions",
        highlights: [
          "Structured Narrative-to-Panel Pipeline: Decomposes traditional Vietnamese folk-tale scripts into scene descriptions, character prompts, and panel layouts.",
          "Visual Consistency & Cultural Fidelity: Maintains character identity and traditional costume/setting coherence across multi-panel comic sequences.",
          "Peer-Reviewed Publication: Completed end-to-end literature review, experimental evaluation, manuscript revision, and formal publication in JTE."
        ],
        tableTitle: "Publication Metadata",
        headers: ["Field", "Details"],
        rows: [
          ["Title", "Application of Comics Generation Techniques in the Visualization of Vietnamese Folk Tales"],
          ["Authors", "Minh Tan Le, Dinh Tan Loc Nguyen"],
          ["Journal", "Journal of Technical Education Science (JTE — HCMUTE)"],
          ["DOI / Date", "10.54644/jte.2026.2148 · Published Aug 25, 2026"]
        ]
      },
      vi: {
        title: "Ứng dụng kỹ thuật sinh truyện tranh trong trực quan hóa truyện dân gian Việt Nam",
        summary:
          "Đồng tác giả bài báo nghiên cứu khoa học được phản biện và xuất bản chính thức trên Tạp chí Giáo dục Kỹ thuật (JTE — HCMUTE) ngày 25/08/2026 (DOI: 10.54644/jte.2026.2148) cùng GVHD ThS. Lê Minh Tân.",
        highlightsTitle: "Đóng góp Nghiên cứu Chính",
        highlights: [
          "Pipeline Chuyển đổi Cốt truyện sang Khung tranh: Phân rã văn bản truyện dân gian Việt Nam thành kịch bản phân cảnh, mô tả nhân vật và bố cục khung truyện.",
          "Tính Nhất quán Hình ảnh & Bản sắc Văn hoá: Duy trì đồng nhất diện mạo nhân vật, trang phục và bối cảnh truyền thống xuyên suốt chuỗi khung tranh.",
          "Công bố Khoa học Chính thức: Hoàn thành toàn bộ quy trình thực nghiệm, đối chiếu kết quả, chỉnh sửa theo phản biện và xuất bản trên tạp chí JTE."
        ],
        tableTitle: "Thông tin Công bố Khoa học",
        headers: ["Danh mục", "Chi tiết"],
        rows: [
          ["Tên bài báo", "Application of Comics Generation Techniques in the Visualization of Vietnamese Folk Tales"],
          ["Tác giả", "Minh Tan Le, Dinh Tan Loc Nguyen (Nguyễn Đình Tấn Lộc)"],
          ["Tạp chí", "Journal of Technical Education Science (JTE — HCMUTE)"],
          ["DOI / Ngày xuất bản", "10.54644/jte.2026.2148 · 25/08/2026"]
        ]
      }
    },
    shortcuts: {
      cat: "Keyboard Navigation · Power User",
      repo: null,
      en: {
        title: "Keyboard Shortcuts & Deep-Link Reference",
        summary:
          "Navigate the entire portfolio without touching the mouse. Single-key shortcuts work anywhere outside text inputs.",
        highlightsTitle: "Power-User Tips & Shareable URLs",
        highlights: [
          "Interactive Shell inside ⌘K: open Command Palette and type >help, >whoami, >stack, >projects, >paper, or >contact.",
          "Shareable Deep-Links: append ?case=p1, ?case=p3, ?case=adr1, ?filter=de, or ?lang=vi to link directly to any view.",
          "Zero-distraction reading: press Esc at any time to dismiss active dialogs or Command Palette."
        ],
        tableTitle: "Global Keyboard Shortcuts",
        headers: ["Key", "Action"],
        rows: [
          ["⌘K / Ctrl+K", "Open / close Command Palette & >shell"],
          ["T", "Toggle Light / Dark theme (circular transition)"],
          ["L", "Switch language (English ↔ Tiếng Việt)"],
          ["R", "Preview Résumé PDF inline"],
          ["C", "Copy 30-second recruiter summary to clipboard"],
          ["V", "Download vCard (.vcf) contact file"],
          ["P", "Print clean A4 executive profile"],
          ["?", "Open this keyboard shortcuts reference"],
          ["Esc", "Close active modal or Command Palette"]
        ]
      },
      vi: {
        title: "Bảng Phím Tắt & Liên Kết Trực Tiếp",
        summary:
          "Điều khiển toàn bộ hồ sơ nhanh chóng bằng bàn phím. Các phím tắt đơn hoạt động ở mọi nơi khi bạn không gõ trong ô nhập liệu.",
        highlightsTitle: "Mẹo Nâng Cao & Deep-Link Chia Sẻ",
        highlights: [
          "Chế độ Shell trong ⌘K: Mở bảng lệnh và gõ >help, >whoami, >stack, >projects, >paper hoặc >contact.",
          "URL Chia sẻ trực tiếp: Thêm ?case=p1, ?case=p3, ?case=adr1, ?filter=de hoặc ?lang=vi để dẫn thẳng tới đúng nội dung.",
          "Thoát nhanh: Nhấn phím Esc bất kỳ lúc nào để đóng hộp thoại hoặc bảng lệnh đang mở."
        ],
        tableTitle: "Danh sách Phím tắt Toàn cục",
        headers: ["Phím tắt", "Tác vụ thực hiện"],
        rows: [
          ["⌘K / Ctrl+K", "Mở / đóng Bảng lệnh nhanh & chế độ >shell"],
          ["T", "Chuyển đổi giao diện Sáng / Tối"],
          ["L", "Chuyển đổi ngôn ngữ (Tiếng Việt ↔ Tiếng Anh)"],
          ["R", "Xem trước hồ sơ Résumé PDF ngay trên trang"],
          ["C", "Sao chép bản tóm tắt hồ sơ 30s cho nhà tuyển dụng"],
          ["V", "Tải thẻ danh bạ điện thoại (.vcf)"],
          ["P", "In hồ sơ tóm tắt chuẩn trang A4"],
          ["?", "Mở bảng tra cứu phím tắt này"],
          ["Esc", "Đóng hộp thoại đang mở"]
        ]
      }
    }
  };

  var csModal = document.getElementById("case-study-modal");
  var csClose = document.getElementById("case-study-close");
  var csBackdrop = document.getElementById("case-study-backdrop");
  var csCat = document.getElementById("case-study-cat");
  var csTitle = document.getElementById("case-study-title");
  var csBody = document.getElementById("case-study-body");
  var csRepoLink = document.getElementById("case-study-repo-link");
  var csShareBtn = document.getElementById("case-study-share-btn");
  var activeCaseKey = null;

  function renderCaseStudy(key) {
    var data = CASE_STUDIES[key];
    if (!data || !csBody) return;
    var lang = getLang();
    var content = data[lang] || data.en;

    if (csCat) csCat.textContent = data.cat;
    if (csTitle) csTitle.textContent = content.title;
    if (csRepoLink) {
      csRepoLink.href = data.repo || "#";
      csRepoLink.style.display = data.repo ? "" : "none";
    }
    if (csShareBtn) {
      csShareBtn.style.display = key === "shortcuts" ? "none" : "";
    }

    csBody.innerHTML = "";

    var summaryP = document.createElement("p");
    summaryP.className = "cs-summary";
    summaryP.textContent = content.summary;
    csBody.appendChild(summaryP);

    var hTitle = document.createElement("h4");
    hTitle.className = "cs-subhead";
    hTitle.textContent = content.highlightsTitle;
    csBody.appendChild(hTitle);

    var ul = document.createElement("ul");
    ul.className = "cs-list";
    content.highlights.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
    csBody.appendChild(ul);

    var tTitle = document.createElement("h4");
    tTitle.className = "cs-subhead";
    tTitle.textContent = content.tableTitle;
    csBody.appendChild(tTitle);

    var tableWrap = document.createElement("div");
    tableWrap.className = "cs-table-wrap";
    var table = document.createElement("table");
    table.className = "cs-table";

    var thead = document.createElement("thead");
    var headTr = document.createElement("tr");
    content.headers.forEach(function (h) {
      var th = document.createElement("th");
      th.textContent = h;
      headTr.appendChild(th);
    });
    thead.appendChild(headTr);
    table.appendChild(thead);

    var tbody = document.createElement("tbody");
    content.rows.forEach(function (row) {
      var tr = document.createElement("tr");
      row.forEach(function (cell) {
        var td = document.createElement("td");
        td.textContent = cell;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    tableWrap.appendChild(table);
    csBody.appendChild(tableWrap);

    if (content.figures && content.figures.length) {
      if (content.figuresTitle) {
        var fTitle = document.createElement("h4");
        fTitle.className = "cs-subhead";
        fTitle.textContent = content.figuresTitle;
        csBody.appendChild(fTitle);
      }
      var figGrid = document.createElement("div");
      figGrid.className = "cs-figures-grid" + (content.figures.length === 1 ? " is-single" : "");
      content.figures.forEach(function (fig) {
        var figure = document.createElement("figure");
        figure.className = "cs-figure";
        var link = document.createElement("a");
        link.href = fig.src;
        link.target = "_blank";
        link.rel = "noopener";
        var img = document.createElement("img");
        img.src = fig.src;
        img.alt = fig.alt || "";
        img.loading = "lazy";
        img.decoding = "async";
        img.className = "cs-figure-img";
        link.appendChild(img);
        figure.appendChild(link);
        if (fig.caption) {
          var cap = document.createElement("figcaption");
          cap.className = "cs-figure-cap";
          cap.textContent = fig.caption;
          figure.appendChild(cap);
        }
        figGrid.appendChild(figure);
      });
      csBody.appendChild(figGrid);
    }

    if (content.adrTitle) {
      var adrHeading = document.createElement("h4");
      adrHeading.className = "cs-subhead";
      adrHeading.textContent = content.adrTitle;
      csBody.appendChild(adrHeading);

      if (content.adrSummary) {
        var adrP = document.createElement("p");
        adrP.className = "cs-summary";
        adrP.textContent = content.adrSummary;
        csBody.appendChild(adrP);
      }

      if (content.adrPoints && content.adrPoints.length) {
        var adrUl = document.createElement("ul");
        adrUl.className = "cs-list";
        content.adrPoints.forEach(function (pt) {
          var li = document.createElement("li");
          li.textContent = pt;
          adrUl.appendChild(li);
        });
        csBody.appendChild(adrUl);
      }
    }
  }

  function openCaseModal(key) {
    if (!CASE_STUDIES[key]) return;
    activeCaseKey = key;
    renderCaseStudy(key);
    openDialog(csModal, csClose);
  }
  window.PF_OPEN_CASE = openCaseModal;

  document.querySelectorAll(".btn-case-study[data-case], .adr-item[data-case], .footer-kbd-hint[data-case]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openCaseModal(btn.getAttribute("data-case"));
    });
  });

  if (csShareBtn) {
    csShareBtn.addEventListener("click", function () {
      if (!activeCaseKey) return;
      var shareUrl = window.location.origin + window.location.pathname + "?case=" + encodeURIComponent(activeCaseKey);
      var lang = getLang();
      function notifyShare() {
        if (window.PF_TOAST && typeof window.PF_TOAST.show === "function") {
          window.PF_TOAST.show(
            lang === "vi"
              ? "Đã sao chép link trực tiếp vào clipboard"
              : "Copied direct link to clipboard"
          );
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(notifyShare).catch(notifyShare);
      } else {
        var ta = document.createElement("textarea");
        ta.value = shareUrl;
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (err) {}
        document.body.removeChild(ta);
        notifyShare();
      }
    });
  }

  try {
    var qCase = new URLSearchParams(window.location.search).get("case");
    if (qCase && CASE_STUDIES[qCase]) {
      setTimeout(function () {
        openCaseModal(qCase);
      }, 120);
    }
  } catch (e) {}

  if (csClose) {
    csClose.addEventListener("click", function () {
      closeDialog(csModal);
    });
  }
  if (csBackdrop) {
    csBackdrop.addEventListener("click", function () {
      closeDialog(csModal);
    });
  }

  /* ---------- 3. Inline Résumé Preview Modal ---------- */
  var resumeModal = document.getElementById("resume-modal");
  var resumeClose = document.getElementById("resume-modal-close");
  var resumeBackdrop = document.getElementById("resume-modal-backdrop");
  var resumeIframe = document.getElementById("resume-iframe");

  function openResumePreview() {
    if (!resumeModal) return;
    if (resumeIframe && !resumeIframe.getAttribute("src")) {
      resumeIframe.setAttribute("src", "assets/docs/NguyenDinhTanLoc_Resume.pdf");
    }
    openDialog(resumeModal, resumeClose);
  }
  window.PF_OPEN_RESUME = openResumePreview;

  /* ---------- Recruiter 30s Pitch Copy ---------- */
  function copyRecruiterPitch() {
    var lang = getLang();
    var text = lang === "vi"
      ? "Nguyễn Đình Tấn Lộc — Sinh viên Kỹ thuật Dữ liệu tại HCMUTE (GPA: 3.24/4.00 · Tốt nghiệp dự kiến 2027)\n" +
        "• Định hướng: Data Engineering (DE) · Data Analytics (DA) · Computer Vision (CV) (TP.HCM / Đồng Nai)\n" +
        "• Kinh nghiệm: Thực tập sinh Phân tích Dữ liệu @ QT-Data VN (09–11/2026) | Học viên Cloud & DE @ AWS FCAJ (10–12/2026)\n" +
        "• Công bố khoa học: Đồng tác giả bài báo Tạp chí JTE (DOI: 10.54644/jte.2026.2148)\n" +
        "• Dự án hoàn thành: PropMatch Engine (Redpanda + Iceberg + Dagster + dbt, 66/66 pytest) | GHN Serverless Iceberg Lakehouse (Athena v3 + Trino + AWS CDK, 20/20 tests) | BDD100K Active Learning (+2.08% mAP50, 35/35 tests)\n" +
        "• Liên hệ: ndtl05062005@gmail.com | +84 966 150 875 | https://nguyendinhtanloc.vercel.app"
      : "Nguyen Dinh Tan Loc — B.Eng. in Data Engineering at HCMUTE (GPA: 3.24/4.00 · Expected Graduation: 2027)\n" +
        "• Focus: Data Engineering (DE) · Data Analytics (DA) · Computer Vision (CV) Internships (HCM / Dong Nai)\n" +
        "• Experience: Data Analyst Intern @ QT-Data VN (09–11/2026) | Cloud & DE Trainee @ AWS FCAJ (10–12/2026)\n" +
        "• Publication: Co-author in Journal of Technical Education Science (DOI: 10.54644/jte.2026.2148)\n" +
        "• Shipped Projects: PropMatch Engine (Redpanda + Iceberg + Dagster + dbt, 66/66 pytest) | GHN Serverless Iceberg Lakehouse (Athena v3 + Trino + AWS CDK, 20/20 tests) | BDD100K Active Learning (+2.08% mAP50, 35/35 tests)\n" +
        "• Contact: ndtl05062005@gmail.com | +84 966 150 875 | https://nguyendinhtanloc.vercel.app";

    function notify() {
      if (window.PF_TOAST && typeof window.PF_TOAST.show === "function") {
        window.PF_TOAST.show(
          lang === "vi"
            ? "Đã sao chép tóm tắt hồ sơ 30s vào clipboard"
            : "Copied 30s recruiter summary to clipboard"
        );
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(notify).catch(notify);
    } else {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (err) {}
      document.body.removeChild(ta);
      notify();
    }
  }
  window.PF_COPY_PITCH = copyRecruiterPitch;

  document.querySelectorAll("[data-copy-pitch]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      copyRecruiterPitch();
    });
  });

  /* ---------- One-Click vCard (.vcf) Contact Download ---------- */
  function downloadVCard() {
    var lang = getLang();
    var vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN;CHARSET=UTF-8:Nguyễn Đình Tấn Lộc",
      "N;CHARSET=UTF-8:Nguyễn;Lộc;Đình Tấn;;",
      "TITLE;CHARSET=UTF-8:Data Engineering · Analytics · Computer Vision",
      "ORG;CHARSET=UTF-8:HCMUTE (Class of 2027)",
      "TEL;TYPE=CELL:+84966150875",
      "EMAIL;TYPE=INTERNET:ndtl05062005@gmail.com",
      "URL:https://nguyendinhtanloc.vercel.app/",
      "ADR;TYPE=HOME;CHARSET=UTF-8:;;Ho Chi Minh City & Dong Nai;;;Vietnam",
      "NOTE;CHARSET=UTF-8:B.Eng. Data Engineering @ HCMUTE (2027, GPA 3.24/4.00) | DA Intern @ QT-Data VN | Trainee @ AWS FCAJ | JTE Author (DOI: 10.54644/jte.2026.2148)",
      "END:VCARD"
    ].join("\r\n");

    try {
      var blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "NguyenDinhTanLoc.vcf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);
    } catch (err) {}

    if (window.PF_TOAST && typeof window.PF_TOAST.show === "function") {
      window.PF_TOAST.show(
        lang === "vi"
          ? "Đã tải thẻ danh bạ NguyenDinhTanLoc.vcf"
          : "Saved contact card NguyenDinhTanLoc.vcf"
      );
    }
  }
  window.PF_DOWNLOAD_VCARD = downloadVCard;

  document.querySelectorAll("[data-vcard]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      downloadVCard();
    });
  });

  document.querySelectorAll("[data-resume-preview]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openResumePreview();
    });
  });

  if (resumeClose) {
    resumeClose.addEventListener("click", function () {
      closeDialog(resumeModal);
    });
  }
  if (resumeBackdrop) {
    resumeBackdrop.addEventListener("click", function () {
      closeDialog(resumeModal);
    });
  }

  /* ---------- 4. Interactive Hero Pipeline Nodes ---------- */
  var NODE_SPECS = {
    source: {
      en: {
        label: "Layer 01 · Source (Raw Immutable)",
        text: "GHN delivery webhooks (S3/MinIO Bronze JSON + SHA-256) and BDD100K unlabeled image pool indexed by metadata."
      },
      vi: {
        label: "Tầng 01 · Nguồn dữ liệu (Raw bất biến)",
        text: "Webhook vận đơn GHN (S3/MinIO Bronze JSON kèm SHA-256) và tập ảnh chưa gán nhãn BDD100K lập chỉ mục theo metadata."
      }
    },
    stream: {
      en: {
        label: "Layer 02 · Staging & Validation",
        text: "Bronze-to-Staging normalization (Decimal types, delivery_attempt, phase_rank) and Hybrid Top-K uncertainty filtering."
      },
      vi: {
        label: "Tầng 02 · Chuẩn hóa & Kiểm định",
        text: "Chiếu dữ liệu Bronze sang Staging (ép kiểu Decimal, tính delivery_attempt, phase_rank) và lọc khó Hybrid Top-K."
      }
    },
    store: {
      en: {
        label: "Layer 03 · Lakehouse Storage",
        text: "Apache Iceberg Silver/Gold Star Schema on Trino 435 & Amazon Athena v3 (idempotent MERGE INTO, OPTIMIZE BIN_PACK, 0 PII)."
      },
      vi: {
        label: "Tầng 03 · Lưu trữ Lakehouse",
        text: "Apache Iceberg Silver/Gold chuẩn Star Schema trên Trino 435 & Amazon Athena v3 (MERGE INTO idempotent, OPTIMIZE BIN_PACK, 0 PII)."
      }
    },
    model: {
      en: {
        label: "Layer 04 · Analytics & CV Models",
        text: "3 zero-PII Gold SLA KPI marts (delivery, shop, route) and YOLOv8n Active Learning with Capacity-Constrained 3D IPF (L1 ≤ 4)."
      },
      vi: {
        label: "Tầng 04 · Phân tích & Mô hình CV",
        text: "3 bảng Gold SLA KPIs (giao hàng, cửa hàng, tuyến đường) và YOLOv8n Active Learning với 3D IPF có giới hạn sức chứa (L1 ≤ 4)."
      }
    }
  };

  var pipeGroups = document.querySelectorAll(".pipe-group[data-node]");
  var layerBtns = Array.prototype.slice.call(
    document.querySelectorAll(".hero-layer-btn[data-node]")
  );
  var heroNoteLabel = document.querySelector(".hero-note-label");
  var heroNoteText = document.querySelector(".hero-note-text");
  var selectedNodeKey = null;

  function selectHeroNode(nodeKey) {
    var spec = NODE_SPECS[nodeKey];
    if (!spec || !heroNoteLabel || !heroNoteText) return;
    selectedNodeKey = nodeKey;
    var lang = getLang();
    var copy = spec[lang] || spec.en;

    pipeGroups.forEach(function (g) {
      var isMatch = g.getAttribute("data-node") === nodeKey;
      g.classList.toggle("is-selected", isMatch);
      var rect = g.querySelector(".pipe-node");
      if (rect) {
        rect.classList.toggle("pipe-node-acc", isMatch);
      }
    });

    layerBtns.forEach(function (btn) {
      var isMatch = btn.getAttribute("data-node") === nodeKey;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    heroNoteLabel.textContent = copy.label;
    heroNoteText.textContent = copy.text;
  }

  pipeGroups.forEach(function (g) {
    var key = g.getAttribute("data-node");
    g.addEventListener("click", function () {
      selectHeroNode(key);
    });
    g.addEventListener("mouseenter", function () {
      selectHeroNode(key);
    });
  });

  /* ---------- 5. Interactive Skill-to-Proof Inspector ---------- */
  var SKILL_PROOFS = {
    "Python": {
      en: "Primary language across GHN Lakehouse scripts/CDK, BDD100K Active Learning (PyTorch/IPF), PropMatch ETL, and JTE 2026 research.",
      vi: "Ngôn ngữ chính trong bộ script/CDK của GHN Lakehouse, BDD100K Active Learning (PyTorch/IPF), PropMatch ETL và bài báo JTE 2026."
    },
    "SQL": {
      en: "Authored Apache Iceberg DDL, idempotent MERGE INTO Silver/Gold SLA marts (Trino/Athena v3), and DuckDB Spatial queries.",
      vi: "Viết toàn bộ Iceberg DDL, câu lệnh MERGE INTO idempotent cho Silver/Gold SLA marts (Trino/Athena v3) và truy vấn DuckDB Spatial."
    },
    "Bash": {
      en: "Reproducible experiment runners (run_baseline.sh, run_stratify.sh) and Docker local stack automation.",
      vi: "Script chạy thực nghiệm tái lập (run_baseline.sh, run_stratify.sh) và tự động hóa khởi chạy Docker local."
    },
    "Apache Iceberg": {
      en: "Core table format in GHN Serverless Lakehouse (Module 03): ACID MERGE INTO, schema evolution, OPTIMIZE BIN_PACK, and VACUUM.",
      vi: "Định dạng bảng cốt lõi của GHN Serverless Lakehouse (Module 03): ACID MERGE INTO, nâng cấp schema, OPTIMIZE BIN_PACK và VACUUM."
    },
    "Apache Spark": {
      en: "Trained and certified in distributed data processing through the Samsung Innovation Campus (SIC) Big Data program.",
      vi: "Đào tạo chuyên sâu và cấp chứng chỉ xử lý dữ liệu phân tán tại chương trình Big Data — Samsung Innovation Campus (SIC)."
    },
    "Polars": {
      en: "In-process vectorized normalization (Raw JSON/HTML → Silver OGC GeoParquet) in PropMatch Engine.",
      vi: "Chuẩn hóa dữ liệu tốc độ cao dạng cột in-process (Raw JSON/HTML → Silver OGC GeoParquet) trong PropMatch Engine."
    },
    "dbt Core": {
      en: "Builds 20/20 passing spatial marts & audit tests (staging → intermediate → marts) in PropMatch Engine via dbt-duckdb.",
      vi: "Xây dựng 20/20 spatial marts & kiểm thử pass (staging → intermediate → marts) trong PropMatch Engine qua dbt-duckdb."
    },
    "Redpanda": {
      en: "Kafka-compatible multi-stream ingestion broker (topic listings.raw) feeding PropMatch Engine Raw + Cold Backup.",
      vi: "Broker streaming tương thích Kafka (topic listings.raw) thu thập đa luồng Chợ Tốt & Mogi trong PropMatch Engine."
    },
    "Dagster": {
      en: "Asset-based orchestration UI with concurrency locks and Global Asset Lineage across PropMatch Engine.",
      vi: "Điều phối pipeline theo Asset Lineage và khóa đồng thời (concurrency lock) trên Dagster Web UI cho PropMatch Engine."
    },
    "Amazon Athena": {
      en: "Serverless Engine v3 query layer in GHN AWS CDK AnalyticsStack replacing Glue PySpark for Iceberg curation and Gold SLA marts.",
      vi: "Tầng truy vấn Serverless Engine v3 trong AWS CDK AnalyticsStack của dự án GHN, thay thế Glue PySpark cho Iceberg MERGE & Gold SLA."
    },
    "Trino": {
      en: "Trino 435 local Docker mirror matching Athena v3 SQL syntax for offline Iceberg MERGE, 60-day backfill, and integration tests.",
      vi: "Trino 435 trên Docker local khớp cú pháp SQL với Athena v3, dùng để chạy Iceberg MERGE, 60-day backfill và test offline ($0)."
    },
    "AWS CDK": {
      en: "Authored AnalyticsStack (Python): Glue Data Catalog, Athena v3 Workgroup, and 2 Step Functions + EventBridge schedules.",
      vi: "Xây dựng AnalyticsStack (Python): Glue Data Catalog, Athena v3 Workgroup và 2 Step Functions + lịch EventBridge tự động."
    },
    "S3 / MinIO": {
      en: "Decoupled S3-compatible object storage for Bronze/Silver/Gold Iceberg warehouse (GHN) and immutable Raw/DLQ buckets (PropMatch).",
      vi: "Lưu trữ Object chuẩn S3 tách rời compute cho kho Iceberg Bronze/Silver/Gold (GHN) và tầng Raw/DLQ bất biến (PropMatch)."
    },
    "DuckDB": {
      en: "In-process analytical & DuckDB Spatial queries powering PropMatch Engine Gold marts and spatial price risk scoring.",
      vi: "Truy vấn phân tích và không gian địa lý DuckDB Spatial cho tầng Gold và chấm điểm rủi ro giá trong PropMatch Engine."
    },
    "PostgreSQL": {
      en: "Relational database modeling, SQL indexing, and analytical queries across coursework and enterprise data tasks.",
      vi: "Thiết kế CSDL quan hệ, tối ưu chỉ mục và truy vấn phân tích SQL trong đồ án và thực tập doanh nghiệp."
    },
    "Pandas": {
      en: "Automated cleaning, composite-key deduplication & 5-dimension DAMA quality checks at QT-Data VN, plus statistical analysis (Paired t-test, Cohen's d) in BDD100K.",
      vi: "Làm sạch, khử trùng khóa ghép và kiểm soát chất lượng 5 tiêu chí DAMA trong pipeline thực tập tại QT-Data VN, cùng kiểm định thống kê trong BDD100K."
    },
    "PyTorch": {
      en: "Deep learning runtime for BDD100K active learning experiments (Kaggle T4) and JTE 2026 folk-tale visualization research.",
      vi: "Nền tảng huấn luyện cho thực nghiệm BDD100K Active Learning (Kaggle T4) và bài báo nghiên cứu JTE 2026."
    },
    "YOLOv8": {
      en: "YOLOv8n trained across 18 runs (3 seeds) on BDD100K, delivering +2.08% mAP50 on adverse_weather with 3D IPF stratification.",
      vi: "Huấn luyện YOLOv8n qua 18 runs (3 seeds) trên BDD100K, tăng +2.08% mAP50 miền adverse_weather nhờ phân tầng 3D IPF."
    },
    "OpenCV": {
      en: "Image preprocessing, bounding-box inspection, and dataset verification for computer vision pipelines.",
      vi: "Tiền xử lý ảnh, kiểm tra bounding-box và đối chiếu tập dữ liệu trong các pipeline thị giác máy tính."
    },
    "Docker": {
      en: "Containerizes full local stacks: LocalStack + MinIO + Iceberg REST + Trino 435 (GHN) and reproducible CV/ETL environments.",
      vi: "Đóng gói toàn bộ hạ tầng local: LocalStack + MinIO + Iceberg REST + Trino 435 (GHN) và môi trường thực nghiệm tái lập."
    },
    "pytest": {
      en: "Automated verification across all 3 shipped projects: 66/66 in PropMatch Engine, 35/35 in BDD100K, and 20/20 Lakehouse/CDK tests in GHN.",
      vi: "Kiểm thử tự động trên cả 3 dự án hoàn thành: 66/66 tests ở PropMatch Engine, 35/35 ở BDD100K và 20/20 Lakehouse/CDK tests ở GHN."
    },
    "Git": {
      en: "Feature-branch & PR workflow (feature/lakehouse, feature/multi-shop-star-schema), code review, and CI lint/test checks.",
      vi: "Quy trình làm việc theo nhánh tính năng & Pull Request (feature/lakehouse, multi-shop-star-schema) cùng kiểm thử tự động."
    },
    "Linux": {
      en: "Daily development environment for Docker networking, bash experiment runners, and Kaggle/GPU workflows.",
      vi: "Môi trường phát triển hằng ngày để vận hành Docker, viết script tự động hóa và chạy huấn luyện trên GPU."
    }
  };

  var skillBadges = Array.prototype.slice.call(
    document.querySelectorAll("#skills .tech-badge")
  );
  var proofTagEl = document.getElementById("skill-proof-tag");
  var proofTextEl = document.getElementById("skill-proof-text");
  var selectedSkillName = null;

  function selectSkillBadge(badgeEl) {
    if (!badgeEl || !proofTagEl || !proofTextEl) return;
    var nameEl = badgeEl.querySelector(".badge-name");
    var name = nameEl ? nameEl.textContent.trim() : "";
    var proof = SKILL_PROOFS[name];
    if (!proof) return;

    selectedSkillName = name;
    var lang = getLang();

    skillBadges.forEach(function (b) {
      b.classList.toggle("is-selected", b === badgeEl);
    });

    proofTagEl.textContent = name;
    proofTextEl.textContent = proof[lang] || proof.en;
  }

  skillBadges.forEach(function (badge) {
    badge.setAttribute("tabindex", "0");
    badge.setAttribute("role", "button");
    badge.addEventListener("click", function () {
      selectSkillBadge(badge);
    });
    badge.addEventListener("mouseenter", function () {
      selectSkillBadge(badge);
    });
    badge.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectSkillBadge(badge);
      }
    });
  });

  layerBtns.forEach(function (btn, idx) {
    var key = btn.getAttribute("data-node");
    btn.addEventListener("click", function () {
      selectHeroNode(key);
    });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var nextIdx = e.key === "ArrowRight"
          ? (idx + 1) % layerBtns.length
          : (idx - 1 + layerBtns.length) % layerBtns.length;
        var nextBtn = layerBtns[nextIdx];
        if (nextBtn) {
          nextBtn.focus();
          selectHeroNode(nextBtn.getAttribute("data-node"));
        }
      }
    });
  });

  /* ---------- Global Escape, Focus Trap & Language Change Sync ---------- */
  document.addEventListener("keydown", function (e) {
    var activeModal =
      (certModal && certModal.classList.contains("is-active") && certModal) ||
      (csModal && csModal.classList.contains("is-active") && csModal) ||
      (resumeModal && resumeModal.classList.contains("is-active") && resumeModal) ||
      null;

    if (!activeModal) return;

    if (e.key === "Escape") {
      closeDialog(activeModal);
      return;
    }

    if (e.key === "Tab") {
      var focusables = Array.prototype.slice.call(
        activeModal.querySelectorAll("button, [href], iframe, [tabindex]:not([tabindex='-1'])")
      );
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  document.addEventListener("pf:langchange", function () {
    if (activeCaseKey && csModal && csModal.classList.contains("is-active")) {
      renderCaseStudy(activeCaseKey);
    }
    if (selectedNodeKey) {
      selectHeroNode(selectedNodeKey);
    }
    if (selectedSkillName && proofTextEl && SKILL_PROOFS[selectedSkillName]) {
      var lang = getLang();
      proofTextEl.textContent = SKILL_PROOFS[selectedSkillName][lang] || SKILL_PROOFS[selectedSkillName].en;
    }
  });
})();
