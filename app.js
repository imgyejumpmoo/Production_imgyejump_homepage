/* ==========================================================================
   임계점 (IMGYEJUMP) — Prototype Interactive Logic
   ========================================================================== */

const ytThumbMax = (id) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
const ytThumbFallback = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

const WORKS_DATA = [
  {
    id: "rainy-crosswalk",
    category: "short",
    catLabel: "SHORT NARRATIVE",
    title: "제품 소개 계정 instagram",
    client: "샘플 브랜드 A · 세로형 숏폼",
    year: "2026",
    ratio: "9:16",
    duration: "00:38",
    durationSec: 38,
    image: "assets/Group_2.png",
    youtubeId: "",
    layout: "is-vertical",
    hook: "말없이 건너지 못한 횡단보도, 우산을 접는 단 한 번의 동작으로 끝까지 붙든 숏츠.",
    goal: "단순 노출이 아닌 실제 구매 · 유입 전환을 목표로 한 타겟 맞춤형 SNS광고 제작.",
    turning: "타겟층에 맞춰 제품 또는 서비스의 핵심 가치를 전달하고, 전환을 유도하도록 설계.",
    credit: "9:16 Vertical · 기획 / 촬영 / 편집 / 업로드",
    inquiryType: "숏츠·릴스"
  },
  {
    id: "skyvalley-sunrise",
    category: "brand",
    catLabel: "AD · BRAND FILM",
    title: "스카이벨리 & 썬라이즈라군",
    client: "골프 리조트 패키지 · 홍보영상",
    year: "2026",
    ratio: "2.35:1",
    duration: "02:39",
    durationSec: 159,
    image: ytThumbMax("IznAHz7ExaU"),
    youtubeId: "IznAHz7ExaU",
    layout: "is-wide",
    hook: "실력과 가격의 부담 없이 온전히 쉼에 집중하는 라운딩의 하루 스카이벨리&썬라이즈라군 골프 리조트.",
    goal: "‘비싸고 어렵다’는 골프 여행의 진입장벽을 허물고, 합리적인 패키지로 편안한 휴식과 라운딩을 동시에 설득하는 홍보영상.",
    turning: "처음 필드에 선 사람도 가볍게 빠져드는 풍경과 여행의 호흡에 시선을 맞춰 ‘나도 떠나고 싶다’는 감정을 표현.",
    credit: "2026 · 2.35:1 · 02:39 · 홍보영상 / 총괄 · IMGYEJUMP",
    inquiryType: "광고·브랜드 필름"
  },
  {
    id: "meaning",
    category: "original",
    catLabel: "ORIGINAL",
    title: "의미부여",
    client: "임계점 오리지널 · 단편",
    year: "2024",
    ratio: "1.85:1",
    duration: "31:55",
    durationSec: 1915,
    image: ytThumbMax("Cr-rk5e4vQo"),
    youtubeId: "Cr-rk5e4vQo",
    layout: "is-third",
    hook: "무의미한 일상에 지쳐가던 현수가 가위에 눌린 밤, 자신을 누르는 ‘그녀’에게서 느낀 낯선 위로.",
    goal: "반복되는 무기력에 잠식된 인물이 가장 두려운 순간에 오히려 구원을 마주하는 역설적 감정을 담은 영화.",
    turning: "공포로 시작된 가위눌림의 긴장이 꺾이는 찰나, ‘그녀’의 존재가 위협이 아닌 위로로 뒤집히는 감정적 임계점을 중심으로 연출.",
    credit: "2024 · 1.85:1 · 본편 31m 55s · 단편영화 / IMGYEJUMP ORIGINAL",
    inquiryType: "오리지널·협업"
  },
  {
    id: "undisturbed",
    category: "original",
    catLabel: "ORIGINAL",
    title: "방해받지 않으며",
    client: "임계점 오리지널 · 단편",
    year: "2024",
    ratio: "2.35:1",
    duration: "25:53",
    durationSec: 1553,
    image: ytThumbMax("jFj2I_KXgh8"),
    youtubeId: "jFj2I_KXgh8",
    layout: "is-third",
    hook: "과거의 아픔을 안고 새로운 시작을 꿈꾸는 선우가, 대행업체 직원 동진과 함께 내면을 치유해 가는 여정.",
    goal: "상처를 극적으로 과장하기보다, 타인과의 조용한 마주침 속에서 진정한 자아를 회복해 가는 과정을 섬세하게 담아낸 영화.",
    turning: "스스로를 닫아두던 주인공이 낯선 이의 시선 앞에서 처음으로 방어를 내려놓는 침묵의 순간을 극적으로 그려낸다.",
    credit: "2024 · 2.35:1 · 본편 25m 53s · 단편영화 / IMGYEJUMP ORIGINAL",
    inquiryType: "오리지널·협업"
  },
  {
    id: "mia",
    category: "original",
    catLabel: "ORIGINAL",
    title: "미아",
    client: "임계점 오리지널 · 단편",
    year: "2022",
    ratio: "2.39:1",
    duration: "25:22",
    durationSec: 1522,
    image: ytThumbMax("0lKJIGOWjGg"),
    youtubeId: "0lKJIGOWjGg",
    layout: "is-third",
    hook: "보호 종료를 앞둔 서연, 태희를 만나면서 단단하다고 믿었던 믿음에 균열이 번진다.",
    goal: "홀로서기 직전의 인물이 마주하는 불안과 세계의 흔들림을, 절제된 호흡과 시선으로 기록한 영화.",
    turning: "서연이 태희 앞에서 처음으로 자신의 확신을 의심하는 순간, 보호와 자립의 경계가 뒤집히는 정서를 중심으로 서사를 구축.",
    credit: "2022 · 2.39:1 · 본편 25m 22s · 단편영화 / 조명 · 이정무",
    inquiryType: "오리지널·협업"
  }
];

