(() => {
  const I18N = {
    en: {
      pageTitle: "Zijun Hu",
      htmlLang: "en",
      name: "Zijun Hu",
      altName: "胡自骏",
      role: "M.S. Student in Software Engineering · Beijing Institute of Technology",
      meta: "Beijing, China · Agent Infrastructure & AI Applications",
      bio1:
        "I am an M.S. student in Software Engineering at <strong>Beijing Institute of Technology</strong> (2025–2027), after receiving my B.S. in Computer Science and Technology from <strong>China University of Petroleum (East China)</strong> (2020–2024). Previously, I interned as an AI Applications Intern at <strong>Huawei ICT BG</strong> (Data Communication Product Line), working on agent harnesses, sandboxed execution, and automated verification for network inspection workflows.",
      bio2:
        "My work centers on <strong>Agent Infrastructure</strong> and <strong>AI Applications</strong>—building reliable agent harnesses, prompt-cache-aware runtimes, extensible plugin systems, and multimodal retrieval pipelines (currently working on <strong>nsDS</strong>, a neural-symbolic video retrieval system under an NSFC Key Project). I also contribute upstream to open-source AI agent runtimes and coding harnesses.",
      ossHeading: "Selected Open-Source PRs",
      pr1:
        '<span class="pr-head"><a href="https://github.com/bytedance/deer-flow/pull/9123" target="_blank" rel="noopener noreferrer"><code>bytedance/deer-flow#9123</code></a></span> — Built the channel inbound-ingest <code>httpx.AsyncClient</code> lazily and off the Gateway asyncio event loop (<code>asyncio.to_thread</code>), skipping synchronous TLS trust-store loads for inline-byte attachments.',
      pr2:
        '<span class="pr-head"><a href="https://github.com/stablyai/orca/pull/61193" target="_blank" rel="noopener noreferrer"><code>stablyai/orca#61193</code></a> <span class="pr-note">(from <a href="https://github.com/stablyai/orca/pull/54832" target="_blank" rel="noopener noreferrer">#54832</a>)</span></span> — Added declarative <code>left</code>/<code>right</code> alignment for plugin <code>statusBarItems</code>, Manifest v2 schema &amp; engine-floor gating, and display-only update approval handling.',
      pr3:
        '<span class="pr-head"><a href="https://github.com/NousResearch/hermes-agent/pull/166303" target="_blank" rel="noopener noreferrer"><code>NousResearch/hermes-agent#166303</code></a> <span class="pr-note">(from <a href="https://github.com/NousResearch/hermes-agent/pull/166259" target="_blank" rel="noopener noreferrer">#166259</a>)</span></span> — Preserved static system-prompt cache prefixes on non-routed background review forks so forked agents reuse the parent\'s warm prompt cache.',
      pr4:
        '<span class="pr-head"><a href="https://github.com/QwenLM/qwen-code/pull/19500" target="_blank" rel="noopener noreferrer"><code>QwenLM/qwen-code#19500</code></a></span> — Hardened the browser-use native-host test harness against uncaught stdin <code>EPIPE</code> and child-exit stream teardown races.',
      pr5:
        '<span class="pr-head"><a href="https://github.com/amosblomqvist/learnharness/pull/1216" target="_blank" rel="noopener noreferrer"><code>amosblomqvist/learnharness#1216</code></a></span> — Fixed Claude Code CLI binary resolution across PATH, WinGet, and Scoop to select the first executable meeting the minimum version floor.',
      interestsHeading: "Research & Engineering Focus",
      interest1:
        "<strong>Agent Harness &amp; Runtime Engineering</strong> — Task-scoped orchestration, prompt-cache-aware agent forking, progressive skill loading, and regression-gated skill evolution.",
      interest2:
        "<strong>Sandboxed Execution &amp; Reliability</strong> — Isolated runtimes (Docker / gVisor), lease-based scheduling, idempotent task recovery, and resilient IPC/tool harnesses.",
      interest3:
        "<strong>AI Applications &amp; Plugin Systems</strong> — Declarative plugin schemas, desktop/remote multi-agent workflows, and cross-platform coding-agent tooling.",
      interest4:
        "<strong>Neural-Symbolic Multimodal Retrieval</strong> — Combining symbolic spatio-temporal constraints (DuckDB / nsQL) with VLM evidence verification for fine-grained video search.",
      footerCopy: "© 2026 Zijun Hu",
      footerEmail: "Email",
    },
    zh: {
      pageTitle: "胡自骏 · Zijun Hu",
      htmlLang: "zh-CN",
      name: "胡自骏",
      altName: "Zijun Hu",
      role: "软件工程硕士研究生 · 北京理工大学",
      meta: "中国 · 北京 · Agent Infra 与 AI 应用",
      bio1:
        "我是<strong>北京理工大学</strong>软件工程硕士研究生（2025–2027），本科毕业于<strong>中国石油大学（华东）</strong>计算机科学与技术专业（2020–2024）。曾在<strong>华为 ICT BG</strong>（数据通信产品线）担任 AI 应用实习生，参与网络设备巡检场景下的 Agent Harness、沙箱隔离执行与自动验证工作。",
      bio2:
        "我的工作聚焦于 <strong>Agent Infra</strong> 与 <strong>AI 应用工程</strong>，关注可靠的 Agent Harness、Prompt Cache 友好的多 Agent 运行时、可扩展插件体系与多模态检索链路（目前参与国自然重点项目 <strong>nsDS</strong> 神经符号视频检索系统），并持续向主流开源 Agent 运行时与 Coding Harness 社区提交上游贡献。",
      ossHeading: "开源贡献（已合入 PR）",
      pr1:
        '<span class="pr-head"><a href="https://github.com/bytedance/deer-flow/pull/9123" target="_blank" rel="noopener noreferrer"><code>bytedance/deer-flow#9123</code></a></span> — 将消息通道入站附件拉取的 <code>httpx.AsyncClient</code> 改为按需懒创建并通过 <code>asyncio.to_thread</code> 移出 Gateway asyncio 事件循环，跳过内联字节附件的同步 TLS 证书加载开销。',
      pr2:
        '<span class="pr-head"><a href="https://github.com/stablyai/orca/pull/61193" target="_blank" rel="noopener noreferrer"><code>stablyai/orca#61193</code></a> <span class="pr-note">（源自 <a href="https://github.com/stablyai/orca/pull/54832" target="_blank" rel="noopener noreferrer">#54832</a>）</span></span> — 为插件 <code>statusBarItems</code> 新增声明式 <code>left</code>/<code>right</code> 布局对齐，完善 Manifest v2 Schema、最低宿主版本约束与纯展示字段更新免重审逻辑。',
      pr3:
        '<span class="pr-head"><a href="https://github.com/NousResearch/hermes-agent/pull/166303" target="_blank" rel="noopener noreferrer"><code>NousResearch/hermes-agent#166303</code></a> <span class="pr-note">（源自 <a href="https://github.com/NousResearch/hermes-agent/pull/166259" target="_blank" rel="noopener noreferrer">#166259</a>）</span></span> — 修复后台非路由 Review Fork 丢失静态系统提示词缓存前缀的问题，使 Fork Agent 复用父会话预热的 Prompt Cache。',
      pr4:
        '<span class="pr-head"><a href="https://github.com/QwenLM/qwen-code/pull/19500" target="_blank" rel="noopener noreferrer"><code>QwenLM/qwen-code#19500</code></a></span> — 加固 browser-use native-host 测试 Harness，防止子进程退出后的延迟写入触发未捕获 stdin <code>EPIPE</code> 与流回收竞态异常。',
      pr5:
        '<span class="pr-head"><a href="https://github.com/amosblomqvist/learnharness/pull/1216" target="_blank" rel="noopener noreferrer"><code>amosblomqvist/learnharness#1216</code></a></span> — 修复 Claude Code CLI 跨平台可执行文件解析（覆盖 PATH、WinGet 与 Scoop），自动选取首个满足最低版本要求的可执行程序。',
      interestsHeading: "研究与工程方向",
      interest1:
        "<strong>Agent Harness 与运行时工程</strong> — 任务级执行编排、Prompt Cache 友好的 Agent Fork、Skill 渐进式上下文加载与回归门禁驱动的受控演进。",
      interest2:
        "<strong>沙箱隔离与系统可靠性</strong> — Docker / gVisor 隔离执行环境、租约调度与幂等容错恢复、高可靠 IPC 与工具测试 Harness。",
      interest3:
        "<strong>AI 应用与插件系统</strong> — 声明式插件契约与 Schema 治理、桌面/远端多 Agent 协作流与跨平台 Coding Agent 工具链。",
      interest4:
        "<strong>神经符号多模态检索</strong> — 结合 DuckDB / nsQL 符号时空约束与 VLM 视觉证据核验，解决复杂细粒度视频检索问题。",
      footerCopy: "© 2026 胡自骏",
      footerEmail: "邮箱",
    },
  };

  function applyLang(lang, persist = true) {
    const target = lang === "zh" ? "zh" : "en";
    const dict = I18N[target];

    document.documentElement.lang = dict.htmlLang;
    document.documentElement.dataset.lang = target;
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

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-set-lang") === target;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) {
      try {
        localStorage.setItem("lang", target);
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

  const initialLang = document.documentElement.dataset.lang === "zh" ? "zh" : "en";
  applyLang(initialLang, false);
})();
