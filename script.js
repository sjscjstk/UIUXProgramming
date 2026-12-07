const flowNicknameInput = document.querySelector("#flow-nickname");
const flowNicknameCount = document.querySelector("#flow-nickname-count");
const serviceName = "Smoke Free";
let isSubcribed = false;
let submitCount = 0;

function makeSubscribeMessage(email, subscribed) {
  if (subscribed == true) {
    return email + "로 신청이 완료되었습니다.";
  }

  return "이메일을 입력한 뒤 신청해주세요.";
}

const subscribeForm = document.querySelector("#subscribe-form");
const emailInput = document.querySelector("#email");
const subscribeButton = document.querySelector("#subscribeButton");
const subscribeMessage = document.querySelector("#subscribeMessage");

function handleSubscribe(event) {
  event.preventDefault();

  const subscriberEmail = emailInput.value.trim();

  if (subscriberEmail === "") {
    subscribeMessage.textContent = "이메일을 입력한 뒤 신청해주세요.";
    emailInput.focus();
    return;
  }

  isSubcribed = true;
  submitCount += 1;

  subscribeMessage.textContent = makeSubscribeMessage(
    subscriberEmail,
    isSubcribed
  );

  subscribeMessage.classList.add("is-success");

  subscribeButton.textContent = "신청 완료";
  subscribeButton.disabled = true;
}

subscribeForm.addEventListener("submit", handleSubscribe);

const themeButton = document.querySelector("#theme-button");
themeButton.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  themeButton.textContent = dark ? "라이트 모드" : "다크 모드";
  themeButton.setAttribute("aria-pressed", String(dark));
});

const nicknameInput = document.querySelector("#nickname");
const nicknameCount = document.querySelector("#nicknameCount");
const agreeCheck = document.querySelector("#agreeCheck");
const agreeMessage = document.querySelector("#agreeMessage");
const startButton = document.querySelector("#startButton");

function handleNicknameInput() {
  const maxLength = nicknameInput.maxLength;
  const currentLength = Math.min(nicknameInput.value.length, maxLength);

  nicknameCount.textContent = currentLength + " / " + maxLength;
}

nicknameInput.addEventListener("input", handleNicknameInput);

function handleAgreeChange() {
  const agreed = agreeCheck.checked;

  startButton.disabled = !agreed;
  agreeMessage.textContent = agreed
    ? "확인이 완료되었습니다. 서비스를 시작할 수 있습니다."
    : "동의 후 서비스를 시작할 수 있습니다.";

  if (agreed) {
    agreeMessage.classList.add("is-ready");
  } else {
    agreeMessage.classList.remove("is-ready");
  }
}

agreeCheck.addEventListener("change", handleAgreeChange);

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

function resetTabsAndPanels() {
  tabs.forEach(function (tab) {
    tab.classList.remove("is-active");
    tab.setAttribute("aria-selected", "false");
  });
  panels.forEach(function (panel) {
    panel.classList.remove("is-active");
    panel.hidden = true;
  });
}

function activateTab(clickedTab) {
  const targetSelector = clickedTab.dataset.target;
  const targetPanel = document.querySelector(targetSelector);

  clickedTab.classList.add("is-active");
  clickedTab.setAttribute("aria-selected", "true");

  targetPanel.classList.add("is-active");
  targetPanel.hidden = false;
}

function handleTabClick(event) {
  resetTabsAndPanels();
  activateTab(event.currentTarget);
}

tabs.forEach(function (tab) {
  tab.addEventListener("click", handleTabClick);
});

const trainingFlow = document.querySelector("#training-flow");
const heroTitleInput = document.querySelector("#hero-title-input");
const heroTitleError = document.querySelector("#hero-title-error");
const heroStartButton = document.querySelector("#hero-start-button");
const plannerSection = document.querySelector("#planner");
const planForm = document.querySelector("#plan-form");

const flowSteps = trainingFlow.querySelectorAll(".flow-step");
const progressItems = trainingFlow.querySelectorAll(".progress-item");
const titleInput = document.querySelector("#presentation-title");
const titleError = document.querySelector("#title-error");
const titleNext = document.querySelector("#title-next");
const qnaOption = document.querySelector("#qna-option");
const qnaOptions = document.querySelector("#qna-options");
const optionPrev = document.querySelector("#option-prev");
const optionNext = document.querySelector("#option-next");
const editInfoButton = document.querySelector("#edit-info");
const editOptionsButton = document.querySelector("#edit-options");
const finishButton = document.querySelector("#finish-button");
const restartButton = document.querySelector("#restart-button");

const summaryTitle = document.querySelector("#summary-title");
const summaryNickname = document.querySelector("#summary-nickname");
const summaryDuration = document.querySelector("#summary-duration");
const summaryQna = document.querySelector("#summary-qna");
const titleStatus = document.querySelector("#title-status");
const flowNicknameError = document.querySelector("#flow-nickname-error");
const submitStatus = document.querySelector("#submit-status");
const qnaRadios = planForm.querySelectorAll('input[name="qna-count"]');
const MIN_TITLE = 2;
const MIN_NICKNAME = 2;
let currentStep = 0;
let isSubmitting = false;

const formData = {
  title: "",
  duration: "100",
  qna: false,
  qnaCount: "교육/어린이시설"
};

function showStep(index, save = true) {
  currentStep = index;
  flowSteps.forEach((step, i) => {
    step.hidden = i !== index;
  });
  progressItems.forEach((item, i) => {
    const isCurrent = i === index;
    item.classList.toggle("is-current", isCurrent);
    item.classList.toggle("is-done", i < index);
    if (isCurrent && index < 3) {
      item.setAttribute("aria-current", "step");
    } else {
      item.removeAttribute("aria-current");
    }
  });

  if (save && index < 3) saveDraft();
}

const recordingDialog = document.querySelector("#recording-dialog");
const recordingCancel = document.querySelector("#recording-cancel");
const recordingConfirm = document.querySelector("#recording-confirm");

function revokeRecordingAgreement() {
  agreeCheck.checked = false;
  trainingFlow.hidden = true;
  plannerSection.hidden = true;
  handleAgreeChange();
  agreeCheck.focus();
}

startButton.addEventListener("click", () => {
  if (!agreeCheck.checked) return;
  recordingDialog.showModal();
});

recordingCancel.addEventListener("click", () => {
  recordingDialog.close();
  revokeRecordingAgreement();
});

recordingDialog.addEventListener("cancel", revokeRecordingAgreement);

recordingConfirm.addEventListener("click", () => {
  if (!agreeCheck.checked) return;
  recordingDialog.close();
  trainingFlow.hidden = false;
  plannerSection.hidden = true;
  trainingFlow.scrollIntoView({ behavior: "smooth" });
  heroTitleInput.focus();
});

