/**
 * personal-portfolio — js/terminal-runner.js
 * Interactive Mini Pipeline Sandbox & DuckDB SQL Profile Inspector in Bento Card 4.
 * Supports 4 modes:
 *  - clean : Valid schema contract -> Silver GeoParquet promotion
 *  - dupe  : Multi-source duplicate detection -> Entity Resolution merge
 *  - dlq   : Corrupt payload -> Dead-Letter Queue (DLQ) quarantine
 *  - sql   : DuckDB SQL query on Tan Loc's profile
 */
(function () {
  "use strict";

  function initTerminalRunner() {
    var runBtn = document.getElementById("btn-run-term");
    var termBody = document.querySelector(".bento-terminal .terminal-body");
    var termTitle = document.querySelector(".bento-terminal .term-title");
    var modeBtns = Array.prototype.slice.call(
      document.querySelectorAll(".term-mode-btn[data-term-mode]")
    );

    if (!runBtn || !termBody) return;

    var originalTitle = termTitle ? termTitle.textContent : "event_contract.py";
    var originalHTML = termBody.innerHTML;
    var isRunning = false;
    var isCompleted = false;
    var currentMode = "clean";

    var SCENARIOS = {
      clean: {
        title: "pytest tests/test_lakehouse_projection.py tests/test_analytics_stack.py",
        lines: [
          { text: "$ pytest tests/test_lakehouse_projection.py tests/test_analytics_stack.py -v", cls: "term-run-info", delay: 80 },
          { text: "→ test_lakehouse_projection.py (18 tests) .......... PASSED", cls: "term-run-ok", delay: 260 },
          { text: "→ test_analytics_stack.py (2 CDK tests) ............ PASSED", cls: "term-run-ok", delay: 500 },
          { text: "→ verify_webhook_replay.py (rows=1 idempotent) ..... PASSED", cls: "term-run-ok", delay: 740 },
          { text: "✓ 20 passed · 3 Gold SLA marts · 0 PII columns verified", cls: "term-run-ok", delay: 980 }
        ]
      }
    };

    function runSimulation(modeKey) {
      if (isRunning) return;
      var activeKey = modeKey || currentMode;
      var scenario = SCENARIOS[activeKey] || SCENARIOS.clean;
      currentMode = activeKey;

      modeBtns.forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-term-mode") === activeKey);
      });

      isRunning = true;
      runBtn.disabled = true;

      if (termTitle) termTitle.textContent = scenario.title;
      termBody.innerHTML = "";

      scenario.lines.forEach(function (step, idx) {
        setTimeout(function () {
          var p = document.createElement("p");
          p.className = "term-run-line " + step.cls;
          p.textContent = step.text;
          termBody.appendChild(p);

          requestAnimationFrame(function () {
            p.classList.add("is-printed");
          });

          if (idx === scenario.lines.length - 1) {
            isRunning = false;
            isCompleted = true;
            runBtn.disabled = false;
            var lang = document.documentElement.getAttribute("lang") || "en";
            runBtn.innerHTML =
              '<span class="btn-run-icon">↺</span> <span class="btn-run-text">' +
              (lang === "vi" ? "Khôi phục" : "Reset") +
              "</span>";
          }
        }, step.delay);
      });
    }

    function resetSimulation() {
      if (isRunning) return;
      termBody.innerHTML = originalHTML;
      if (termTitle) termTitle.textContent = originalTitle;
      isCompleted = false;
      var lang = document.documentElement.getAttribute("lang") || "en";
      runBtn.innerHTML =
        '<span class="btn-run-icon">▶</span> <span class="btn-run-text">' +
        (lang === "vi" ? "Chạy kiểm thử" : "Run Test") +
        "</span>";
    }

    runBtn.addEventListener("click", function () {
      if (isCompleted) {
        resetSimulation();
      } else {
        runSimulation(currentMode);
      }
    });

    modeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-term-mode");
        runSimulation(mode);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTerminalRunner);
  } else {
    initTerminalRunner();
  }
})();
