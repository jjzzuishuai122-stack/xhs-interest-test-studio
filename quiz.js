"use strict";

const STREAMLIT_MODE = window.__STREAMLIT_MODE__ === true;
const AXES = ["novelty", "depth", "social", "spontaneity"];
const AXIS_META = {
  novelty: { label: "新鲜探索", weight: 1.12 },
  depth: { label: "深度投入", weight: 1.18 },
  social: { label: "分享连接", weight: 0.92 },
  spontaneity: { label: "临场随性", weight: 0.82 }
};

const AXIS_INSIGHTS = {
  novelty: {
    high: [
      "你对「没试过」的抵抗力很低。新鲜的场景和玩法，会让注意力瞬间亮起来。",
      "你靠变化确认自己还在认真生活，未知感对你更像燃料，而不是风险。"
    ],
    low: [
      "你不需要不断换花样。熟悉的节奏和对味的细节，反而更能让你进入状态。",
      "你更看重一件事是否耐看、耐用、值得反复进入，而不是它是否最新。"
    ],
    balanced: [
      "你愿意尝鲜，但不会被新鲜感牵着走。好不好玩，最终还是由自己的感受决定。",
      "你对变化保持开放，同时保留了自己的判断标准。"
    ]
  },
  depth: {
    high: [
      "你很难只停在「感觉不错」。一旦在意，就会想把背后的原因和方法弄明白。",
      "越是有层次的东西，越容易让你投入。你享受从表面走到门道里的过程。"
    ],
    low: [
      "你更重视当下的体感，不需要把每一次喜欢都变成研究项目。",
      "对你来说，参与本身比建立体系更重要，舒服和有趣已经足够。"
    ],
    balanced: [
      "你会在感受和思考之间切换：既愿意深入一点，也不会让分析盖过体验。",
      "你既能享受当下，也能在必要时认真复盘。"
    ]
  },
  social: {
    high: [
      "分享和回应会给你续电。一个能接住你兴奋点的人，常常让体验直接翻倍。",
      "你不只是自己玩，也很擅长让别人进入状态。共同记忆对你很重要。"
    ],
    low: [
      "你保留自己的频道。没有观众也不影响投入，独处反而让你更清楚真实感受。",
      "你不靠热闹确认喜欢。舒服的边界和适当的距离，是你参与世界的一种能力。"
    ],
    balanced: [
      "你既能享受独处，也愿意和合适的人分享，不会为了合群勉强自己。",
      "你对关系保持开放，但分享与否，更多取决于对方是否同频。"
    ]
  },
  spontaneity: {
    high: [
      "你常常先行动，再解释。临时起意带来的现场感，比完美计划更让你心动。",
      "你相信很多答案只能边走边找，因此愿意给自己留一点不确定。"
    ],
    low: [
      "有准备会让你更安心，也更容易真正放松地享受过程。",
      "你喜欢在边界清楚的前提下投入。可控不是拘谨，而是你给热爱留出的稳定空间。"
    ],
    balanced: [
      "你能接受计划被改写，也会为重要体验留出基本准备，在自由和秩序之间切换。",
      "你不执着于完全掌控，也不会把自己完全交给随机。"
    ]
  }
};

const THEME_LABELS = {
  editorial: "编辑杂志",
  postcard: "旅行明信片",
  darkroom: "暗房胶片",
  night: "深夜电台",
  zine: "时尚拼贴",
  notebook: "手帐笔记",
  gallery: "艺术画廊",
  candy: "奶油糖果",
  arcade: "像素街机",
  botanical: "植物图鉴",
  brutalist: "粗野主义",
  cinema: "午夜影院"
};

const quizState = {
  payload: null,
  index: 0,
  answers: [],
  result: null
};

const app = document.getElementById("quizApp");
const toastNode = document.getElementById("quizToast");
let advanceTimer = null;

document.addEventListener("DOMContentLoaded", initQuiz);

