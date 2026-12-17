(() => {
  const I18N = {
    en: {
      pageTitle: "Zijun Hu",
      htmlLang: "en",
      navAria: "Page navigation and preferences",
      langAria: "Language switch",
      themeAria: "Toggle color theme",
      contactAria: "Contact and profiles",
      copyAria: "Copy email address",
      bioAria: "Biography",
      photoAlt: "Portrait of Zijun Hu",
      navPrs: "PRs",
      navSystems: "Systems",
      navFocus: "Focus",
      name: "Zijun Hu",
      altName: "胡自骏",
      role: "M.S. Student in Software Engineering · Beijing Institute of Technology",
      meta: "Beijing, China · Agent Infrastructure & AI Applications",
      status: "Open to 2027 Agent Infra Internships & Full-Time Roles",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      bio1:
        "I am an M.S. student in Software Engineering at <strong>Beijing Institute of Technology</strong> (2025–2027), after receiving my B.S. in Computer Science and Technology from <strong>China University of Petroleum (East China)</strong> (2020–2024). Previously, I interned as an AI Applications Intern (Outstanding Intern) at <strong>Huawei ICT BG</strong> (Data Communication Product Line), building agent harnesses, Docker/gVisor sandboxes, and deterministic verification loops for network inspection workflows.",
      bio2:
        "My engineering work centers on <strong>Agent Infrastructure</strong> and <strong>AI Applications</strong>—making long-horizon tool-using agents fast, isolated, cache-aware, and verifiable. Alongside my research on resumable neural-symbolic video retrieval (<strong>nsDS</strong>, NSFC Key Project), I actively contribute upstream to open-source agent runtimes and coding harnesses.",
      ossHeading: "Selected Open-Source PRs",
      ossCaption: "7 merged upstream",
      pr1:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/QwenLM/qwen-code/pull/19510" target="_blank" rel="noopener noreferrer"><code>QwenLM/qwen-code#19510</code></a></span><span class="pr-tags"><span class="tag">MCP Runtime</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">Exempted trusted first-party in-process <code>channel_loop</code> MCP bindings from wildcard <code>mcp.excluded</code> via exact <code>MCPServerConfig</code> ownership pinning and anti-spoofing guards, while enforcing <code>mcp.allowed</code> runtime admission and safe-mode semantics.</p>',
      pr2:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/google-gemini/gemini-cli/pull/30597" target="_blank" rel="noopener noreferrer"><code>google-gemini/gemini-cli#30597</code></a></span><span class="pr-tags"><span class="tag">Context &amp; Cache</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">Made <code>collapseOlderFunctionResponses</code> idempotent and gated memory-pressure collapsing behind a <code>128 KiB</code> batch reclaimable-byte hysteresis threshold (<code>COLLAPSE_MIN_RECLAIMABLE_BYTES</code>) so implicit prompt caching stays intact across long sessions.</p>',
      pr3:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/bytedance/deer-flow/pull/9123" target="_blank" rel="noopener noreferrer"><code>bytedance/deer-flow#9123</code></a></span><span class="pr-tags"><span class="tag">Async Gateway</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">Built the channel inbound-ingest <code>httpx.AsyncClient</code> lazily and off the Gateway asyncio event loop (<code>asyncio.to_thread</code>) with <code>await_drained</code> teardown and blocking-I/O regression tests, skipping synchronous TLS trust-store loads for inline-byte attachments.</p>',
      pr4:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/stablyai/orca/pull/61193" target="_blank" rel="noopener noreferrer"><code>stablyai/orca#61193</code></a> <span class="pr-note">(from <a href="https://github.com/stablyai/orca/pull/54832" target="_blank" rel="noopener noreferrer">#54832</a>)</span></span><span class="pr-tags"><span class="tag">Plugin Schema</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">Added declarative <code>left</code>/<code>right</code> alignment for plugin <code>statusBarItems</code>, Manifest v2 schema &amp; engine-floor gating, and display-only update approval handling.</p>',
      pr5:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/NousResearch/hermes-agent/pull/166303" target="_blank" rel="noopener noreferrer"><code>NousResearch/hermes-agent#166303</code></a> <span class="pr-note">(from <a href="https://github.com/NousResearch/hermes-agent/pull/166259" target="_blank" rel="noopener noreferrer">#166259</a>)</span></span><span class="pr-tags"><span class="tag">Prompt Cache</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">Preserved static system-prompt cache prefixes on non-routed background review forks so forked agents maintain parent KV/prompt-cache parity without breaking routed isolation.</p>',
      pr6:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/QwenLM/qwen-code/pull/19500" target="_blank" rel="noopener noreferrer"><code>QwenLM/qwen-code#19500</code></a></span><span class="pr-tags"><span class="tag">IPC Harness</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">Hardened the browser-use native-host test harness against uncaught stdin <code>EPIPE</code> and child-exit stream teardown races in Linux CI.</p>',
      pr7:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/amosblomqvist/learnharness/pull/1216" target="_blank" rel="noopener noreferrer"><code>amosblomqvist/learnharness#1216</code></a></span><span class="pr-tags"><span class="tag">CLI Runtime</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">Fixed Claude Code CLI binary discovery across PATH, WinGet, and Scoop to select the first executable meeting the minimum version floor.</p>',
      ossMore: "Browse all public upstream PRs on GitHub ↗",
      systemsHeading: "Selected Systems & Experience",
      sys1Title: "Huawei ICT BG · Data Communication Product Line",
      sys1Role: "AI Applications Intern (Outstanding Intern) · Pi Agent Harness & gVisor Sandbox",
      sys1Desc:
        "Built a network-inspection script generation and verification harness on Pi Agent SDK with per-tenant/node queue scheduling, heartbeat leases &amp; monotonic generation fencing, Docker + gVisor per-case isolation (external credential boundary), AST/DAG deterministic verification with regression-gated Skill patches, and version-scoped repair memory. Achieved <strong>163/190 (85.8%)</strong> test pass rate with on-demand repair at <strong>~7 min/rule</strong> single-run average.",
      sys2Title: "nsDS · Resumable Video Query Agent Runtime",
      sys2Role: "NSFC Key Project · Beijing Institute of Technology · DuckDB / MCP / Linux Landlock",
      sys2Date: "2025.10 – Present",
      sys2Desc:
        "Modeled complex spatio-temporal video retrieval as a persistent DuckDB-backed state machine (pending windows, 3-valued evidence table, unchecked list) with reference-only context, sensitivity-driven VLM verification, and Linux Landlock read-only evaluation isolation. Improved <strong>Recall@5 from 39% to 81%</strong> (<strong>MRR@5 0.271 → 0.670</strong>) on 100 single-answer queries over vector-only retrieval.",
      interestsHeading: "Engineering Focus",
      interest1:
        "<strong>Agent Harness &amp; Runtime Engineering</strong> — Task-scoped orchestration, prompt-cache-aware agent forking, resumable checkpoint state machines, and regression-gated skill evolution.",
      interest2:
        "<strong>Sandboxed Execution &amp; Isolation</strong> — Docker / gVisor / Linux Landlock isolation, externalized credential boundaries, heartbeat lease scheduling, and generation fencing.",
      interest3:
        "<strong>Async Gateways &amp; Plugin Systems</strong> — Non-blocking Python <code>asyncio</code> I/O, resilient subprocess/IPC harnesses, declarative plugin schemas (Manifest v2), and cross-platform coding-agent CLI runtimes.",
      interest4:
        "<strong>Neural-Symbolic Multimodal Retrieval</strong> — Combining DuckDB / nsQL symbolic spatio-temporal adjudication with budgeted VLM evidence verification and leak-free evaluation harnesses.",
      footerCopy: "© 2026 Zijun Hu",
      footerEmail: "Email",
    },
    zh: {
      pageTitle: "胡自骏 · Zijun Hu",
      htmlLang: "zh-CN",
      navAria: "页面导航与偏好设置",
      langAria: "语言切换",
      themeAria: "切换浅色/深色主题",
      contactAria: "联系方式与主页",
      copyAria: "复制邮箱地址",
      bioAria: "个人简介",
      photoAlt: "胡自骏个人照片",
      navPrs: "开源 PR",
      navSystems: "工程经历",
      navFocus: "技术方向",
      name: "胡自骏",
      altName: "Zijun Hu",
      role: "软件工程硕士研究生 · 北京理工大学",
      meta: "中国 · 北京 · Agent Infra 与 AI 应用",
      status: "关注 2027 届 Agent Infra 实习 / 校招",
      copyLabel: "复制",
      copiedLabel: "已复制",
      bio1:
        '我是<strong>北京理工大学</strong>软件工程硕士研究生<span class="nowrap">（2025–2027）</span>，本科毕业于<strong>中国石油大学（华东）</strong>计算机科学与技术专业<span class="nowrap">（2020–2024）</span>。曾在<strong>华为 ICT BG</strong>（数据通信产品线）担任 AI 应用实习生（优秀实习生），参与网络设备巡检场景下的 Agent Harness、Docker/gVisor 沙箱隔离与确定性校验闭环建设。',
      bio2:
        "我的工作聚焦于 <strong>Agent Infra</strong> 与 <strong>AI 应用工程</strong>，关注长程工具调用智能体的高可靠运行时、沙箱隔离、Prompt Cache 友好设计与确定性评测。除参与国自然重点项目 <strong>nsDS</strong>（可断点续跑的神经符号视频检索系统）外，也持续向主流开源 Agent 运行时与 Coding Harness 社区提交上游 PR。",
      ossHeading: "开源贡献（已合入 PR）",
      ossCaption: "已合入 7 项上游 PR",
      pr1:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/QwenLM/qwen-code/pull/19510" target="_blank" rel="noopener noreferrer"><code>QwenLM/qwen-code#19510</code></a></span><span class="pr-tags"><span class="tag">MCP 运行时</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">通过精确 <code>MCPServerConfig</code> 对象归属锁定与防伪造校验，使可信第一方进程内 <code>channel_loop</code> MCP 绑定豁免 <code>mcp.excluded</code> 通配符屏蔽，同时在运行时准入中严格执行 <code>mcp.allowed</code> 与 safe mode 语义。</p>',
      pr2:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/google-gemini/gemini-cli/pull/30597" target="_blank" rel="noopener noreferrer"><code>google-gemini/gemini-cli#30597</code></a></span><span class="pr-tags"><span class="tag">上下文与缓存</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">将历史工具响应折叠（<code>collapseOlderFunctionResponses</code>）改为幂等并引入 <code>128 KiB</code> 批量可回收字节迟滞阈值（<code>COLLAPSE_MIN_RECLAIMABLE_BYTES</code>），避免长会话中逐轮改写上下文击穿隐式 Prompt Cache。</p>',
      pr3:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/bytedance/deer-flow/pull/9123" target="_blank" rel="noopener noreferrer"><code>bytedance/deer-flow#9123</code></a></span><span class="pr-tags"><span class="tag">异步网关</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">将消息通道入站附件拉取的 <code>httpx.AsyncClient</code> 改为按需懒创建并通过 <code>asyncio.to_thread</code> 移出 Gateway asyncio 事件循环，补充 <code>await_drained</code> 取消排空与阻塞 I/O 回归测试，跳过内联字节附件的同步 TLS 证书加载开销。</p>',
      pr4:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/stablyai/orca/pull/61193" target="_blank" rel="noopener noreferrer"><code>stablyai/orca#61193</code></a> <span class="pr-note">（源自 <a href="https://github.com/stablyai/orca/pull/54832" target="_blank" rel="noopener noreferrer">#54832</a>）</span></span><span class="pr-tags"><span class="tag">插件契约</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">为插件 <code>statusBarItems</code> 新增声明式 <code>left</code> / <code>right</code> 布局对齐，完善 Manifest v2 Schema、最低宿主版本约束与纯展示字段更新免重审逻辑。</p>',
      pr5:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/NousResearch/hermes-agent/pull/166303" target="_blank" rel="noopener noreferrer"><code>NousResearch/hermes-agent#166303</code></a> <span class="pr-note">（源自 <a href="https://github.com/NousResearch/hermes-agent/pull/166259" target="_blank" rel="noopener noreferrer">#166259</a>）</span></span><span class="pr-tags"><span class="tag">Prompt Cache</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">修复同模型后台非路由 Review Fork 未继承静态系统提示词缓存前缀的问题，使 Fork Agent 复用父会话预热的 Prompt Cache，同时保持路由 Fork 的隔离语义。</p>',
      pr6:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/QwenLM/qwen-code/pull/19500" target="_blank" rel="noopener noreferrer"><code>QwenLM/qwen-code#19500</code></a></span><span class="pr-tags"><span class="tag">IPC 测试框架</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">加固 browser-use native-host 测试 Harness，防止 Linux CI 中子进程退出后的延迟回复写入已关闭 stdin 触发未捕获 <code>EPIPE</code> 与流回收竞态异常。</p>',
      pr7:
        '<div class="pr-meta-row"><span class="pr-head"><a href="https://github.com/amosblomqvist/learnharness/pull/1216" target="_blank" rel="noopener noreferrer"><code>amosblomqvist/learnharness#1216</code></a></span><span class="pr-tags"><span class="tag">CLI 运行时</span><time datetime="2026-12">2026-12</time></span></div><p class="pr-desc">修复 Claude Code CLI 跨平台可执行文件解析（覆盖 PATH、WinGet 与 Scoop），自动选取首个满足最低版本要求的可执行程序。</p>',
      ossMore: "在 GitHub 查看全部公开上游 PR ↗",
      systemsHeading: "代表系统与工程经历",
      sys1Title: "华为 ICT BG · 数据通信产品线",
      sys1Role: "AI 应用实习生（优秀实习生）· Pi Agent Harness 与 gVisor 沙箱",
      sys1Desc:
        '基于 Pi Agent SDK 搭建网络设备巡检脚本生成与校验 Harness：实现租户/节点分队列调度、Worker 心跳续租与执行代次 Fencing、Docker + gVisor 单用例隔离与沙箱外凭据边界、AST/DAG 确定性校验及回归门禁驱动的 Skill 补丁演进、按设备与依赖版本作用域管理的修复经验记忆。测试集 <strong class="nowrap">163/190（85.8%）</strong> 通过，单次执行平均约 <strong class="nowrap">7 分钟/规则</strong>。',
      sys2Title: "nsDS · 可断点续跑的视频查询 Agent Runtime",
      sys2Role: "国自然重点项目 · 北京理工大学 · DuckDB / MCP / Linux Landlock",
      sys2Date: "2025.10 – 至今",
      sys2Desc:
        "将复杂时空视频检索建模为基于 DuckDB 持久化的状态机（待查窗口、三值证据表、未查清单），上下文只携带引用并支持零重跑续跑；结合三值敏感度调度 VLM 精确取证，并以 Linux Landlock 只读白名单隔离评测进程。100 条单答案查询较纯向量基线 <strong>Recall@5 从 39% 提升至 81%</strong>（<strong>MRR@5 0.271 → 0.670</strong>）。",
      interestsHeading: "技术方向",
      interest1:
        "<strong>Agent Harness 与运行时工程</strong> — 任务级执行编排、Prompt Cache 友好的 Agent Fork、可断点续跑状态机与回归门禁驱动的 Skill 演进。",
      interest2:
        "<strong>沙箱隔离与执行安全</strong> — Docker / gVisor / Linux Landlock 隔离、沙箱外凭据边界、心跳租约调度与单调代次 Fencing。",
      interest3:
        "<strong>异步网关与插件体系</strong> — 非阻塞 Python <code>asyncio</code> I/O、高可靠子进程/IPC 测试框架、声明式插件 Schema（Manifest v2）与跨平台 Coding Agent CLI。",
      interest4:
        "<strong>神经符号多模态检索</strong> — 结合 DuckDB / nsQL 符号时空三值裁决、预算约束下的 VLM 视觉取证与防泄露评测 Harness。",
      footerCopy: "© 2026 胡自骏",
      footerEmail: "邮箱",
    },
  };

  let currentLang = "en";
  let copyTimer = null;

  function applyLang(lang, persist = true) {
    currentLang = lang === "zh" ? "zh" : "en";
    const dict = I18N[currentLang];

    document.documentElement.lang = dict.htmlLang;
    document.documentElement.dataset.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const spec = el.getAttribute("data-i18n-attr");
      if (!spec) return;
      spec.split(",").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        if (attr && key && Object.prototype.hasOwnProperty.call(dict, key)) {
          el.setAttribute(attr, dict[key]);
        }
      });
    });

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-set-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) {
      try {
        localStorage.setItem("lang", currentLang);
      } catch (_) {}
    }
  }

  function applyTheme(theme, persist = true) {
    const target = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = target;
    if (persist) {
      try {
        localStorage.setItem("theme", target);
      } catch (_) {}
    }
  }

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLang(btn.getAttribute("data-set-lang"));
    });
  });

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const text = copyBtn.getAttribute("data-copy-text") || "whosedream@foxmail.com";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        const label = copyBtn.querySelector(".copy-label");
        copyBtn.classList.add("is-copied");
        if (label) label.textContent = I18N[currentLang].copiedLabel;
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          if (label) label.textContent = I18N[currentLang].copyLabel;
        }, 1800);
      } catch (_) {}
    });
  }

  const initialLang = document.documentElement.dataset.lang === "zh" ? "zh" : "en";
  applyLang(initialLang, false);
})();
