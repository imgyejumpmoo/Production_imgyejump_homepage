/* ==========================================================================
   임계점 (IMGYEJEOM) — Prototype Interactive Logic
   ========================================================================== */

const WORKS_DATA = [
  {
    id: "rainy-crosswalk",
    category: "short",
    catLabel: "SHORT NARRATIVE",
    title: "신호등이 바뀌기 전, 38초",
    client: "샘플 브랜드 A · 세로형 숏폼",
    year: "2026",
    ratio: "9:16",
    duration: "00:38",
    durationSec: 38,
    image: "assets/work-short-01.jpg",
    layout: "is-vertical",
    hook: "말없이 건너지 못한 횡단보도, 우산을 접는 단 한 번의 동작으로 끝까지 붙든 숏츠.",
    goal: "단순 할인 광고가 아니라 2030 타깃이 자발적으로 저장·공유하는 밤의 감성 브랜딩 숏폼 제작.",
    turning: "초반 2초에 제품 노출을 배제하고 '초록불인데 건너지 않는 사람'이라는 질문을 던져, 마지막 5초에 반전 카피와 함께 브랜드가 자연스럽게 회수되도록 설계.",
    credit: "9:16 Vertical · 38s · 연출 / 각본 / 촬영 / 색보정 · [프로토타입 샘플 데이터]",
    inquiryType: "숏츠·릴스"
  },
  {
    id: "silence-vessel",
    category: "brand",
    catLabel: "AD · BRAND FILM",
    title: "빛이 머무는 시간의 농도",
    client: "샘플 프래그런스 브랜드 · 런칭 필름",
    year: "2026",
    ratio: "2.39:1",
    duration: "01:24",
    durationSec: 84,
    image: "assets/work-brand-01.jpg",
    layout: "is-wide",
    hook: "향기를 설명하지 않고, 어둠을 가르는 한 줄기 오후의 빛과 물의 파동으로 감각을 각인.",
    goal: "신규 런칭 브랜드의 첫 인상을 '저렴한 신생'이 아닌 '시간이 축적된 오브제'로 포지셔닝.",
    turning: "내레이션을 과감히 지우고 유리병을 스치는 빛의 각도가 바뀌는 42초 지점에 사운드의 침묵을 배치해, 시청자의 몰입이 다시 브랜드명으로 수렴하게 구성.",
    credit: "2.39:1 Anamorphic · 84s · 디렉팅 / 촬영 / 사운드 디자인 · [프로토타입 샘플 데이터]",
    inquiryType: "광고·브랜드 필름"
  },
  {
    id: "meaning",
    category: "original",
    catLabel: "ORIGINAL",
    title: "의미부여",
    client: "임계점 오리지널 · 예고편 (로컬 연동)",
    year: "2024",
    ratio: "16:9",
    duration: "31:55",
    durationSec: 1915,
    image: "assets/thumb-meaning.jpg",
    videoSrc: "/videos/meaning.mov",
    layout: "is-third",
    hook: "무의미한 일상에 지쳐가던 현수가 가위에 눌린 밤, 자신을 누르는 ‘그녀’에게서 느낀 낯선 위로.",
    goal: "반복되는 무기력에 잠식된 인물이 가장 두려운 순간에 오히려 구원을 마주하는 역설적 감정을 담은 오리지널 단편.",
    turning: "공포로 시작된 가위눌림의 긴장이 꺾이는 찰나, ‘그녀’의 존재가 위협이 아닌 위로로 뒤집히는 감정적 임계점을 중심으로 연출.",
    credit: "2024 · 본편 31m 55s · 예고편 로컬 재생 · IMGYEJEOM ORIGINAL",
    inquiryType: "오리지널·협업"
  },
  {
    id: "undisturbed",
    category: "original",
    catLabel: "ORIGINAL",
    title: "방해받지 않으며",
    client: "임계점 오리지널 · 예고편 (로컬 연동)",
    year: "2024",
    ratio: "2.39:1",
    duration: "25:53",
    durationSec: 1553,
    image: "assets/thumb-undisturbed.jpg",
    videoSrc: "/videos/undisturbed.mov",
    layout: "is-third",
    hook: "과거의 아픔을 안고 새로운 시작을 꿈꾸는 여성이, 우연히 만난 한 남성과 함께 내면을 치유해 가는 여정.",
    goal: "상처를 극적으로 과장하기보다, 타인과의 조용한 마주침 속에서 진정한 자아를 회복해 가는 과정을 섬세하게 담아낸 오리지널 단편.",
    turning: "스스로를 닫아두던 주인공이 낯선 이의 시선 앞에서 처음으로 방어를 내려놓는 침묵의 순간을 서사의 전환점으로 설계.",
    credit: "2024 · 본편 25m 53s · 예고편 로컬 재생 · IMGYEJEOM ORIGINAL",
    inquiryType: "오리지널·협업"
  },
  {
    id: "stage-beam",
    category: "original",
    catLabel: "ORIGINAL",
    title: "영사가 시작되기 1초 전",
    client: "임계점 오리지널 · 단편 03",
    year: "2026",
    ratio: "2.39:1",
    duration: "01:12",
    durationSec: 72,
    image: "assets/hero-cinema.jpg",
    layout: "is-third",
    hook: "어둠이 가장 깊어질 때, 하나의 빛이 시선을 뒤집는다.",
    goal: "임계점 스튜디오의 정체성과 ‘서사 중심 영상 철학’을 단 한 편의 화면과 호흡으로 선언.",
    turning: "완전한 암전과 무음 3초를 버틴 뒤, 영사기 셔터 소리와 함께 로고 중앙의 틈이 빛으로 갈라지며 첫 장면이 열리도록 구성.",
    credit: "2.39:1 4K · 72s · IMGYEJEOM ORIGINAL · [프로토타입 샘플 데이터]",
    inquiryType: "오리지널·협업"
  }
];