async function initQuiz() {
  try {
    const encoded = new URLSearchParams(window.location.hash.slice(1)).get("test")
      || new URLSearchParams(window.location.search).get("test")
      || window.__TEST_PARAM__
      || "";
    if (!encoded) throw new Error("MISSING_PAYLOAD");
    const brandLink = document.querySelector(".quiz-brand");
    if (brandLink) {
      brandLink.href = STREAMLIT_MODE ? currentPublicUrl().split("?")[0] : "index.html";
      brandLink.addEventListener("click", (event) => {
        if (STREAMLIT_MODE) {
          event.preventDefault();
          try {
            window.top.location.href = brandLink.href;
          } catch (error) {
            window.location.href = brandLink.href;
          }
        }
      });
    }
    const payload = await decodeQuizPayload(encoded);
    validatePayload(payload);
    quizState.payload = payload;
    quizState.answers = Array(payload.questions.length).fill(null);
    document.title = `${payload.title}｜兴趣人格实验室`;
    document.documentElement.style.setProperty("--accent", safeColor(payload.accent));
    document.body.dataset.theme = safeTheme(payload.theme);
    renderIntro();
  } catch (error) {
    console.error(error);
    renderInvalidLink();
  }
}

function validatePayload(payload) {
  if (
    !payload ||
    !Array.isArray(payload.questions) ||
    !payload.questions.length ||
    !Array.isArray(payload.results) ||
    !payload.results.length
  ) {
    throw new Error("INVALID_PAYLOAD");
  }
  payload.questions.forEach((question) => {
    if (!question.prompt || !Array.isArray(question.options) || !question.options.length) {
      throw new Error("INVALID_QUESTION");
    }
  });
}

function renderInvalidLink() {
  const homeHref = STREAMLIT_MODE ? currentPublicUrl().split("?")[0] : "index.html";
  app.innerHTML = `
    <section class="invalid-card">
      <div class="invalid-icon">?</div>
      <h1>这份测试暂时打不开</h1>
      <p>链接可能不完整，或在复制时被截断了。请回到内容工作台，重新生成答题链接后再试。</p>
      <a href="${escapeHTML(homeHref)}">返回内容工作台</a>
    </section>
  `;
}

function renderIntro() {
  const test = quizState.payload;
  const introTail = removeLeadingHook(test.intro || "", test.hook || "");
  app.innerHTML = `
    <section class="quiz-intro">
      <div class="intro-art">
        <div class="intro-art-top">
          <span class="intro-kicker">XHS INTEREST TEST · ${escapeHTML(test.packName || "兴趣")}</span>
          <span class="intro-style">${escapeHTML(test.styleLabel || "趣味测试")} · ${escapeHTML(THEME_LABELS[safeTheme(test.theme)])}</span>
        </div>
        <span class="intro-emoji">${escapeHTML(test.packEmoji || "✨")}</span>
        <p class="intro-topic">你的「${escapeHTML(test.topic)}」隐藏人格</p>
        <h1>${escapeHTML(test.title)}</h1>
        <div class="intro-art-bottom">
          <span><strong>${test.questions.length} 道选择题</strong> · ${test.results.length} 种结果</span>
          <span>没有标准答案 · 凭第一直觉选择</span>
        </div>
      </div>
      <div class="intro-content">
        <span class="intro-label">READY TO FIND YOUR TYPE?</span>
        <p class="intro-hook">${escapeHTML(test.hook || `看看你在「${test.topic}」里更像哪一种人。`)}</p>
        <p class="intro-copy">${escapeHTML(introTail || "选最接近日常状态的一项，不用想太久。")}</p>
        <div class="intro-stats">
          <div class="intro-stat"><strong>${test.questions.length}</strong><span>道选择题</span></div>
          <div class="intro-stat"><strong>${test.results.length}</strong><span>种兴趣人格</span></div>
          <div class="intro-stat"><strong>≈2</strong><span>分钟完成</span></div>
        </div>
        <div class="result-preview">
          <span>你可能是其中一种</span>
          <div class="result-preview-list">
            ${test.results.map((result) => `<span class="result-preview-chip">${escapeHTML(result.name)}</span>`).join("")}
          </div>
        </div>
        <button class="start-button" type="button" data-action="start">
          <span>开始测试</span>
          <span>START →</span>
        </button>
      </div>
    </section>
  `;
  bindActions();
}

function startQuiz() {
  quizState.index = 0;
  quizState.answers = Array(quizState.payload.questions.length).fill(null);
  quizState.result = null;
  renderQuestion();
}