heroStartButton.addEventListener("click", () => {
  const value = heroTitleInput.value.trim();
  const message = getTitleError(value);
  if (message) {
    heroTitleError.textContent = message;
    heroTitleInput.setAttribute("aria-invalid", "true");
    heroTitleInput.focus();
    return;
  }
  heroTitleError.textContent = "";
  heroTitleInput.removeAttribute("aria-invalid");
  titleInput.value = value;
  formData.title = value;
  setFieldError(titleInput, titleError, "");
  updateTitleFeedback();

  if (nicknameInput && flowNicknameInput) {
    flowNicknameInput.value = nicknameInput.value;
    setFieldError(flowNicknameInput, flowNicknameError, "");
    updateNicknameFeedback();
  }

  plannerSection.hidden = false;
  showStep(0);
  plannerSection.scrollIntoView({ block: "start", behavior: "smooth" });
  titleInput.focus();
});

flowNicknameInput.addEventListener("input", updateNicknameFeedback);
titleInput.addEventListener("input", updateTitleFeedback);

heroTitleInput.addEventListener("input", () => {
  if (!heroTitleError.textContent) return;
  const message = getTitleError(heroTitleInput.value.trim());
  heroTitleError.textContent = message;
  if (!message) heroTitleInput.removeAttribute("aria-invalid");
});

heroTitleInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    heroStartButton.click();
  }
});

function getTitleError(value) {
  if (!value) return "시군구명을 입력해 주세요. 예: 관악구";
  if (/[^가-힣0-9\s]/.test(value)) {
    return "한글 시군구명만 입력할 수 있어요. 영문·특수문자를 지우고 다시 입력해 주세요.";
  }
  if (value.length < MIN_TITLE) {
    return `시군구명은 ${MIN_TITLE}글자 이상 입력해 주세요. 예: 관악구, 가평군`;
  }
  return "";
}

function getNicknameError(value) {
  if (value && value.length < MIN_NICKNAME) {
    return `사용자 이름은 ${MIN_NICKNAME}글자 이상 입력해 주세요. 사용하지 않으려면 비워 두세요.`;
  }
  return "";
}

function setFieldError(input, errorEl, message) {
  errorEl.textContent = message;
  input.classList.toggle("has-error", Boolean(message));
  if (message) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

function updateTitleFeedback() {
  const value = titleInput.value.trim();
  const message = getTitleError(value);
  titleStatus.classList.toggle("is-valid", value !== "" && !message);
  titleStatus.classList.toggle("is-invalid", value !== "" && Boolean(message));
  if (!value) {
    titleStatus.textContent = `0자 입력 · ${MIN_TITLE}글자 이상 입력해 주세요.`;
  } else if (message) {
    titleStatus.textContent = `${value.length}자 입력 · 아직 조건을 충족하지 못했어요.`;
  } else {
    titleStatus.textContent = `✓ ${value.length}자 입력 · 입력 조건을 충족했어요.`;
  }
  if (titleError.textContent) setFieldError(titleInput, titleError, message);
}

function updateNicknameFeedback() {
  const raw = flowNicknameInput.value;
  const value = raw.trim();
  const message = getNicknameError(value);
  flowNicknameCount.classList.toggle("is-valid", value !== "" && !message);
  flowNicknameCount.classList.toggle("is-invalid", Boolean(message));
  let tail = " · 선택 입력";
  if (message) tail = ` · ${MIN_NICKNAME}글자 이상 필요`;
  else if (value) tail = " · ✓ 사용할 수 있어요";
  flowNicknameCount.textContent = `${raw.length} / 10자${tail}`;
  if (flowNicknameError.textContent) {
    setFieldError(flowNicknameInput, flowNicknameError, message);
  }
}

function validateTitle() {
  const value = titleInput.value.trim();
  const message = getTitleError(value);
  setFieldError(titleInput, titleError, message);
  if (message) {
    titleInput.focus();
    return false;
  }
  formData.title = value;
  heroTitleInput.value = value;
  return true;
}

function validateNickname() {
  const message = getNicknameError(flowNicknameInput.value.trim());
  setFieldError(flowNicknameInput, flowNicknameError, message);
  if (message) flowNicknameInput.focus();
  return !message;
}

function setSubmitState(state, message = "") {
  isSubmitting = state === "submitting";
  planForm.setAttribute("aria-busy", String(isSubmitting));
  finishButton.disabled = isSubmitting;
  if (draftDiscard) draftDiscard.disabled = isSubmitting;
  finishButton.textContent = isSubmitting
    ? "저장하는 중..."
    : "검색 결과 저장 및 확인하기 →";

  submitStatus.textContent = message;
  submitStatus.className = "submit-status";
  if (state === "submitting") submitStatus.classList.add("is-progress");
  if (state === "error") submitStatus.classList.add("is-error");
}

titleNext.addEventListener("click", () => {
  if (!validateTitle()) return;
  if (!validateNickname()) return;
  showStep(1);
});

function setQnaOpen(open) {
  qnaOptions.hidden = !open;
  qnaOptions.disabled = !open;
  qnaRadios.forEach((radio) => {
    radio.disabled = !open;
  });
}

qnaOption.addEventListener("change", () => setQnaOpen(qnaOption.checked));
setQnaOpen(false);
updateTitleFeedback();
updateNicknameFeedback();

function getFormValues() {
  const selectedDuration = planForm.querySelector('input[name="duration"]:checked');
  const selectedQnaCount = planForm.querySelector('input[name="qna-count"]:checked');

  return {
    title: titleInput.value.trim(),
    nickname: flowNicknameInput ? flowNicknameInput.value.trim() : "",
    duration: selectedDuration ? selectedDuration.value : "100",
    qna: qnaOption.checked,
    qnaCount: selectedQnaCount ? selectedQnaCount.value : "교육/어린이시설"
  };
}

function updateSummary() {
  const values = getFormValues();
  formData.title = values.title;
  formData.duration = values.duration;
  formData.qna = values.qna;
  formData.qnaCount = values.qnaCount;

  summaryTitle.textContent = values.title;
  summaryNickname.textContent =
    values.nickname !== "" ? values.nickname : "입력 안 함";
  summaryDuration.textContent =
    values.duration === "전체" ? "전체 (최대 1,000개)" : `${values.duration}개`;
  summaryQna.textContent = values.qna ? `${values.qnaCount} 포함` : "포함 안 함";
}

optionPrev.addEventListener("click", () => showStep(0));

optionNext.addEventListener("click", () => {
  updateSummary();
  showStep(2);
});

editInfoButton.addEventListener("click", () => showStep(0));
editOptionsButton.addEventListener("click", () => showStep(1));

const draftKey = "smoke-free-search-draft-v1";
const draftStatus = document.querySelector("#draft-status");
const draftDiscard = document.querySelector("#draft-discard");

function getDraftValues() {
  return {
    ...getFormValues(),
    step: currentStep
  };
}

function hasDraftInput(draft) {
  return Boolean(
    draft.title ||
    draft.nickname ||
    draft.duration !== "100" ||
    draft.qna
  );
}

function clearDraft() {
  try {
    sessionStorage.removeItem(draftKey);
  } catch {
    /* 저장소에 접근할 수 없는 경우 */
  }
  if (draftDiscard) draftDiscard.hidden = true;
  if (draftStatus) draftStatus.textContent = "";
}

function saveDraft() {
  const draft = getDraftValues();
  if (!hasDraftInput(draft)) {
    clearDraft();
    return;
  }
  try {
    sessionStorage.setItem(draftKey, JSON.stringify(draft));
    const savedMessage = "작성 내용을 임시 보관했어요.";
    if (draftStatus && draftStatus.textContent !== savedMessage) {
      draftStatus.textContent = savedMessage;
    }
  } catch {
    if (draftStatus) {
      draftStatus.textContent =
        "작성 내용을 임시 보관하지 못했어요. 새로고침하면 작성 내용이 사라질 수 있어요.";
    }
  }
}

function readDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(draftKey));
    if (!draft || typeof draft.title !== "string") return null;
    return draft;
  } catch {
    return null;
  }
}