const REEL_SEQUENCE = [
  { img: "assets/hero-cinema.jpg", caption: "SCENE 01 — 모든 시선이 멈추는 단 한 순간" },
  { img: "assets/work-brand-01.jpg", caption: "SCENE 02 — 설명하지 않고, 빛으로 감각하게 하라" },
  { img: "assets/work-short-01.jpg", caption: "SCENE 03 — 가장 짧은 9:16 화면에도 서사의 긴장감을" },
  { img: "assets/work-original-01.jpg", caption: "SCENE 04 — 결국 남는 것은, 이야기의 밀도" }
];

// Utility
const fmtTime = (sec) => {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

// 1. Opening Slate Intro
const introSlate = document.getElementById("introSlate");
const introSkip = document.getElementById("introSkip");
const dismissIntro = () => {
  if (!introSlate.classList.contains("is-done")) {
    introSlate.classList.add("is-done");
    document.body.classList.remove("is-locked");
  }
};
document.body.classList.add("is-locked");
const introTimer = setTimeout(dismissIntro, 1700);
introSkip.addEventListener("click", () => { clearTimeout(introTimer); dismissIntro(); });
introSlate.addEventListener("click", () => { clearTimeout(introTimer); dismissIntro(); });

// 2. Sticky Header & Mobile Drawer
const siteHeader = document.getElementById("siteHeader");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 40);
}, { passive: true });

const toggleDrawer = (force) => {
  const isOpen = typeof force === "boolean" ? force : !mobileDrawer.classList.contains("is-open");
  mobileDrawer.classList.toggle("is-open", isOpen);
  mobileMenuBtn.classList.toggle("is-open", isOpen);
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  document.body.classList.toggle("is-locked", isOpen);
};
mobileMenuBtn.addEventListener("click", () => toggleDrawer());
document.querySelectorAll(".drawer-link").forEach((el) => {
  el.addEventListener("click", () => toggleDrawer(false));
});

// 3. Live Hero Timecode (24fps cinema feel)
const heroTimecode = document.getElementById("heroTimecode");
let frame = 0;
setInterval(() => {
  frame += 1;
  const ff = frame % 24;
  const totalSec = Math.floor(frame / 24);
  const ss = totalSec % 60;
  const mm = Math.floor(totalSec / 60) % 60;
  const hh = Math.floor(totalSec / 3600);
  heroTimecode.textContent = `TC ${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}:${String(ff).padStart(2, "0")}`;
}, 1000 / 12); // smooth subtle ticker

// 4. Scroll Reveal Observer
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.03, rootMargin: "0px 0px -20px 0px" });

const observeReveals = () => {
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => revealObserver.observe(el));
};
observeReveals();

// 5. Render & Filter Works Grid
const worksGrid = document.getElementById("worksGrid");
let currentFilter = "all";
let activeList = [...WORKS_DATA];