const REEL_SEQUENCE = [
  { img: "assets/hero-cinema.jpg", caption: "SCENE 01 — 모든 시선이 멈추는 단 한 순간" },
  { img: ytThumbMax("IznAHz7ExaU"), caption: "SCENE 02 — 스카이벨리 & 썬라이즈라군 (AD · 2026)" },
  { img: ytThumbMax("Cr-rk5e4vQo"), caption: "SCENE 03 — 의미부여 (ORIGINAL · 2024)" },
  { img: ytThumbMax("jFj2I_KXgh8"), caption: "SCENE 04 — 방해받지 않으며 (ORIGINAL · 2024)" },
  { img: ytThumbMax("0lKJIGOWjGg"), caption: "SCENE 05 — 미아 (ORIGINAL · 2022)" }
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
            ${work.category === "short" ? "" : `<span class="work-ratio-pill">${work.ratio}</span>`}
            ${work.category === "short" ? "" : `<span>${work.youtubeId ? "FILM" : (work.videoSrc ? "TRAILER" : "SAMPLE")}</span>`}
          </div>
          <div class="work-play-cue mono">
            <span>${work.youtubeId || work.videoSrc ? "PLAY FILM" : "VIEW CASE"}</span>
            <span>${work.youtubeId || work.videoSrc ? "▶" : "↗"}</span>
          </div>
        </div>
      </div>
      <div class="work-meta">
        <div>
          <div class="work-cat mono">${work.catLabel} · ${work.year}</div>
          <h3 class="work-title">${work.title}</h3>
          <p class="work-hook">${work.hook}</p>
        </div>
        ${work.category === "short" ? "" : `<span class="work-dur mono">${work.duration}</span>`}
      </div>
    </article>
  `).join("");

  worksGrid.querySelectorAll(".work-card").forEach((card) => {
    const work = activeList.find((w) => w.id === card.dataset.workId);
    const img = card.querySelector(".work-thumb > img");
    if (img && work && work.youtubeId) {
      const swapFallback = () => {
        if (!img.dataset.fallbackUsed) {
          img.dataset.fallbackUsed = "1";
          img.src = ytThumbFallback(work.youtubeId);
        }
      };
      img.addEventListener("error", swapFallback);
      img.addEventListener("load", () => {
        if (img.naturalWidth <= 120) swapFallback();
      });
    }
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
const modalYoutube = document.getElementById("modalYoutube");
const modalYtLink = document.getElementById("modalYtLink");
const modalTopLabel = document.getElementById("modalTopLabel");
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
  modalStage.classList.remove("is-playing", "has-video", "has-youtube");
  modalPlayIcon.textContent = "▶";
  modalYoutube.src = "";
  modalYoutube.hidden = true;
  modalYtLink.hidden = true;
  modalYtLink.href = "#";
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

  if (w.youtubeId) {
    const params = new URLSearchParams({
      rel: "0",
      playsinline: "1",
      autoplay: "1"
    });
    modalYoutube.src = `https://www.youtube-nocookie.com/embed/${w.youtubeId}?${params.toString()}`;
    modalYoutube.title = w.title;
    modalYoutube.hidden = false;
    modalYtLink.href = `https://youtu.be/${w.youtubeId}`;
    modalYtLink.hidden = false;
    modalStage.classList.remove("is-empty");
    modalStage.classList.add("has-youtube");
  } else if (w.videoSrc) {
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
  const isStill = w.id === "rainy-crosswalk";

modalStage.classList.toggle("is-still", isStill);

modalRatio.textContent = isStill
  ? "INSTAGRAM · REELS"
  : `${w.ratio} · 24 FPS`;

document.getElementById("modalSampleBadge").textContent =
  isStill ? "CASE STUDY" : "SAMPLE CASE";
  modalTopLabel.textContent = `${w.catLabel} · ${w.year}`;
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

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("senderName").value.trim();
  const contact = document.getElementById("senderContact").value.trim();
  const msg = document.getElementById("senderMsg").value.trim();

  if (!name || !contact || !msg) {
    formError.textContent = "필수 항목을 입력해 주세요.";
    return;
  }

  formError.textContent = "";

  try {
    const response = await fetch("/", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams(new FormData(contactForm)).toString()
    });

    if (!response.ok) throw new Error();

    const types = [...contactForm.querySelectorAll(
      'input[name="projectType"]:checked'
    )].map(el => el.value);

    successSummary.textContent = types.join(" · ") || "제작";
    contactForm.hidden = true;
    formSuccess.hidden = false;

  } catch {
    formError.textContent = "전송에 실패했습니다. 다시 시도해 주세요.";
  }
});

resetFormBtn.addEventListener("click", () => {
  contactForm.reset();
  contactForm.hidden = false;
  formSuccess.hidden = true;
});