function restoreDraft() {
  const draft = readDraft();
  if (!draft) return;

  agreeCheck.checked = true;
  handleAgreeChange();
  trainingFlow.hidden = false;
  plannerSection.hidden = false;

  const restoredTitle = draft.title.slice(0, 60);
  const restoredNickname = String(draft.nickname || "").slice(0, 10);

  titleInput.value = restoredTitle;
  heroTitleInput.value = restoredTitle;
  flowNicknameInput.value = restoredNickname;
  nicknameInput.value = restoredNickname;

  handleNicknameInput();
  updateTitleFeedback();
  updateNicknameFeedback();

  const duration = ["50", "100", "전체"].includes(draft.duration)
    ? draft.duration
    : "100";
  planForm.querySelectorAll('input[name="duration"]').forEach((radio) => {
    radio.checked = radio.value === duration;
  });

  qnaOption.checked = draft.qna === true;
  const validQnaCounts = [
    "공공/청사시설",
    "교육/어린이시설",
    "다중이용시설(공원·정류장)",
    "기타"
  ];
  const qnaCount = validQnaCounts.includes(draft.qnaCount)
    ? draft.qnaCount
    : "교육/어린이시설";
  qnaRadios.forEach((radio) => {
    radio.checked = radio.value === qnaCount;
  });
  setQnaOpen(qnaOption.checked);

  const titleErrorMsg = getTitleError(titleInput.value.trim());
  const nicknameErrorMsg = getNicknameError(flowNicknameInput.value.trim());
  const validStep =
    Number.isInteger(draft.step) && draft.step >= 0 && draft.step <= 2;
  const step =
    validStep && !titleErrorMsg && !nicknameErrorMsg ? draft.step : 0;

  if (step === 2) updateSummary();
  showStep(step, false);

  if (draftStatus) {
    draftStatus.textContent = `작성 내용을 불러왔어요. ${step + 1}단계부터 이어서 작성하세요.`;
  }
  if (draftDiscard) {
    draftDiscard.hidden = false;
  }
  plannerSection.scrollIntoView({ block: "start" });
}

planForm.addEventListener("input", saveDraft);
planForm.addEventListener("change", saveDraft);

if (draftDiscard) {
  draftDiscard.addEventListener("click", () => {
    if (isSubmitting) return;
    clearDraft();
    planForm.reset();
    formData.title = "";
    formData.duration = "100";
    formData.qna = false;
    formData.qnaCount = "교육/어린이시설";
    heroTitleInput.value = "";
    heroTitleError.textContent = "";
    heroTitleInput.removeAttribute("aria-invalid");
    setQnaOpen(false);
    setFieldError(titleInput, titleError, "");
    setFieldError(flowNicknameInput, flowNicknameError, "");
    updateTitleFeedback();
    updateNicknameFeedback();
    setSubmitState("idle", "");
    showStep(0, false);
    if (draftStatus) {
      draftStatus.textContent = "처음부터 입력할 수 있어요.";
    }
    titleInput.focus();
  });
}

const storageKey = "smoke-free-search-plans-v1";

function readPlans() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter(
      (plan) => plan && typeof plan.id === "string" && typeof plan.title === "string"
    );
  } catch {
    return [];
  }
}

let savedSearchPlans = readPlans();

function savePlans() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(savedSearchPlans));
    return true;
  } catch {
    return false;
  }
}

const planList = document.querySelector("#plan-list");
const emptyState = document.querySelector("#empty-state");
const planCount = document.querySelector("#plan-count");
const archiveStatus = document.querySelector("#archive-status");
const planDialog = document.querySelector("#plan-dialog");

const navLinks = document.querySelectorAll(".main-nav a");
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");
const filterButtons = document.querySelectorAll(".filter-button");
let currentFilter = "all";

planForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (isSubmitting) return;

  if (currentStep === 0) {
    titleNext.click();
    return;
  }
  if (currentStep === 1) {
    optionNext.click();
    return;
  }
  if (currentStep !== 2) return;

  const titleMessage = getTitleError(titleInput.value.trim());
  const nicknameMessage = getNicknameError(flowNicknameInput.value.trim());
  if (titleMessage || nicknameMessage) {
    showStep(0);
    setFieldError(titleInput, titleError, titleMessage);
    setFieldError(flowNicknameInput, flowNicknameError, nicknameMessage);
    (titleMessage ? titleInput : flowNicknameInput).focus();
    return;
  }
  updateSummary();
  setSubmitState("submitting", "검색 조건을 저장하는 중입니다...");

  setTimeout(() => {
    const currentPlan = {
      id: `${Date.now()}`,
      title: formData.title,
      nickname: flowNicknameInput.value.trim(),
      duration: formData.duration,
      qna: formData.qna,
      qnaCount: formData.qnaCount,
      cancelled: false,
      createdAt: new Date().toISOString()
    };

    savedSearchPlans.unshift(currentPlan);
    if (!savePlans()) {
      savedSearchPlans.shift();
      setSubmitState(
        "error",
        "저장하지 못했습니다. 입력한 내용은 그대로 남아 있으니 다시 시도해 주세요."
      );
      return;
    }

    setSubmitState("idle", "");
    clearDraft();

    currentFilter = "active";
    filterButtons.forEach((button) => {
      const selected = button.dataset.filter === "active";
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    renderPlans();
    if (archiveStatus) {
      archiveStatus.textContent = `‘${formData.title}’ 검색 기록을 저장됨 목록에 추가했습니다.`;
    }

    resultKeyword.textContent = formData.title;
    showStep(3, false);
    fetchSmokingZones(currentPlan.id);
  }, 600);
});

function createText(tag, className, content) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = content;
  return element;
}

const filterLabels = { all: "전체", active: "저장됨", cancelled: "취소됨" };
const resultCount = document.querySelector("#result-count");