const renderWorks = (filter = "all") => {
  currentFilter = filter;
  activeList = filter === "all" ? WORKS_DATA : WORKS_DATA.filter((w) => w.category === filter);

  const getCardLayoutClass = (work) => {
    if (filter === "all") return work.layout;
    if (filter === "short") return "is-single-vertical";
    if (filter === "brand") return "is-single-wide";
    if (filter === "original") return "is-third";
    return "";
  };

  worksGrid.innerHTML = activeList.map((work) => `
    <article class="work-card ${getCardLayoutClass(work)}" data-work-id="${work.id}" tabindex="0" role="button" aria-label="${work.title} 상세 보기">
      <div class="work-thumb ${work.image ? "" : "is-empty"}">
        ${work.image
          ? `<img src="${work.image}" alt="${work.title}" loading="lazy" />`
          : `<div class="thumb-placeholder" aria-hidden="true">
              <img src="assets/logo-mark.png" alt="" class="thumb-placeholder-logo" />
              <span class="mono">SLOT READY · ${work.ratio}</span>
            </div>`
        }
        <div class="work-overlay">
          <div class="work-badge-row mono">
            <span class="work-ratio-pill">${work.ratio}</span>
            <span>${work.videoSrc ? "TRAILER" : "SAMPLE"}</span>
          </div>
          <div class="work-play-cue mono">
            <span>${work.videoSrc ? "PLAY TRAILER" : "VIEW CASE"}</span>
            <span>${work.videoSrc ? "▶" : "↗"}</span>
          </div>
        </div>
      </div>
      <div class="work-meta">
        <div>
          <div class="work-cat mono">${work.catLabel} · ${work.year}</div>
          <h3 class="work-title">${work.title}</h3>
          <p class="work-hook">${work.hook}</p>
        </div>
        <span class="work-dur mono">${work.duration}</span>
      </div>
    </article>
  `).join("");

  worksGrid.querySelectorAll(".work-card").forEach((card) => {
    const open = () => openWorkModal(card.dataset.workId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    });
  });
};

document.querySelectorAll(".filter-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".filter-tab").forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    renderWorks(tab.dataset.filter);
  });
});

renderWorks("all");

// 6. Case Study Modal
const workModal = document.getElementById("workModal");
const modalVideo = document.getElementById("modalVideo");
const modalImg = document.getElementById("modalImg");
const modalRatio = document.getElementById("modalRatio");
const modalCat = document.getElementById("modalCat");
const modalTitle = document.getElementById("modalTitle");
const modalClient = document.getElementById("modalClient");
const modalGoal = document.getElementById("modalGoal");
const modalTurning = document.getElementById("modalTurning");
const modalCredit = document.getElementById("modalCredit");
const modalCounter = document.getElementById("modalCounter");
const modalDuration = document.getElementById("modalDuration");
const modalTime = document.getElementById("modalTime");
const modalProgressFill = document.getElementById("modalProgressFill");
const modalPlayBtn = document.getElementById("modalPlayBtn");
const modalPlayIcon = document.getElementById("modalPlayIcon");
const modalStage = document.querySelector(".modal-stage");
const modalInquireBtn = document.getElementById("modalInquireBtn");
const prevWorkBtn = document.getElementById("prevWorkBtn");
const nextWorkBtn = document.getElementById("nextWorkBtn");

let currentWorkIndex = 0;
let playInterval = null;
let playElapsed = 0;

const stopWorkPlayback = () => {
  if (playInterval) { clearInterval(playInterval); playInterval = null; }
  modalStage.classList.remove("is-playing", "has-video");
  modalPlayIcon.textContent = "▶";
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  modalVideo.hidden = true;
};

const populateModal = (index) => {
  stopWorkPlayback();
  const dialog = workModal.querySelector(".modal-dialog");
  if (dialog) dialog.scrollTop = 0;
  currentWorkIndex = (index + WORKS_DATA.length) % WORKS_DATA.length;
  const w = WORKS_DATA[currentWorkIndex];
  playElapsed = 0;

  modalStage.classList.toggle("is-vertical-preview", w.ratio === "9:16");

  if (w.videoSrc) {
    modalImg.removeAttribute("src");
    modalImg.hidden = true;
    modalStage.classList.remove("is-empty");
    modalStage.classList.add("has-video");
    modalVideo.src = w.videoSrc;
    modalVideo.poster = w.image || "";
    modalVideo.hidden = false;
    modalVideo.play().catch(() => {});
  } else if (w.image) {
    modalImg.src = w.image;
    modalImg.alt = w.title;
    modalImg.hidden = false;
    modalStage.classList.remove("is-empty");
  } else {
    modalImg.removeAttribute("src");
    modalImg.alt = "";
    modalImg.hidden = true;
    modalStage.classList.add("is-empty");
  }
  modalRatio.textContent = `${w.ratio} · 24 FPS`;
  modalCat.textContent = `${w.catLabel} · ${w.year}`;
  modalTitle.textContent = w.title;
  modalClient.textContent = w.client;
  modalGoal.textContent = w.goal;
  modalTurning.textContent = w.turning;
  modalCredit.textContent = w.credit;
  modalDuration.textContent = w.duration;
  modalTime.textContent = "00:00";
  modalProgressFill.style.width = "0%";
  modalCounter.textContent = `${String(currentWorkIndex + 1).padStart(2, "0")} / ${String(WORKS_DATA.length).padStart(2, "0")}`;
};

