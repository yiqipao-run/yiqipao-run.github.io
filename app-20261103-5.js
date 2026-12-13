const importedItems = Array.isArray(window.YIQIPAO_ARTICLES) ? window.YIQIPAO_ARTICLES : [];
const supplementalItems = [
  {
    "title": "周报：12.7-12.13",
    "category": "一起跑周报",
    "date": "2026-12-13",
    "image": "assets/weekly-2026-12-13.webp",
    "summary": "做人呢，最紧要be Positive",
    "url": "https://mp.weixin.qq.com/s/EVd39w-NsECSZwirJU_4mA",
    "readCount": 0,
    "likeCount": 0
  },
  {
    "title": "上马三十而立，我们一起跑",
    "category": "其他",
    "date": "2026-12-11",
    "image": "assets/shanghai-marathon-recap-2026.webp",
    "summary": "上海马拉松三十周年，一起跑回顾从赛前筹备到赛道应援的点滴。",
    "url": "https://mp.weixin.qq.com/s/zCH5hoDFHb5tF6wCTobN8w",
    "readCount": 0,
    "likeCount": 0
  },
  {
    "title": "周报：11.30-12.6",
    "category": "一起跑周报",
    "date": "2026-12-07",
    "image": "assets/weekly-2026-12-07.webp",
    "summary": "上海马拉松、冬季训练营及第9届元旦滨江迎新跑报名消息。",
    "url": "https://mp.weixin.qq.com/s/4Hz207AUoujz6MeXFrxwEQ",
    "readCount": 0,
    "likeCount": 0
  },
  {
    "title": "【上马补给加油站】一起跑，不见不散！",
    "category": "其他",
    "date": "2026-12-04",
    "image": "assets/shanghai-marathon-aid-station-2026.webp",
    "summary": "一起跑在上海马拉松约 31.5 公里处为跑友补给、加油。",
    "url": "https://mp.weixin.qq.com/s/Y2T2s0nkhgdCbpROzO0TrA",
    "readCount": 0,
    "likeCount": 0
  },
  {
    "title": "周报：11.23-11.29",
    "category": "一起跑周报",
    "date": "2026-12-01",
    "image": "assets/weekly-2026-12-01.webp?v=2",
    "summary": "冬季训练营报名及上海马拉松「一起跑」补给点消息。",
    "url": "https://mp.weixin.qq.com/s/BqO_gGkzjJbK8GCSp0G8Sg",
    "readCount": 0,
    "likeCount": 0
  },
  {
    title: "【训练营】跑步，从第一步开始",
    category: "训练营",
    date: "2026-11-25",
    summary: "从跑步新手到有比赛目标的跑友，冬季训练营常见问题解答。",
    url: "https://mp.weixin.qq.com/s/JmWzIz8nItHfvvqD30R6pg",
    image: "https://mmbiz.qpic.cn/mmbiz_jpg/5NBvdAibibnFSd6icOIWCLOCXicOz4Sy5dyqw2ovEpNYuNiaZQYUVFrFyxqMObYkfaGibia8yqmQU89jwcxz3gwry1Sn3UllEKsO5yGNqUn3mAEnxo/0?wx_fmt=jpeg",
    readCount: 0,
    likeCount: 0,
  },
  {
    title: "周报：11.16-11.22",
    category: "一起跑周报",
    date: "2026-11-24",
    summary: "冬季训练营报名、跑友比赛 PB 和上海马拉松一起跑补给点。",
    url: "https://mp.weixin.qq.com/s/TZEoOQ6ZeUXl8MasfHg0hA",
    image: "",
    readCount: 0,
    likeCount: 0,
  },
  {
    title: "【对话】熊大：破过三，才知道最爱还是山野",
    category: "人物",
    date: "2026-11-21",
    image: "https://mmbiz.qpic.cn/mmbiz_jpg/5NBvdAibibnFQSJcEDMOPwtB4YJmenm0LjgYHQ1FIkia9OCXjvWqu1bgAibXlVlIo2fLB21JyP4qPNyxNJrtNy5bfkibvHjtnJBcmecLkfZ0uAvo/0?wx_fmt=jpeg",
    summary: "跑在山里",
    url: "https://mp.weixin.qq.com/s/DkpZ3j0VDuxL0uRRZnmTdg",
    readCount: 0,
    likeCount: 0,
  },
  {
    title: "【训练营】冬季训练营开始报名啦！",
    category: "训练营",
    date: "2026-11-17",
    image: "https://mmbiz.qpic.cn/mmbiz_jpg/5NBvdAibibnFSd6icOIWCLOCXicOz4Sy5dyqw2ovEpNYuNiaZQYUVFrFyxqMObYkfaGibia8yqmQU89jwcxz3gwry1Sn3UllEKsO5yGNqUn3mAEnxo/0?wx_fmt=jpeg",
    summary: "2026冬季训练营开始报名啦！",
    url: "https://mp.weixin.qq.com/s/fuwmjTFyfMBEWw5GvaVLoQ",
    readCount: 0,
    likeCount: 0,
  },
  {
    title: "周报：11.9-11.15",
    category: "一起跑周报",
    date: "2026-11-15",
    image: "https://mmbiz.qpic.cn/sz_mmbiz_jpg/5NBvdAibibnFTfa9qgWvb1fCR93cMADhn4bUlibKLN3sVdOF3gk5cdOibtU7UMPItkGtWA9ZU3JXbnkQH0J8tpemVpBoBvltUpjNNcEHWguKaRY/0?wx_fmt=jpeg",
    summary: "周末天气给力",
    url: "https://mp.weixin.qq.com/s/bfIMDGzK16_6ZrE0V-Ko8Q",
    readCount: 0,
    likeCount: 0,
  },
  {
    title: "周报11.2-11.8",
    category: "一起跑周报",
    date: "2026-11-11",
    image: "https://mmbiz.qpic.cn/mmbiz_jpg/5NBvdAibibnFSATFCl2H3s47yzic0qSVyWMYFHJmzicicSZoib72S4qhOic2wXHJlN3FyHodt6ib8OibDyqzF5UobgLoOj2PCbkPicqQcuRxfJN8MbUCI/0?wx_fmt=jpeg",
    summary: "上马不到一个月倒计时啦：）",
    url: "https://mp.weixin.qq.com/s/OciywLFrNcuS6BlbiDjZdw",
    readCount: 0,
    likeCount: 0,
  },
  {
    title: "跑团档案使用指南/小技巧",
    category: "其他",
    date: "2026-11-03",
    image: "https://mmbiz.qpic.cn/sz_mmbiz_jpg/5NBvdAibibnFQkiciczXtbQrIORe8Pzd2V3ibGyXSlx4gtgBjJGEfDcFXxVjficYcibcGgn4Y0BtPCsXu73BrYTvgJSAiakdgiccORXG6aJvsPNP3pic4/0?wx_fmt=jpeg",
    summary: "从约跑号 001 到 1391，一起了解跑团十多年来沉淀的历史与档案，以及视频画面比例的调整方法。Enjoy!",
    url: "https://mp.weixin.qq.com/s/PUy-GCMXcbL5Qy0JdYky6Q",
    readCount: 0,
    likeCount: 0,
  },
  {
    title: "周报：10.26-11.1",
    category: "一起跑周报",
    date: "2026-11-02",
    image: "assets/weekly.png",
    summary: "点击查看公众号原文。",
    url: "https://mp.weixin.qq.com/s/3VBPsQXIyIUs2Hix77zALw",
    readCount: 0,
    likeCount: 0,
  },
  {
    title: "网站上线啦：）",
    category: "其他",
    date: "2026-10-31",
    image: "assets/article-2026-10-31-site-launch.jpg",
    summary: "点击查看公众号原文。",
    url: "https://mp.weixin.qq.com/s/uXfjZ89oodHBdEkKS4rx2w",
    readCount: 0,
    likeCount: 0,
  },
  {
    title: "一起跑跑团档案",
    category: "其他",
    date: "2026-10-31",
    image: "assets/article-2026-10-31-archive-entry.jpg",
    summary: "点击查看公众号原文。",
    url: "https://mp.weixin.qq.com/s/rdy_f03ctM7RtGxNiH6ovw",
    readCount: 0,
    likeCount: 0,
  },
  {
    title: "老梅约跑，一起跑",
    category: "人物",
    date: "2016-10-23",
    image: "assets/laomei-2016.jpg",
    summary: "介绍世纪公园跑友熟悉的老梅，以及他的跑步经历、训练理念与老梅约跑的故事。",
    url: "https://mp.weixin.qq.com/s?__biz=MzI1MDMxOTU5OQ%3D%3D&mid=2247484607&idx=1&sn=75cf6f67c08081904edd92eb4dd93518",
    readCount: 0,
    likeCount: 0,
  },
];
const sourceItems = [...importedItems, ...supplementalItems]
  .sort((left, right) => (right.date || "0000-00-00").localeCompare(left.date || "0000-00-00"));