function renderQuestion() {
  clearTimeout(advanceTimer);
  const test = quizState.payload;
  const question = test.questions[quizState.index];
  const selectedIndex = quizState.answers[quizState.index];
  const progress = Math.round(((quizState.index + 1) / test.questions.length) * 100);

  app.innerHTML = `
    <section class="question-screen">
      <div class="progress-row">
        <div class="progress-copy">
          <strong>${String(quizState.index + 1).padStart(2, "0")}</strong>
          <span>/ ${String(test.questions.length).padStart(2, "0")}</span>
        </div>
        <span class="progress-topic">${escapeHTML(test.topic)} · 兴趣偏好测试</span>
      </div>
      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width:${progress}%"></div>
      </div>
      <article class="question-card">
        <span class="question-kicker">QUESTION ${String(quizState.index + 1).padStart(2, "0")}</span>
        <h1>${escapeHTML(question.prompt)}</h1>
        <div class="option-list" role="group" aria-label="选择一个答案">
          ${question.options.map((option, index) => `
            <button
              class="option-button ${selectedIndex === index ? "selected" : ""}"
              type="button"
              data-action="answer"
              data-option="${index}"
              aria-pressed="${selectedIndex === index}"
              ${selectedIndex !== null ? "disabled" : ""}
            >
              <span class="option-letter">${escapeHTML(option.letter || String.fromCharCode(65 + index))}</span>
              <span class="option-text">${escapeHTML(option.text)}</span>
              <span class="option-check" aria-hidden="true">✓</span>
            </button>
          `).join("")}
        </div>
        <div class="question-bottom">
          ${quizState.index > 0
            ? `<button class="back-button" type="button" data-action="back">← 返回上一题</button>`
            : `<span class="answer-hint">建议凭第一感受作答</span>`}
          <span class="answer-hint">${selectedIndex !== null ? "已选择，正在进入下一题…" : "点击一个选项继续"}</span>
        </div>
      </article>
    </section>
  `;
  bindActions();
}

function chooseAnswer(optionIndex) {
  if (quizState.answers[quizState.index] !== null) return;
  quizState.answers[quizState.index] = optionIndex;
  renderQuestion();

  const questionIndex = quizState.index;
  advanceTimer = window.setTimeout(() => {
    if (quizState.index !== questionIndex || quizState.answers[questionIndex] === null) return;
    if (questionIndex >= quizState.payload.questions.length - 1) {
      showResult();
    } else {
      quizState.index += 1;
      renderQuestion();
    }
  }, 230);
}

function goBack() {
  clearTimeout(advanceTimer);
  if (quizState.index <= 0) return;
  quizState.index -= 1;
  quizState.answers[quizState.index] = null;
  renderQuestion();
}