const navTargets = Array.from(navLinks).map((link) =>
  document.querySelector(link.getAttribute("href"))
);
let navLockUntil = 0;
let navTicking = false;

function findCurrentLinkByScroll() {
  const header = document.querySelector(".site-header");
  const isSidebar = window.innerWidth >= 901;
  const line = isSidebar ? 80 : (header ? header.offsetHeight : 0) + 40;
  let current = navLinks[0];

  navTargets.forEach((target, index) => {
    if (target && target.getBoundingClientRect().top <= line) {
      current = navLinks[index];
    }
  });

  const lastTarget = navTargets[navTargets.length - 1];
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 4;
  if (
    atBottom &&
    lastTarget &&
    lastTarget.getBoundingClientRect().top < window.innerHeight * 0.6
  ) {
    current = navLinks[navLinks.length - 1];
  }
  return current;
}

function updateCurrentNav() {
  if (Date.now() < navLockUntil) return;
  setCurrentLink(findCurrentLinkByScroll());
}

function setCurrentLink(current) {
  navLinks.forEach((link) => {
    const isCurrent = link === current;
    link.classList.toggle("is-current", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const currentLink = document.querySelector('.main-nav a[aria-current="page"]');
  const pageName = currentLink ? currentLink.textContent.trim() : "홈";
  document.title = pageName + " | Smoke Free";
}

function lockNav(link) {
  if (link) setCurrentLink(link);
  navLockUntil = Date.now() + 1200;
  setTimeout(updateCurrentNav, 1250);
}

window.addEventListener(
  "scroll",
  () => {
    if (navTicking) return;
    navTicking = true;
    requestAnimationFrame(() => {
      navTicking = false;
      updateCurrentNav();
    });
  },
  { passive: true }
);

window.addEventListener("hashchange", () => {
  const link = Array.from(navLinks).find(
    (item) => item.getAttribute("href") === window.location.hash
  );
  lockNav(link);
});
window.addEventListener("load", updateCurrentNav);
window.addEventListener("pageshow", updateCurrentNav);
window.addEventListener("resize", updateCurrentNav);
updateCurrentNav();

function setMenuOpen(open) {
  mainNav.classList.toggle("is-open", open);
  menuToggle.textContent = open ? "메뉴 닫기" : "메뉴 열기";
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!mainNav.classList.contains("is-open"));
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !mainNav.classList.contains("is-open")) return;
  setMenuOpen(false);
  menuToggle.focus();
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setMenuOpen(false);
    lockNav(link);
  });
});

window.matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
  if (event.matches) setMenuOpen(false);
});

function getVisiblePlans() {
  return savedSearchPlans.filter((plan) => {
    if (currentFilter === "all") return true;
    if (currentFilter === "cancelled") return plan.cancelled;
    return !plan.cancelled;
  });
}

function createPlanCard(plan) {
  const card = document.createElement("li");
  card.className = plan.cancelled ? "plan-card is-cancelled" : "plan-card";

  const top = document.createElement("div");
  top.className = "plan-card-top";

  const state = createText(
    "span",
    "plan-state",
    plan.cancelled ? "취소됨" : "저장됨"
  );
  top.append(state);

  const date = new Date(plan.createdAt);
  if (!Number.isNaN(date.getTime())) {
    const dateText = new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(date);
    const time = createText("time", "plan-date", dateText);
    time.dateTime = date.toISOString();
    top.append(time);
  }

  const icon = createText("span", "plan-card-icon", "↗");
  icon.setAttribute("aria-hidden", "true");
  card.append(top, icon);

  card.append(createText("h3", "plan-title", `[${plan.title}] 금연구역 조회`));

  const qnaTextStr = plan.qna
    ? `상세 조건(${plan.qnaCount}) 포함`
    : "시설 유형 조건 미포함";
  const durationText = plan.duration === "전체" ? "전체" : `${plan.duration}개`;

  card.append(
    createText(
      "p",
      "plan-meta",
      `사용자: ${plan.nickname || "입력 안 함"} · 조회 갯수: ${durationText} · ${qnaTextStr}`
    )
  );

  const actions = document.createElement("div");
  actions.className = "plan-actions";

  const openButton = createText("button", "button button-secondary", "내용 보기");
  openButton.type = "button";
  openButton.dataset.action = "open";
  openButton.dataset.id = plan.id;

  const toggleButton = createText(
    "button",
    "button button-text",
    plan.cancelled ? "검색 기록 되돌리기" : "검색 기록 취소하기"
  );
  toggleButton.type = "button";
  toggleButton.dataset.action = "toggle";
  toggleButton.dataset.id = plan.id;

  actions.append(openButton, toggleButton);
  card.append(actions);
  return card;
}

function renderPlans() {
  if (!planList || !emptyState) return;

  const visiblePlans = getVisiblePlans();

  planList.replaceChildren();
  emptyState.hidden = visiblePlans.length !== 0;
  planList.hidden = visiblePlans.length === 0;

  const total = savedSearchPlans.length;
  const emptyTitle = emptyState.querySelector("h3");
  const emptyDescription = emptyState.querySelector("p");
  const emptyAction = emptyState.querySelector("a");
  const filterLabel = filterLabels[currentFilter];

  if (visiblePlans.length === 0) {
    const filtered = currentFilter !== "all";
    emptyTitle.textContent = filtered
      ? "선택한 상태의 검색 기록이 없어요."
      : "아직 저장한 검색 기록이 없어요.";
    emptyDescription.textContent = filtered
      ? `‘${filterLabel}’ 상태의 검색 기록이 없습니다. 다른 상태를 선택해 보세요.`
      : "상세 검색에서 첫 금연구역 검색을 하면 이곳에서 다시 볼 수 있습니다.";

    emptyAction.hidden = false;
    emptyAction.textContent = filtered ? "전체 보기" : "검색 조건 만들러 가기";
    emptyAction.href = filtered ? "#archive-search" : "#event-practice";
  }

  if (resultCount) {
    if (total === 0) {
      resultCount.textContent = "저장된 검색 기록이 없습니다.";
    } else if (currentFilter === "all") {
      resultCount.textContent = `전체 ${total}개를 표시하고 있어요.`;
    } else {
      resultCount.textContent = `전체 ${total}개 중 ‘${filterLabel}’ ${visiblePlans.length}개를 표시하고 있어요.`;
    }
  }

  if (planCount) {
    planCount.textContent = String(visiblePlans.length);
    planCount.setAttribute(
      "aria-label",
      `현재 표시 중인 검색 기록 ${visiblePlans.length}개`
    );
  }

  visiblePlans.forEach((plan) => {
    planList.append(createPlanCard(plan));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    renderPlans();

    const count = getVisiblePlans().length;
    const filterName = button.textContent.trim();
    archiveStatus.textContent =
      count > 0
        ? `${filterName} 검색 기록 ${count}개가 표시됩니다.`
        : `${filterName} 검색 기록이 없습니다. 다른 조건을 선택해 보세요.`;
  });
});