const itemFixes = {
  "https://mp.weixin.qq.com/s/v7-6_RwLs2kG3cSxyRvabw": { date: "2026-05-24", category: "一起跑周报" },
  "https://mp.weixin.qq.com/s/PeNdRHX7CDJ63QdN-XvnMA": { date: "2026-03-31", category: "训练营" },
  "https://mp.weixin.qq.com/s/_C-_qGyNDtaHcrPNLoNM5A": { date: "2025-12-10", category: "训练营" },
  "https://mp.weixin.qq.com/s/yBQ2CThhtf-3GtH7Gwfj-A": { date: "2025-10-05", category: "一起跑周报" },
  "https://mp.weixin.qq.com/s/nqlDbk2mjkhiEgGvbPjLHg": { date: "2025-09-29", category: "一起跑周报" },
  "https://mp.weixin.qq.com/s/N4XYfiR2y2aOKdKzqLKFsA": { date: "2025-09-28", category: "一起跑周报" },
  "https://mp.weixin.qq.com/s/kY3ZZ082xENP6O7A7I5qeA": { date: "2024-02-19", category: "其他" },
  "https://mp.weixin.qq.com/s/8eDuH3YeN0NZA908JCQ0ew": { date: "2024-01-15", category: "其他" },
  "https://mp.weixin.qq.com/s/t50Z039W0eAihboa8BlWIg": { date: "2024-01-10", category: "其他" },
  "https://mp.weixin.qq.com/s/RJZ22zLwpDMAg427iX2wzA": { category: "训练营" },
  "https://mp.weixin.qq.com/s/OZNicbZ9kVmN_Bye4dJ14A": { category: "其他" },
  "https://mp.weixin.qq.com/s/0fEXh24TbRkpxT_5LZKfIA": { category: "其他" },
  "https://mp.weixin.qq.com/s/TjuElJ1KvlH-yAXRNBckuQ": { category: "其他" },
  "https://mp.weixin.qq.com/s/FadQtITui-GyGHvon-cBpw": { category: "其他" },
  "https://mp.weixin.qq.com/s/Qvagbw8VFMp0N_Ry3PRhxg": { category: "其他" },
};
const personDates = new Set([
  "2025-11-18", "2025-11-02",
  "2024-09-24",
  "2017-09-22",
  "2016-05-20", "2016-05-21", "2016-05-23", "2016-05-24", "2016-05-27",
  "2016-06-03", "2016-06-06",
  "2016-08-18", "2016-09-06", "2016-09-28",
  "2016-10-20", "2016-10-21",
  "2016-11-24", "2016-11-25", "2016-11-28", "2016-11-29", "2016-11-30",
  "2016-12-01", "2016-12-02", "2016-12-03", "2016-12-04", "2016-12-05",
  "2016-12-06", "2016-12-07", "2016-12-08", "2016-12-09", "2016-12-13",
]);
const items = sourceItems.map((item) => {
  const fixedItem = { ...item, ...(itemFixes[item.url] || {}) };
  const category = personDates.has(fixedItem.date) || fixedItem.category === "人物对话"
    ? "人物"
    : fixedItem.category;
  return { ...fixedItem, category };
});
const categories = ["全部", "一起跑周报", "年度接力赛", "人物", "训练营", "其他"];
const categoryLabels = { "一起跑周报": "周报" };