function showResult() {
  clearTimeout(advanceTimer);
  const scoredResult = calculateResult(quizState.payload, quizState.answers);
  quizState.result = scoredResult;
  renderResult();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function calculateResult(test, answerIndices) {
  const totals = Object.fromEntries(AXES.map((axis) => [axis, 0]));

  answerIndices.forEach((optionIndex, questionIndex) => {
    const option = test.questions[questionIndex].options[optionIndex];
    AXES.forEach((axis) => {
      totals[axis] += Number(option?.scores?.[axis]) || 0;
    });
  });

  const averages = Object.fromEntries(
    AXES.map((axis) => [axis, totals[axis] / Math.max(1, test.questions.length)])
  );

  const candidates = test.results.map((result, index) => {
    const vector = result.vector || {};
    const distance = AXES.reduce((sum, axis) => {
      const difference = averages[axis] - (Number(vector[axis]) || 0);
      return sum + difference * difference * AXIS_META[axis].weight;
    }, 0);
    const tieBreaker = (hashString(`${answerIndices.join("-")}|${result.id}|${index}`) % 1000) / 100000;
    return { result, index, score: distance + tieBreaker };
  });

  candidates.sort((a, b) => a.score - b.score);
  const rankedAxes = [...AXES].sort((a, b) => Math.abs(averages[b]) - Math.abs(averages[a]));
  const axisReadings = rankedAxes.slice(0, 2).map((axis, index) => ({
    axis,
    label: AXIS_META[axis].label,
    value: averages[axis],
    text: getAxisInsight(axis, averages[axis], answerIndices, index)
  }));

  return {
    ...candidates[0].result,
    resultIndex: candidates[0].index,
    averages,
    axisReadings,
    answerCode: makeAnswerCode(answerIndices, candidates[0].result.id)
  };
}

function getAxisInsight(axis, value, answerIndices, offset) {
  const level = value > 0.35 ? "high" : value < -0.35 ? "low" : "balanced";
  const options = AXIS_INSIGHTS[axis][level];
  const index = (hashString(`${answerIndices.join("")}|${axis}`) + offset) % options.length;
  return options[index];
}

function renderResult() {
  const test = quizState.payload;
  const result = quizState.result;
  const resultNumber = String(result.resultIndex + 1).padStart(2, "0");
  const totalNumber = String(test.results.length).padStart(2, "0");
  const metrics = AXES.map((axis) => {
    const percentage = clamp(Math.round(50 + ((result.averages[axis] || 0) / 2) * 46), 5, 95);
    return `
      <div class="metric-row">
        <span>${AXIS_META[axis].label}</span>
        <div class="metric-track"><div class="metric-fill" style="width:${percentage}%"></div></div>
        <em>${percentage}</em>
      </div>
    `;
  }).join("");

  app.innerHTML = `
    <section class="result-screen">
      <div class="result-eyebrow">YOUR INTEREST TYPE IS READY</div>
      <article class="result-hero">
        <div class="result-visual">
          <span class="result-code">RESULT ${resultNumber} / ${totalNumber}</span>
          <span class="result-emoji">${escapeHTML(test.packEmoji || "✨")}</span>
          <span class="result-code-number">${resultNumber}</span>
        </div>
        <div class="result-heading">
          <span>${escapeHTML(test.topic)} · HIDDEN TYPE</span>
          <h1>${escapeHTML(result.name)}</h1>
          <p>${escapeHTML(result.tagline)}</p>
        </div>
      </article>
      <div class="result-main">
        <div class="result-description">
          <h2>你的兴趣底色</h2>
          <p>${escapeHTML(result.description)}</p>
          <div class="result-keywords">
            ${(result.keywords || []).map((keyword) => `<span>${escapeHTML(keyword)}</span>`).join("")}
          </div>
          <blockquote class="result-quote">“${escapeHTML(result.catchphrase || result.selfIntro)}”</blockquote>
          <div class="result-insight">
            <strong>这次答案里的两个线索</strong>
            ${(result.axisReadings || []).map((reading) => `
              <div class="insight-item">
                <span>${escapeHTML(reading.label)}</span>
                <p>${escapeHTML(reading.text)}</p>
              </div>
            `).join("")}
          </div>
          <div class="result-details">
            <div class="result-detail">
              <span>最容易被什么吸引</span>
              <p>${escapeHTML(result.attraction || "有真实感、能让你产生自己判断的内容。")}</p>
            </div>
            <div class="result-detail">
              <span>你的高光场景</span>
              <p>${escapeHTML(result.scene || result.selfIntro)}</p>
            </div>
            <div class="result-detail">
              <span>隐藏优势</span>
              <p>${escapeHTML(result.gift)}</p>
            </div>
            <div class="result-detail">
              <span>需要留意的卡点</span>
              <p>${escapeHTML(result.blindspot)}</p>
            </div>
            <div class="result-detail">
              <span>更合拍的搭档</span>
              <p>${escapeHTML(result.match || "和懂得尊重你节奏的人相处最舒服。")}</p>
            </div>
            <div class="result-detail">
              <span>热爱续航方式</span>
              <p>${escapeHTML(result.recharge || "给自己留一点不被催促的空间。")}</p>
            </div>
            <div class="result-detail">
              <span>一句自我介绍</span>
              <p>${escapeHTML(result.selfIntro)}</p>
            </div>
            <div class="result-detail">
              <span>兴趣暗号</span>
              <p>${escapeHTML(result.answerCode)}</p>
            </div>
          </div>
          <div class="result-actions">
            <button class="retake-button" type="button" data-action="retake">重新测一次</button>
            <button class="share-result-button" type="button" data-action="share-result">分享这份测试</button>
            <button class="copy-result-button" type="button" data-action="copy-result">复制我的结果</button>
          </div>
        </div>
        <aside class="result-side">
          <div class="answer-code-card">
            <small>YOUR TYPE CODE</small>
            <strong>${escapeHTML(result.answerCode)}</strong>
            <p>你的选择组合暗号。截图发到评论区，看看有没有同款人格。</p>
          </div>
          <div class="metric-card">
            <strong>你的选择倾向</strong>
            ${metrics}
          </div>
        </aside>
      </div>
    </section>
  `;
  bindActions();
}

function bindActions() {
  app.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "start" || action === "retake") {
        startQuiz();
      } else if (action === "answer") {
        chooseAnswer(Number(button.dataset.option));
      } else if (action === "back") {
        goBack();
      } else if (action === "share-result") {
        shareQuiz();
      } else if (action === "copy-result") {
        copyResult();
      }
    });
  });
}