const openWorkModal = (id) => {
  const idx = WORKS_DATA.findIndex((w) => w.id === id);
  if (idx === -1) return;
  populateModal(idx);
  workModal.classList.add("is-open");
  workModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
};

const closeWorkModal = () => {
  stopWorkPlayback();
  workModal.classList.remove("is-open");
  workModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
};

modalPlayBtn.addEventListener("click", () => {
  const w = WORKS_DATA[currentWorkIndex];
  if (playInterval) {
    stopWorkPlayback();
    return;
  }
  modalStage.classList.add("is-playing");
  modalPlayIcon.textContent = "❚❚";
  playInterval = setInterval(() => {
    playElapsed = (playElapsed + 0.5) % Math.max(12, w.durationSec);
    const pct = (playElapsed / Math.max(12, w.durationSec)) * 100;
    modalTime.textContent = fmtTime(playElapsed);
    modalProgressFill.style.width = `${Math.min(100, pct)}%`;
  }, 500);
});

prevWorkBtn.addEventListener("click", () => populateModal(currentWorkIndex - 1));
nextWorkBtn.addEventListener("click", () => populateModal(currentWorkIndex + 1));

modalInquireBtn.addEventListener("click", () => {
  const w = WORKS_DATA[currentWorkIndex];
  closeWorkModal();
  // Pre-check matching inquiry type
  document.querySelectorAll('input[name="projectType"]').forEach((cb) => {
    cb.checked = cb.value === w.inquiryType;
  });
  const msg = document.getElementById("senderMsg");
  msg.value = `[참고작: ${w.title}] 이와 유사한 서사 결로 제작 문의를 드립니다.`;
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => msg.focus(), 600);
});

workModal.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeWorkModal);
});

// 7. Showreel Modal (cinematic montage simulation)
const reelModal = document.getElementById("reelModal");
const openReelBtn = document.getElementById("openReelBtn");
const reelImg = document.getElementById("reelImg");
const reelCaption = document.getElementById("reelCaption");
const reelTime = document.getElementById("reelTime");
const reelProgress = document.getElementById("reelProgress");

let reelInterval = null;
let reelTick = 0;

const startReel = () => {
  reelTick = 0;
  const renderFrame = () => {
    const step = Math.floor(reelTick / 3.2) % REEL_SEQUENCE.length;
    const item = REEL_SEQUENCE[step];
    if (reelImg.getAttribute("src") !== item.img) {
      reelImg.style.opacity = "0";
      setTimeout(() => {
        reelImg.src = item.img;
        reelCaption.textContent = item.caption;
        reelImg.style.opacity = "1";
      }, 220);
    }
    const displaySec = Math.min(72, Math.floor(reelTick * 4.5) % 73);
    reelTime.textContent = fmtTime(displaySec);
    reelProgress.style.width = `${(displaySec / 72) * 100}%`;
    reelTick += 0.4;
  };
  renderFrame();
  reelInterval = setInterval(renderFrame, 400);
};

const openReel = () => {
  reelModal.classList.add("is-open");
  reelModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  startReel();
};

const closeReel = () => {
  if (reelInterval) { clearInterval(reelInterval); reelInterval = null; }
  reelModal.classList.remove("is-open");
  reelModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
};

openReelBtn.addEventListener("click", openReel);
reelModal.querySelectorAll("[data-close-reel]").forEach((el) => {
  el.addEventListener("click", closeReel);
});

// Close modals with Escape
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (workModal.classList.contains("is-open")) closeWorkModal();
    if (reelModal.classList.contains("is-open")) closeReel();
    if (mobileDrawer.classList.contains("is-open")) toggleDrawer(false);
  }
});

// 8. Contact Form (prototype validation & mock receipt)
const contactForm = document.getElementById("contactForm");
const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");
const successSummary = document.getElementById("successSummary");
const resetFormBtn = document.getElementById("resetFormBtn");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const contact = document.getElementById("senderContact").value.trim();
  const msg = document.getElementById("senderMsg").value.trim();

  if (!name || !contact || !msg) {
    formError.textContent = "이름/브랜드, 연락처, 스토리 브리프(*) 항목을 입력해 주세요.";
    return;
  }

  formError.textContent = "";
  const checkedTypes = [...contactForm.querySelectorAll('input[name="projectType"]:checked')].map((el) => el.value);
  successSummary.textContent = checkedTypes.length ? `[${checkedTypes.join(" · ")}]` : "제작";

  contactForm.hidden = true;
  formSuccess.hidden = false;
});

resetFormBtn.addEventListener("click", () => {
  contactForm.reset();
  contactForm.hidden = false;
  formSuccess.hidden = true;
});