const englishCategories = {
  "全部": "All",
  "一起跑周报": "Weekly Recaps",
  "年度接力赛": "Annual Relay",
  "人物": "Runner Profiles",
  "训练营": "Training Camps",
  "其他": "Other",
};

let language = "zh-CN";
const translate = (chinese, english) => language === "en" ? english : chinese;
const categoryLabel = (category) => translate(categoryLabels[category] || category, englishCategories[category] || category);

function formatMonth(value, includeYear = false) {
  const date = new Date(`${value}-01T00:00:00`);
  const options = {month: includeYear ? "long" : "short"};
  if (includeYear) options.year = "numeric";
  return new Intl.DateTimeFormat(language, options).format(date);
}

const fallbackImages = {
  "一起跑周报": "assets/weekly.png",
  "年度接力赛": "assets/relay.png",
  "人物": "assets/interview.jpeg",
  "训练营": "assets/training.png",
  "其他": "assets/relay.png",
};

let activeCategory = "全部";
let activeDate = "";
let query = "";
let currentPage = 1;
const pageSize = 4;

const filters = document.querySelector(".filters");
const list = document.querySelector("#content-list");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty-state");
const dateList = document.querySelector("#date-list");
const clearDate = document.querySelector("#clear-date");
const pager = document.querySelector("#pager");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDate(date) {
  if (!date) return translate("日期待补", "Date unknown");
  return new Intl.DateTimeFormat(language, { year: "numeric", month: "long", day: "numeric" })
    .format(new Date(`${date}T00:00:00`));
}