emptyState.querySelector("a").addEventListener("click", (event) => {
  if (currentFilter === "all") return;
  event.preventDefault();
  const allButton = document.querySelector('[data-filter="all"]');
  allButton.click();
  allButton.focus();
});

if (planList) {
  planList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const plan = savedSearchPlans.find((item) => item.id === button.dataset.id);
    if (!plan) return;

    if (button.dataset.action === "open") {
      document.querySelector("#dialog-title").textContent = `[${plan.title}] 금연구역 조회`;
      document.querySelector("#dialog-status").textContent = plan.cancelled
        ? "취소된 검색 기록입니다."
        : "저장된 검색 기록입니다.";
      document.querySelector("#dialog-nickname").textContent =
        plan.nickname || "입력 안 함";
      document.querySelector("#dialog-duration").textContent =
        plan.duration === "전체" ? "전체 (최대 1,000개)" : `${plan.duration}개`;
      document.querySelector("#dialog-qna").textContent = plan.qna
        ? `${plan.qnaCount} 포함`
        : "포함 안 함";
      if (planDialog && typeof planDialog.showModal === "function") {
        planDialog.showModal();
      }
      loadDialogSmokingZones(plan);
      return;
    }

    if (button.dataset.action !== "toggle") return;
    const wasCancelled = plan.cancelled;
    plan.cancelled = !wasCancelled;
    const saved = savePlans();
    renderPlans();
    if (archiveStatus) {
      archiveStatus.textContent = saved
        ? `‘${plan.title}’ 검색 기록을 ${
            wasCancelled ? "다시 활성화했습니다" : "취소했습니다"
          }.`
        : "상태를 현재 화면에서 바꿨지만, 브라우저 저장 공간을 사용할 수 없어 새로고침하면 사라질 수 있습니다.";
    }
    const nextButton = planList.querySelector(
      `button[data-action="toggle"][data-id="${plan.id}"]`
    );
    const selectedFilter = document.querySelector(
      '.filter-button[aria-pressed="true"]'
    );
    (nextButton || selectedFilter)?.focus();
  });
}

const dialogClose = document.querySelector("#dialog-close");
const dialogDone = document.querySelector("#dialog-done");
if (dialogClose) dialogClose.addEventListener("click", () => planDialog.close());
if (dialogDone) dialogDone.addEventListener("click", () => planDialog.close());

renderPlans();

const API_KEY =
  "5%2BY1zwMSzW3g1bicboTzp1Hv3tECIrKQ6niTABRvowqGVv1xpaSxPQfllSCocK2Kv9z6bmJE3V8hDwhUeSS7wA%3D%3D";

const FACILITY_KEYWORDS = {
  "공공/청사시설": [
    "청사",
    "공공",
    "보건",
    "의료",
    "병원",
    "병의원",
    "사회복지",
    "도서관",
    "법원",
    "자치단체"
  ],
  "교육/어린이시설": [
    "학교",
    "유치원",
    "어린이집",
    "어린이놀이",
    "어린이운송",
    "학원",
    "교습",
    "교육",
    "절대보호",
    "정화구역",
    "청소년활동",
    "청소년시설"
  ],
  "다중이용시설(공원·정류장)": [
    "공원",
    "정류",
    "승강장",
    "승차대",
    "버스",
    "택시",
    "교통",
    "거리",
    "등산로",
    "산책로",
    "해수욕장",
    "휴게소",
    "체육",
    "공연",
    "지하상점가",
    "대규모점포",
    "숙박",
    "목욕",
    "골프",
    "당구",
    "체력단련"
  ]
};

function classifyFacilityType(prhsmkSe) {
  const normalized = String(prhsmkSe || "").replace(/\s+/g, "");
  if (!normalized) return "기타";

  if (FACILITY_KEYWORDS["공공/청사시설"].some((k) => normalized.includes(k))) {
    return "공공/청사시설";
  }
  if (FACILITY_KEYWORDS["교육/어린이시설"].some((k) => normalized.includes(k))) {
    return "교육/어린이시설";
  }
  if (FACILITY_KEYWORDS["다중이용시설(공원·정류장)"].some((k) => normalized.includes(k))) {
    return "다중이용시설(공원·정류장)";
  }
  return "기타";
}