async function shareQuiz() {
  const test = quizState.payload;
  const shareData = {
    title: test.title,
    text: `我测出来是「${quizState.result.name}」，你也来试试。`,
    url: currentPublicUrl()
  };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }
  copyText(shareData.url, "测试链接已复制");
}

function copyResult() {
  const test = quizState.payload;
  const result = quizState.result;
  const text = [
    `我的「${test.topic}」兴趣人格是：${result.name}`,
    "",
    result.tagline,
    result.description,
    "",
    `“${result.catchphrase || result.selfIntro}”`,
    "",
    `最容易吸引我：${result.attraction || "有真实感、能形成自己判断的内容。"}`,
    `隐藏优势：${result.gift}`,
    `需要留意的卡点：${result.blindspot}`,
    `更合拍的搭档：${result.match || "懂得尊重彼此节奏的人。"}`,
    "",
    ...(result.axisReadings || []).map((reading) => `我的${reading.label}：${reading.text}`),
    "",
    `我的兴趣暗号：${result.answerCode}`,
    "仅供兴趣探索与娱乐。",
    "",
    currentPublicUrl()
  ].join("\n");
  copyText(text, "结果已复制");
}

function copyText(text, message) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(message))
      .catch(() => fallbackCopy(text, message));
    return;
  }
  fallbackCopy(text, message);
}

function fallbackCopy(text, message) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    showToast(message);
  } catch (error) {
    showToast("复制失败，请手动复制地址栏链接");
  }
  textarea.remove();
}

function currentPublicUrl() {
  const candidates = [];
  if (window.top && window.top !== window) candidates.push(() => window.top.location.href);
  if (window.parent && window.parent !== window) candidates.push(() => window.parent.location.href);
  candidates.push(() => window.location.href);
  for (const getUrl of candidates) {
    try {
      return new URL(getUrl()).href;
    } catch (error) {
      // try the next source
    }
  }
  return window.location.href;
}

function showToast(message) {
  toastNode.textContent = message;
  toastNode.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toastNode.classList.remove("show"), 2300);
}

async function decodeQuizPayload(encoded) {
  const dotIndex = encoded.indexOf(".");
  if (dotIndex < 1) throw new Error("INVALID_ENCODING");
  const kind = encoded.slice(0, dotIndex);
  const body = decodeBase64Url(encoded.slice(dotIndex + 1));
  let bytes = body;

  if (kind === "gz") {
    if (typeof DecompressionStream !== "function") {
      throw new Error("COMPRESSION_UNSUPPORTED");
    }
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
    bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  } else if (kind !== "raw") {
    throw new Error("UNKNOWN_ENCODING");
  }

  return JSON.parse(new TextDecoder().decode(bytes));
}

function decodeBase64Url(encoded) {
  const normalized = encoded.replaceAll("-", "+").replaceAll("_", "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

function removeLeadingHook(intro, hook) {
  if (!intro) return "";
  if (!hook) return intro;
  return intro.startsWith(hook) ? intro.slice(hook.length).trim() : intro;
}

function makeAnswerCode(answers, resultId) {
  const numeric = 100 + (hashString(`${answers.join("")}|${resultId}`) % 900);
  return `${resultId.slice(0, 3).toUpperCase()}-${numeric}`;
}

function hashString(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function safeColor(value) {
  return /^#[0-9a-f]{6}$/i.test(value || "") ? value : "#F3A27E";
}

function safeTheme(value) {
  return THEME_LABELS[value] ? value : "editorial";
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