function renderFilters() {
  filters.innerHTML = categories.map((category) => `
    <button type="button" class="filter-button ${category === activeCategory ? "active" : ""}" data-category="${category}">${categoryLabel(category)}</button>
  `).join("");
}

function filteredItems() {
  const normalizedQuery = query.toLowerCase();
  return items.filter((item) => {
    const matchesCategory = activeCategory === "全部" || item.category === activeCategory;
    const matchesDate = !activeDate || (activeDate === "unknown" ? !item.date : item.date.startsWith(activeDate));
    const haystack = `${item.title} ${item.summary} ${item.category}`.toLowerCase();
    return matchesCategory && matchesDate && haystack.includes(normalizedQuery);
  });
}

function renderItems() {
  const results = filteredItems();
  const pageCount = Math.max(1, Math.ceil(results.length / pageSize));
  currentPage = Math.min(currentPage, pageCount);
  const start = (currentPage - 1) * pageSize;
  const pageItems = results.slice(start, start + pageSize);
  const dateLabel = activeDate === "unknown" ? translate("日期待补", "Date unknown") : activeDate ? formatMonth(activeDate, true) : translate("全部内容", "All articles");

  const totalLabel = translate(`共 ${results.length} 篇`, `${results.length} ${results.length === 1 ? "article" : "articles"}`);
  const pageLabel = translate(`第 ${currentPage}/${pageCount} 页`, `Page ${currentPage} of ${pageCount}`);
  count.textContent = [dateLabel, totalLabel, ...(results.length ? [pageLabel] : [])].join(" · ");
  empty.hidden = results.length > 0;

  list.innerHTML = pageItems.map((item) => {
    const fallback = fallbackImages[item.category] || fallbackImages.其他;
    const image = item.image || fallback;
    return `
      <article class="content-card">
        <img src="${escapeHtml(image)}" data-fallback="${escapeHtml(fallback)}" alt="${escapeHtml(item.title)}" loading="lazy" referrerpolicy="no-referrer" />
        <div>
          <div class="card-topline"><span class="pill">${escapeHtml(categoryLabel(item.category))}</span><span>${formatDate(item.date)}</span></div>
          <h3 lang="zh-CN">${escapeHtml(item.title)}</h3>
          <p lang="zh-CN">${escapeHtml(item.summary)}</p>
          <a class="card-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${translate("阅读公众号原文", "Read on WeChat")} <span aria-hidden="true">→</span></a>
        </div>
      </article>`;
  }).join("");

  list.querySelectorAll("img[data-fallback]").forEach((image) => {
    image.addEventListener("error", () => {
      if (image.src.endsWith(image.dataset.fallback)) return;
      image.src = image.dataset.fallback;
    }, { once: true });
  });

  pager.hidden = results.length <= pageSize;
  pager.innerHTML = results.length > pageSize ? `
    <button type="button" data-page="prev" ${currentPage === 1 ? "disabled" : ""}>${translate("上一页", "Previous")}</button>
    <span>${currentPage} / ${pageCount}</span>
    <button type="button" data-page="next" ${currentPage === pageCount ? "disabled" : ""}>${translate("下一页", "Next")}</button>
  ` : "";
}