function matchesFacilityType(item, facilityType) {
  return classifyFacilityType(item.prhsmkSe) === facilityType;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function requestSmokingZoneApi(keyword, numOfRows) {
  const encodedKeyword = encodeURIComponent(keyword);
  const url = `https://api.data.go.kr/openapi/tn_pubr_public_prhsmk_zn_api?serviceKey=${API_KEY}&numOfRows=${numOfRows}&type=json&signguNm=${encodedKeyword}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const textData = await response.text();
  let data;
  try {
    data = JSON.parse(textData);
  } catch {
    throw new Error("응답 형식 오류");
  }

  const header = data.response?.header || data.header;
  const resultCode = header?.resultCode;
  const resultMsg = header?.resultMsg || data.resultMsg || "";
  const isNoData = resultCode === "03" || /NO[_\s]?DATA/i.test(resultMsg);

  const rawTotalCount =
    data.response?.body?.totalCount ?? data.body?.totalCount;
  const totalCount = Number(rawTotalCount);

  let items = [];
  if (data.response?.body?.items) {
    items = data.response.body.items;
  } else if (data.body?.items) {
    items = data.body.items;
  } else if (data.items) {
    items = data.items;
  } else if (!isNoData) {
    const errorMsg =
      resultMsg ||
      data.response?.OpenAPI_ServiceResponse?.cmmMsgHeader?.returnAuthMsg ||
      data.OpenAPI_ServiceResponse?.cmmMsgHeader?.returnAuthMsg;
    if (
      errorMsg &&
      errorMsg !== "NORMAL SERVICE." &&
      errorMsg !== "NORMAL_SERVICE"
    ) {
      throw new Error(errorMsg);
    }
  }

  if (!Array.isArray(items) && items.item) {
    items = items.item;
  }

  if (!Array.isArray(items)) {
    items = [];
  }

  return { items, totalCount };
}

function renderSmokingZoneList(listElement, items) {
  listElement.innerHTML = "";
  items.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "result-item";

    li.innerHTML = `
      <div class="result-title">${index + 1}. ${escapeHtml(item.prhsmkNm || "금연구역명 없음")}</div>
      <dl class="result-details">
        <dt>금연구역명</dt><dd>${escapeHtml(item.prhsmkNm || "-")}</dd>
        <dt>금연구역범위상세</dt><dd>${escapeHtml(item.prhsmkScopeDesc || "-")}</dd>
        <dt>시도명</dt><dd>${escapeHtml(item.ctprvnNm || "-")}</dd>
        <dt>시군구명</dt><dd>${escapeHtml(item.signguNm || "-")}</dd>
        <dt>금연구역구분</dt><dd>${escapeHtml(item.prhsmkSe || "-")} (${classifyFacilityType(item.prhsmkSe)})</dd>
        <dt>금연구역지정근거명</dt><dd>${escapeHtml(item.prhsmkAppnBasis || "-")}</dd>
        <dt>금연구역면적</dt><dd>${item.prhsmkAr ? `${escapeHtml(item.prhsmkAr)} ㎡` : "-"}</dd>
        <dt>위반과태료</dt><dd>${item.ffnlg ? `${escapeHtml(item.ffnlg)} 원` : "-"}</dd>
        <dt>위반신고전화번호</dt><dd>${escapeHtml(item.phoneNumber || "-")}</dd>
        <dt>소재지도로명주소</dt><dd>${escapeHtml(item.rdnmadr || "-")}</dd>
        <dt>소재지지번주소</dt><dd>${escapeHtml(item.lnmadr || "-")}</dd>
        <dt>관리기관명</dt><dd>${escapeHtml(item.institutionNm || "-")}</dd>
        <dt>위도</dt><dd>${escapeHtml(item.latitude || "-")}</dd>
        <dt>경도</dt><dd>${escapeHtml(item.longitude || "-")}</dd>
        <dt>데이터기준일자</dt><dd>${escapeHtml(item.referenceDate || "-")}</dd>
        <dt>제공기관코드</dt><dd>${escapeHtml(item.instt_code || "-")}</dd>
        <dt>제공기관기관명</dt><dd>${escapeHtml(item.instt_nm || "-")}</dd>
      </dl>
    `;
    listElement.appendChild(li);
  });
}

function escapeCsvCell(value) {
  const str = String(value ?? "-").replace(/\r?\n/g, " ");
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function exportResultsToCsv(items, filePrefix, statusElement) {
  if (!Array.isArray(items) || items.length === 0) {
    if (statusElement) {
      statusElement.textContent = "저장할 검색 결과가 없습니다.";
    }
    return;
  }

  const headers = [
    "번호",
    "금연구역명",
    "금연구역범위상세",
    "시도명",
    "시군구명",
    "금연구역구분",
    "금연구역지정근거명",
    "금연구역면적(㎡)",
    "위반과태료(원)",
    "위반신고전화번호",
    "소재지도로명주소",
    "소재지지번주소",
    "관리기관명",
    "위도",
    "경도",
    "데이터기준일자",
    "제공기관코드",
    "제공기관기관명"
  ];

  const rows = items.map((item, index) => [
    index + 1,
    item.prhsmkNm || "-",
    item.prhsmkScopeDesc || "-",
    item.ctprvnNm || "-",
    item.signguNm || "-",
    item.prhsmkSe || "-",
    item.prhsmkAppnBasis || "-",
    item.prhsmkAr || "-",
    item.ffnlg || "-",
    item.phoneNumber || "-",
    item.rdnmadr || "-",
    item.lnmadr || "-",
    item.institutionNm || "-",
    item.latitude || "-",
    item.longitude || "-",
    item.referenceDate || "-",
    item.instt_code || "-",
    item.instt_nm || "-"
  ]);

  const csvContent =
    "\uFEFF" +
    [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(","))
      .join("\r\n");

  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const safePrefix = filePrefix.replace(/[\\/:*?"<>|]/g, "_");
  const filename = `${safePrefix}_${y}${m}${d}.csv`;

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  if (statusElement) {
    statusElement.textContent = `${filename} 파일(${items.length.toLocaleString("ko-KR")}건)을 저장했습니다.`;
  }
}

const quickSearchForm = document.querySelector("#quick-search-form");
const quickKeywordInput = document.querySelector("#quick-keyword");
const quickSearchError = document.querySelector("#quick-search-error");
const quickChips = document.querySelectorAll(".quick-chip");
const quickLoading = document.querySelector("#quick-loading");
const quickResultsToolbar = document.querySelector("#quick-results-toolbar");
const quickSearchSummary = document.querySelector("#quick-search-summary");
const quickExcelButton = document.querySelector("#quick-excel-button");
const quickExportStatus = document.querySelector("#quick-export-status");
const quickResultsList = document.querySelector("#quick-results-list");
const quickEmpty = document.querySelector("#quick-empty");
const quickEmptyMessage = document.querySelector("#quick-empty-message");
const quickResetButton = document.querySelector("#quick-reset-button");
const quickError = document.querySelector("#quick-error");
const quickErrorMessage = document.querySelector("#quick-error-message");
const quickErrorDetail = document.querySelector("#quick-error-detail");
const quickRetryButton = document.querySelector("#quick-retry-button");

let lastQuickKeyword = "";
let lastQuickResults = [];

async function runQuickSearch(keyword) {
  const trimmed = keyword.trim();
  const message = getTitleError(trimmed);
  if (message) {
    setFieldError(quickKeywordInput, quickSearchError, message);
    quickKeywordInput.focus();
    return;
  }

  setFieldError(quickKeywordInput, quickSearchError, "");
  lastQuickKeyword = trimmed;
  lastQuickResults = [];

  quickLoading.hidden = false;
  quickResultsToolbar.hidden = true;
  quickResultsList.hidden = true;
  quickEmpty.hidden = true;
  quickError.hidden = true;
  quickExportStatus.textContent = "";
  quickResultsList.innerHTML = "";

  try {
    const { items, totalCount } = await requestSmokingZoneApi(trimmed, 100);
    const displayItems = items.slice(0, 100);

    if (displayItems.length === 0) {
      quickLoading.hidden = true;
      quickEmptyMessage.textContent = `‘${trimmed}’에 해당하는 금연구역 검색 결과가 없습니다.`;
      quickEmpty.hidden = false;
      return;
    }

    lastQuickResults = displayItems;
    quickLoading.hidden = true;

    const hasTotal = Number.isFinite(totalCount) && totalCount > 0;
    quickSearchSummary.textContent = hasTotal
      ? `‘${trimmed}’ 간편 검색: 전체 ${totalCount.toLocaleString("ko-KR")}건 중 ${displayItems.length.toLocaleString("ko-KR")}건을 표시하고 있습니다.`
      : `‘${trimmed}’ 간편 검색: 총 ${displayItems.length.toLocaleString("ko-KR")}건을 표시하고 있습니다.`;
    quickResultsToolbar.hidden = false;

    renderSmokingZoneList(quickResultsList, displayItems);
    quickResultsList.hidden = false;
  } catch (error) {
    quickLoading.hidden = true;
    quickErrorMessage.textContent = "공공데이터를 불러오지 못했습니다.";
    quickErrorDetail.textContent = `네트워크 연결이나 공공데이터포털 서버가 일시적으로 불안정할 수 있습니다. 잠시 후 다시 시도해 주세요. (${error.message})`;
    quickError.hidden = false;
  }
}

if (quickSearchForm) {
  quickSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    runQuickSearch(quickKeywordInput.value);
  });
}

if (quickKeywordInput) {
  quickKeywordInput.addEventListener("input", () => {
    if (!quickSearchError.textContent) return;
    const message = getTitleError(quickKeywordInput.value.trim());
    setFieldError(quickKeywordInput, quickSearchError, message);
  });
}

quickChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const keyword = chip.dataset.keyword || "";
    quickKeywordInput.value = keyword;
    runQuickSearch(keyword);
  });
});

if (quickResetButton) {
  quickResetButton.addEventListener("click", () => {
    quickEmpty.hidden = true;
    quickKeywordInput.focus();
    quickKeywordInput.select();
  });
}

if (quickRetryButton) {
  quickRetryButton.addEventListener("click", () => {
    if (lastQuickKeyword) runQuickSearch(lastQuickKeyword);
  });
}

if (quickExcelButton) {
  quickExcelButton.addEventListener("click", () => {
    exportResultsToCsv(
      lastQuickResults,
      `SmokeFree_간편검색_${lastQuickKeyword || "조회결과"}`,
      quickExportStatus
    );
  });
}

const searchLoading = document.querySelector("#search-loading");
const detailResultsToolbar = document.querySelector("#detail-results-toolbar");
const searchSummary = document.querySelector("#search-summary");
const detailExcelButton = document.querySelector("#detail-excel-button");
const detailExportStatus = document.querySelector("#detail-export-status");
const searchResultsList = document.querySelector("#search-results-list");
const searchEmpty = document.querySelector("#search-empty");
const searchEmptyMessage = document.querySelector("#search-empty-message");
const searchEmptyGuide = document.querySelector("#search-empty-guide");
const changeConditionButton = document.querySelector("#change-condition-button");
const searchError = document.querySelector("#search-error");
const searchErrorMessage = document.querySelector("#search-error-message");
const searchErrorDetail = document.querySelector("#search-error-detail");
const retrySearchButton = document.querySelector("#retry-search-button");
const resultKeyword = document.querySelector("#result-keyword");

let lastDetailResults = [];
let lastDetailPlanId = null;
const planResultsCache = new Map();

const dialogLoading = document.querySelector("#dialog-loading");
const dialogResultsToolbar = document.querySelector("#dialog-results-toolbar");
const dialogSearchSummary = document.querySelector("#dialog-search-summary");
const dialogExcelButton = document.querySelector("#dialog-excel-button");
const dialogExportStatus = document.querySelector("#dialog-export-status");
const dialogResultsList = document.querySelector("#dialog-results-list");
const dialogEmpty = document.querySelector("#dialog-empty");
const dialogEmptyMessage = document.querySelector("#dialog-empty-message");
const dialogEmptyGuide = document.querySelector("#dialog-empty-guide");
const dialogError = document.querySelector("#dialog-error");
const dialogErrorMessage = document.querySelector("#dialog-error-message");
const dialogErrorDetail = document.querySelector("#dialog-error-detail");
const dialogRetryButton = document.querySelector("#dialog-retry-button");

let activeDialogPlan = null;
let lastDialogResults = [];

if (planDialog) {
  planDialog.addEventListener("close", () => {
    activeDialogPlan = null;
  });
}

if (dialogRetryButton) {
  dialogRetryButton.addEventListener("click", () => {
    if (activeDialogPlan) loadDialogSmokingZones(activeDialogPlan, true);
  });
}

if (dialogExcelButton) {
  dialogExcelButton.addEventListener("click", () => {
    if (!activeDialogPlan) return;
    const suffix = activeDialogPlan.qna
      ? `${activeDialogPlan.title}_${activeDialogPlan.qnaCount}`
      : activeDialogPlan.title;
    exportResultsToCsv(
      lastDialogResults,
      `SmokeFree_저장기록_${suffix || "조회결과"}`,
      dialogExportStatus
    );
  });
}

function renderDialogResults(plan, result) {
  const { items, filteredItems, displayItems, totalCount, limitLabel } = result;

  if (displayItems.length === 0) {
    if (plan.qna && items.length > 0) {
      dialogEmptyMessage.textContent = `‘${plan.title}’의 조회 데이터 ${items.length.toLocaleString("ko-KR")}건 중 ‘${plan.qnaCount}’ 조건에 해당하는 금연구역이 없습니다.`;
      dialogEmptyGuide.textContent =
        "상세 시설 유형 조건을 다른 항목으로 바꾸거나 해제해 새로 검색해 보세요.";
    } else {
      dialogEmptyMessage.textContent = `‘${plan.title}’에 해당하는 금연구역 검색 결과가 없습니다.`;
      dialogEmptyGuide.textContent =
        "시군구명 표기(예: 관악구, 가평군)를 확인해 새로 검색해 보세요.";
    }
    dialogEmpty.hidden = false;
    return;
  }

  lastDialogResults = displayItems;
  const hasTotal = Number.isFinite(totalCount) && totalCount > 0;
  if (plan.qna) {
    dialogSearchSummary.textContent = `‘${plan.qnaCount}’ 조건에 일치하는 ${filteredItems.length.toLocaleString("ko-KR")}건 중 ${displayItems.length.toLocaleString("ko-KR")}건을 표시하고 있습니다. (선택 조건: ${limitLabel})`;
  } else {
    dialogSearchSummary.textContent = hasTotal
      ? `전체 ${totalCount.toLocaleString("ko-KR")}건 중 ${displayItems.length.toLocaleString("ko-KR")}건을 표시하고 있습니다. (선택 조건: ${limitLabel})`
      : `총 ${displayItems.length.toLocaleString("ko-KR")}건의 금연구역을 표시하고 있습니다. (선택 조건: ${limitLabel})`;
  }

  dialogResultsToolbar.hidden = false;
  renderSmokingZoneList(dialogResultsList, displayItems);
  dialogResultsList.hidden = false;
}

async function loadDialogSmokingZones(plan, forceReload = false) {
  if (!plan || !dialogLoading) return;

  activeDialogPlan = plan;
  lastDialogResults = [];

  dialogLoading.hidden = false;
  dialogResultsToolbar.hidden = true;
  dialogResultsList.hidden = true;
  dialogEmpty.hidden = true;
  dialogError.hidden = true;
  dialogExportStatus.textContent = "";
  dialogResultsList.innerHTML = "";

  if (!forceReload && planResultsCache.has(plan.id)) {
    dialogLoading.hidden = true;
    renderDialogResults(plan, planResultsCache.get(plan.id));
    return;
  }

  const limit =
    plan.duration === "전체" ? 1000 : Number(plan.duration) || 100;
  const limitLabel =
    plan.duration === "전체" ? "전체 (최대 1,000개)" : `${limit}개`;
  const requestRows = plan.qna ? 1000 : limit;

  try {
    const { items, totalCount } = await requestSmokingZoneApi(
      plan.title,
      requestRows
    );

    if (!activeDialogPlan || activeDialogPlan.id !== plan.id) return;

    const filteredItems = plan.qna
      ? items.filter((item) => matchesFacilityType(item, plan.qnaCount))
      : items;
    const displayItems = filteredItems.slice(0, limit);

    const result = {
      items,
      filteredItems,
      displayItems,
      totalCount,
      limitLabel
    };
    planResultsCache.set(plan.id, result);

    dialogLoading.hidden = true;
    renderDialogResults(plan, result);
  } catch (error) {
    if (!activeDialogPlan || activeDialogPlan.id !== plan.id) return;
    dialogLoading.hidden = true;
    dialogErrorMessage.textContent = "공공데이터를 불러오지 못했습니다.";
    dialogErrorDetail.textContent = `네트워크 연결이나 공공데이터포털 서버가 일시적으로 불안정할 수 있습니다. 잠시 후 다시 시도해 주세요. (${error.message})`;
    dialogError.hidden = false;
  }
}

restartButton.addEventListener("click", () => {
  clearDraft();
  planForm.reset();
  formData.title = "";
  formData.duration = "100";
  formData.qna = false;
  formData.qnaCount = "교육/어린이시설";
  lastDetailResults = [];
  lastDetailPlanId = null;
  heroTitleInput.value = "";
  heroTitleError.textContent = "";
  heroTitleInput.removeAttribute("aria-invalid");
  setFieldError(titleInput, titleError, "");
  setFieldError(flowNicknameInput, flowNicknameError, "");
  updateTitleFeedback();
  updateNicknameFeedback();
  setQnaOpen(false);
  setSubmitState("idle", "");
  searchResultsList.innerHTML = "";
  searchResultsList.hidden = true;
  if (detailResultsToolbar) detailResultsToolbar.hidden = true;
  if (searchSummary) searchSummary.textContent = "";
  if (detailExportStatus) detailExportStatus.textContent = "";
  if (searchEmpty) searchEmpty.hidden = true;
  if (searchError) searchError.hidden = true;
  showStep(0, false);
  plannerSection.scrollIntoView({ block: "start", behavior: "smooth" });
  titleInput.focus();
});

if (changeConditionButton) {
  changeConditionButton.addEventListener("click", () => {
    setSubmitState("idle", "");
    showStep(0);
    plannerSection.scrollIntoView({ block: "start", behavior: "smooth" });
    titleInput.focus();
  });
}

if (retrySearchButton) {
  retrySearchButton.addEventListener("click", () => {
    fetchSmokingZones(lastDetailPlanId);
  });
}

if (detailExcelButton) {
  detailExcelButton.addEventListener("click", () => {
    const suffix = formData.qna
      ? `${formData.title}_${formData.qnaCount}`
      : formData.title;
    exportResultsToCsv(
      lastDetailResults,
      `SmokeFree_상세검색_${suffix || "조회결과"}`,
      detailExportStatus
    );
  });
}

async function fetchSmokingZones(planId = lastDetailPlanId) {
  lastDetailPlanId = planId;
  searchLoading.hidden = false;
  searchResultsList.hidden = true;
  if (detailResultsToolbar) detailResultsToolbar.hidden = true;
  if (searchSummary) searchSummary.textContent = "";
  if (detailExportStatus) detailExportStatus.textContent = "";
  if (searchEmpty) searchEmpty.hidden = true;
  if (searchError) searchError.hidden = true;
  searchResultsList.innerHTML = "";
  lastDetailResults = [];

  const limit =
    formData.duration === "전체" ? 1000 : Number(formData.duration) || 100;
  const limitLabel =
    formData.duration === "전체" ? "전체 (최대 1,000개)" : `${limit}개`;
  const requestRows = formData.qna ? 1000 : limit;

  try {
    const { items, totalCount } = await requestSmokingZoneApi(
      formData.title,
      requestRows
    );

    const filteredItems = formData.qna
      ? items.filter((item) => matchesFacilityType(item, formData.qnaCount))
      : items;
    const displayItems = filteredItems.slice(0, limit);

    if (planId) {
      planResultsCache.set(planId, {
        items,
        filteredItems,
        displayItems,
        totalCount,
        limitLabel
      });
    }

    if (displayItems.length === 0) {
      searchLoading.hidden = true;
      if (formData.qna && items.length > 0) {
        searchEmptyMessage.textContent = `‘${formData.title}’의 조회 데이터 ${items.length.toLocaleString("ko-KR")}건 중 ‘${formData.qnaCount}’ 조건에 해당하는 금연구역이 없습니다.`;
        if (searchEmptyGuide) {
          searchEmptyGuide.textContent =
            "상세 시설 유형 조건을 다른 항목으로 바꾸거나 해제한 뒤 다시 검색해 보세요.";
        }
      } else {
        searchEmptyMessage.textContent = `‘${formData.title}’에 해당하는 금연구역 검색 결과가 없습니다.`;
        if (searchEmptyGuide) {
          searchEmptyGuide.textContent =
            "시군구명 표기(예: 관악구, 가평군)를 확인하거나 다른 지역명으로 조건을 바꿔 다시 검색해 보세요.";
        }
      }
      if (searchEmpty) searchEmpty.hidden = false;
      return;
    }

    lastDetailResults = displayItems;
    searchLoading.hidden = true;

    if (searchSummary && detailResultsToolbar) {
      const hasTotal = Number.isFinite(totalCount) && totalCount > 0;
      if (formData.qna) {
        searchSummary.textContent = `‘${formData.qnaCount}’ 조건에 일치하는 ${filteredItems.length.toLocaleString("ko-KR")}건 중 ${displayItems.length.toLocaleString("ko-KR")}건을 표시하고 있습니다. (선택 조건: ${limitLabel})`;
      } else {
        searchSummary.textContent = hasTotal
          ? `전체 ${totalCount.toLocaleString("ko-KR")}건 중 ${displayItems.length.toLocaleString("ko-KR")}건을 표시하고 있습니다. (선택 조건: ${limitLabel})`
          : `총 ${displayItems.length.toLocaleString("ko-KR")}건의 금연구역을 표시하고 있습니다. (선택 조건: ${limitLabel})`;
      }
      detailResultsToolbar.hidden = false;
    }

    renderSmokingZoneList(searchResultsList, displayItems);
    searchResultsList.hidden = false;
  } catch (error) {
    searchLoading.hidden = true;
    if (searchErrorMessage) {
      searchErrorMessage.textContent = "공공데이터를 불러오지 못했습니다.";
    }
    if (searchErrorDetail) {
      searchErrorDetail.textContent = `네트워크 연결이나 공공데이터포털 서버가 일시적으로 불안정할 수 있습니다. 잠시 후 다시 시도해 주세요. (${error.message})`;
    }
    if (searchError) searchError.hidden = false;
  }
}

restoreDraft();