function renderDates() {
  const months = new Map();
  let missingDates = 0;

  items.forEach((item) => {
    if (!item.date) {
      missingDates += 1;
      return;
    }
    const month = item.date.slice(0, 7);
    months.set(month, (months.get(month) || 0) + 1);
  });

  const years = [...new Set([...months.keys()].map((month) => month.slice(0, 4)))].sort((a, b) => b.localeCompare(a));
  dateList.innerHTML = years.map((year) => {
    const yearMonths = [...months.entries()]
      .filter(([month]) => month.startsWith(year))
      .sort(([left], [right]) => right.localeCompare(left));
    return `
      <div class="date-year">
        <strong>${year}</strong>
        <div class="date-months">
          ${yearMonths.map(([value, total]) => `
            <button type="button" class="date-button ${activeDate === value ? "active" : ""}" data-date="${value}">
              <span>${formatMonth(value)}</span><small>${total}</small>
            </button>
          `).join("")}
        </div>
      </div>`;
  }).join("") + (missingDates ? `
    <button type="button" class="date-button unknown-date ${activeDate === "unknown" ? "active" : ""}" data-date="unknown">
      <span>${translate("日期待补", "Date unknown")}</span><small>${missingDates}</small>
    </button>
  ` : "");
  clearDate.hidden = !activeDate;
}

function refresh() {
  renderFilters();
  renderDates();
  renderItems();
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  currentPage = 1;
  refresh();
});

dateList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-date]");
  if (!button) return;
  activeDate = activeDate === button.dataset.date ? "" : button.dataset.date;
  currentPage = 1;
  refresh();
});

clearDate.addEventListener("click", () => {
  activeDate = "";
  currentPage = 1;
  refresh();
});

document.querySelector("#search").addEventListener("input", (event) => {
  query = event.target.value.trim();
  currentPage = 1;
  renderItems();
});

pager.addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");
  if (!button || button.disabled) return;
  currentPage += button.dataset.page === "next" ? 1 : -1;
  renderItems();
  document.querySelector("#archive").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-filter-link]").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filterLink;
    activeDate = "";
    query = "";
    currentPage = 1;
    document.querySelector("#search").value = "";
    refresh();
    document.querySelector("#archive").scrollIntoView({ behavior: "smooth" });
  });
});

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("#main-nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});

const textTranslations = Array.from(document.querySelectorAll("[data-en]"), (element) => ({
  element, chinese: element.textContent, english: element.dataset.en,
}));
const attributeTranslations = ["aria-label", "alt", "placeholder"].flatMap((attribute) =>
  Array.from(document.querySelectorAll(`[data-en-${attribute}]`), (element) => ({
    element, attribute, chinese: element.getAttribute(attribute), english: element.getAttribute(`data-en-${attribute}`),
  })),
);
const languageButtons = document.querySelectorAll("[data-language]");
const chineseTitle = document.title;
const description = document.querySelector('meta[name="description"]');
const chineseDescription = description.content;

function applyLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.title = translate(chineseTitle, "Yiqipao Running Club | Health · Happiness · Sharing");
  description.content = translate(chineseDescription, "Yiqipao Running Club in Shanghai: weekly recaps, annual relays, runner profiles and training camps.");
  textTranslations.forEach(({element, chinese, english}) => {
    element.textContent = translate(chinese, english);
  });
  attributeTranslations.forEach(({element, attribute, chinese, english}) => {
    element.setAttribute(attribute, translate(chinese, english));
  });
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  refresh();
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const url = new URL(window.location.href);
    if (button.dataset.language === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
    applyLanguage(button.dataset.language);
  });
});

applyLanguage(new URL(window.location.href).searchParams.get("lang") === "en" ? "en" : "zh-CN");
