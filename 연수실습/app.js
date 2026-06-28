/**
 * 질문나라 - 학교 학습 질의응답 플랫폼 비즈니스 로직
 * 
 * [안내] 이 스크립트는 브라우저 내부의 LocalStorage(로컬 스토리지: 브라우저가 제공하는 영구 저장소)를
 * 사용하여 데이터를 저장하고 로드합니다. 로그인 기능은 개발 편의를 위해 '테스트 유저(user_01)'로 자동 가정하여 작동합니다.
 */

// 1. 임시 로그인 사용자 설정 (요구사항 반영)
const DEFAULT_USER = {
  id: "user_01",
  name: "테스트 유저(user_01)",
  avatar: "테"
};

// 2. 초기 로드 시 보여줄 샘플 데이터 정의 (사용자가 앱 동작을 이해하기 쉽도록 제공)
const SAMPLE_KEYWORDS = ["수학", "영어", "물리", "미적분", "고2", "수능", "화학"];

const SAMPLE_NOTICES = [
  {
    id: "n_1",
    title: "1학기 기말고사 대비 수학 클리닉 운영 안내",
    content: "다음 주 월요일부터 매일 방과 후 1시간 동안 수학실에서 질문 답변 클리닉이 운영됩니다. 평소 헷갈렸던 미적분이나 확률과 통계 문제가 있다면 주저 말고 찾아오세요! 현직 수학 선생님들께서 친절하게 멘토링해 드립니다.",
    createdAt: "2026-06-27"
  },
  {
    id: "n_2",
    title: "질문 게시판 이용 가이드 (바른 언어 사용)",
    content: "서로 돕고 배우는 따뜻한 학습 커뮤니티를 만들기 위해, 질문과 답변을 작성할 때는 항상 고운 말과 존댓말을 사용해 주세요. 불쾌감을 주는 욕설이나 무성의한 답변은 관리자에 의해 제재를 받을 수 있습니다.",
    createdAt: "2026-06-25"
  },
  {
    id: "n_3",
    title: "이번 주 학습 우수 답변자 선정 결과",
    content: "지난 한 주 동안 동료 학생들의 어려운 질문에 가장 친절하고 상세하게 답변해 준 '이영희(user_03)' 학생이 우수 답변자로 선정되었습니다. 축하합니다! 상품은 학생회실에서 수령해 가시기 바랍니다.",
    createdAt: "2026-06-20"
  }
];

const SAMPLE_QUESTIONS = [
  {
    id: "q_1",
    title: "미적분학 삼각함수의 극한 공식 유도 질문입니다.",
    content: "교과서에 나오는 'lim (x->0) sinx / x = 1' 공식의 기하학적 증명 과정이 잘 이해가 안 가요. 단위원에서 삼각형 면적과 부채꼴 면적을 비교할 때 tanx와 x의 대소관계가 유도되는 정확한 원리를 쉽게 설명해주실 분 계신가요?",
    keywords: ["수학", "미적분", "고2"],
    authorId: "user_02",
    authorName: "김철수(user_02)",
    createdAt: "2026-06-28T02:00:00.000Z",
    replies: [
      {
        "id": "r_1_1",
        "content": "단위원을 그린 후 각도가 x일 때, 삼각형 OAB의 넓이는 (1/2)*sinx이고 부채꼴 OAB의 넓이는 (1/2)*x입니다. 그리고 탄젠트 값을 이용한 큰 삼각형 OAD의 넓이는 (1/2)*tanx가 됩니다. 면적으로 비교하면 넓이가 뚜렷하게 비교되기 때문에 sinx < x < tanx 라는 공식이 성립하게 됩니다! 양변을 sinx로 나누어 샌드위치 정리를 쓰면 쉽게 유도돼요.",
        "authorId": "user_03",
        "authorName": "이영희(user_03)",
        "createdAt": "2026-06-28T02:15:00.000Z"
      }
    ]
  },
  {
    "id": "q_2",
    "title": "물리1 시간-속도 그래프 해석 문제 도와주세요 ㅠㅠ",
    "content": "등가속도 직선 운동 공식만 외워서 풀려니까 응용이 안 되네요. 문제에서 처음 속도가 2m/s이고 4초 동안 가속도가 3m/s²이라고 하는데, 이걸 공식 말고 시간-속도 그래프(v-t 그래프)를 그려서 이동거리를 구하는 법을 가르쳐주세요.",
    "keywords": ["물리"],
    "authorId": "user_04",
    "authorName": "박민준(user_04)",
    "createdAt": "2026-06-27T08:30:00.000Z",
    "replies": [
      {
        "id": "r_2_1",
        "content": "세로축을 속도(v), 가로축을 시간(t)으로 잡고 점을 찍어보세요. t=0일 때 v=2이고, 가속도가 3이므로 1초당 속도가 3씩 증가합니다. 즉, 4초 뒤 속도는 2 + (3 * 4) = 14m/s가 됩니다. 그래프를 그리면 사다리꼴 모양이 나옵니다. 사다리꼴의 넓이를 구하면 이동거리가 되는데, 넓이는 (윗변 2 + 아랫변 14) * 높이 4 / 2 = 32m가 됩니다. 그래프 면적이 곧 이동거리가 됨을 꼭 기억하세요!",
        "authorId": "user_01",
        "authorName": "테스트 유저(user_01)",
        "createdAt": "2026-06-27T09:00:00.000Z"
      }
    ]
  },
  {
    "id": "q_3",
    "title": "영어 관계대명사 that과 what의 구분법이 헷갈립니다.",
    "content": "문법 문제를 풀 때 빈칸에 that을 넣어야 할지 what을 넣어야 할지 매번 헷갈립니다. 선행사가 있고 없고의 차이라고는 들었는데, 실전 문장에서 어떻게 바로 구분해낼 수 있는지 꿀팁 좀 공유해 주세요!",
    "keywords": ["영어", "수능"],
    "authorId": "user_05",
    "authorName": "최수아(user_05)",
    "createdAt": "2026-06-26T12:00:00.000Z",
    "replies": []
  }
];

// 3. 앱 상태 관리 객체 (State: 애플리케이션의 현재 상태 데이터를 메모리에 보관하는 객체)
let state = {
  keywords: [],
  questions: [],
  notices: [],
  activeKeyword: null, // 현재 필터링 중인 키워드 (null이면 '전체보기' 상태)
  currentSelectedQuestionId: null // 상세 보기 모달로 열려있는 질문의 ID
};

// 4. 로컬 스토리지(LocalStorage) 데이터 저장 및 불러오기 헬퍼 함수
function loadData() {
  // 로컬 스토리지에 저장된 값이 없으면 초기 샘플 데이터를 삽입
  if (!localStorage.getItem("edu_keywords")) {
    localStorage.setItem("edu_keywords", JSON.stringify(SAMPLE_KEYWORDS));
  }
  if (!localStorage.getItem("edu_notices")) {
    localStorage.setItem("edu_notices", JSON.stringify(SAMPLE_NOTICES));
  }
  if (!localStorage.getItem("edu_questions")) {
    localStorage.setItem("edu_questions", JSON.stringify(SAMPLE_QUESTIONS));
  }

  // JSON.parse(): 문자열로 저장되어 있는 JSON 데이터를 원래의 자바스크립트 객체/배열로 해독(파싱)하는 함수
  state.keywords = JSON.parse(localStorage.getItem("edu_keywords"));
  state.notices = JSON.parse(localStorage.getItem("edu_notices"));
  state.questions = JSON.parse(localStorage.getItem("edu_questions"));
}

function saveData(key, value) {
  // JSON.stringify(): 자바스크립트 객체/배열을 저장하기 편리하도록 한 줄의 텍스트 문자열로 변환하는 함수
  localStorage.setItem(key, JSON.stringify(value));
}

// 5. DOM 엘리먼트 캐싱 (자바스크립트에서 조작할 화면상의 HTML 요소들을 미리 변수에 담아두는 과정)
const elements = {
  headerUsername: document.getElementById("header-username"),
  headerUserAvatar: document.getElementById("header-user-avatar"),
  keywordListContainer: document.getElementById("keyword-list-container"),
  keywordAddForm: document.getElementById("keyword-add-form"),
  newKeywordInput: document.getElementById("new-keyword-input"),
  questionCreateForm: document.getElementById("question-create-form"),
  questionTitleInput: document.getElementById("question-title-input"),
  questionContentInput: document.getElementById("question-content-input"),
  questionTagsInput: document.getElementById("question-tags-input"),
  totalQuestionCount: document.getElementById("total-question-count"),
  questionListContainer: document.getElementById("question-list-container"),
  noticeListContainer: document.getElementById("notice-list-container"),
  
  // 질문 상세 모달 관련
  questionModalOverlay: document.getElementById("question-modal-overlay"),
  questionModalCloseBtn: document.getElementById("question-modal-close-btn"),
  detailAuthorAvatar: document.getElementById("detail-author-avatar"),
  detailAuthorName: document.getElementById("detail-author-name"),
  detailCreatedDate: document.getElementById("detail-created-date"),
  detailQuestionTitle: document.getElementById("detail-question-title"),
  detailQuestionContent: document.getElementById("detail-question-content"),
  detailTagsContainer: document.getElementById("detail-tags-container"),
  detailReplyCount: document.getElementById("detail-reply-count"),
  replyListContainer: document.getElementById("reply-list-container"),
  replyCreateForm: document.getElementById("reply-create-form"),
  newReplyInput: document.getElementById("new-reply-input"),

  // 공지사항 모달 관련
  noticeModalOverlay: document.getElementById("notice-modal-overlay"),
  noticeModalCloseBtn: document.getElementById("notice-modal-close-btn"),
  noticeDetailDate: document.getElementById("notice-detail-date"),
  noticeDetailContent: document.getElementById("notice-detail-content")
};

// 6. UI 렌더링 함수군 (데이터의 변화에 맞춰 화면을 갱신하는 함수들)

// 6.1. 헤더 사용자 정보 표시
function renderHeaderUserInfo() {
  elements.headerUsername.textContent = DEFAULT_USER.name;
  elements.headerUserAvatar.textContent = DEFAULT_USER.avatar;
}

// 6.2. 1단: 좌측 키워드 리스트 렌더링
function renderKeywords() {
  elements.keywordListContainer.innerHTML = "";

  // '전체보기' 필터 태그 생성
  const allTag = document.createElement("button");
  allTag.className = `keyword-tag all-tags ${state.activeKeyword === null ? 'active' : ''}`;
  allTag.textContent = "🏷️ 전체보기";
  allTag.addEventListener("click", () => {
    state.activeKeyword = null;
    renderKeywords();
    renderFeed();
  });
  elements.keywordListContainer.appendChild(allTag);

  // 개별 키워드 태그 생성
  state.keywords.forEach(keyword => {
    const tag = document.createElement("button");
    tag.className = `keyword-tag ${state.activeKeyword === keyword ? 'active' : ''}`;
    tag.textContent = `🏷️ ${keyword}`;
    tag.addEventListener("click", () => {
      // 이미 선택된 키워드 클릭 시 해제, 아니면 해당 키워드로 필터링 적용
      if (state.activeKeyword === keyword) {
        state.activeKeyword = null;
      } else {
        state.activeKeyword = keyword;
      }
      renderKeywords();
      renderFeed();
    });
    elements.keywordListContainer.appendChild(tag);
  });
}

// 6.3. 날짜 포맷 변환용 유틸리티 함수 (몇 분 전, 몇 시간 전 또는 YYYY-MM-DD 표시)
function formatTimeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return "방금 전";
  if (diffMin < 60) return `${diffMin}분 전`;
  if (diffHour < 24) return `${diffHour}시간 전`;
  if (diffDay < 7) return `${diffDay}일 전`;

  // 오래된 날짜는 날짜 형식 그대로 반환
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// 6.4. 2단: 중앙 질문 피드 렌더링
function renderFeed() {
  elements.questionListContainer.innerHTML = "";

  // 활성화된 키워드 태그가 있다면 그 키워드가 포함된 질문만 필터링(filtering)
  let filteredQuestions = state.questions;
  if (state.activeKeyword) {
    filteredQuestions = state.questions.filter(q => q.keywords.includes(state.activeKeyword));
  }

  // 총 피드 질문 개수 업데이트
  elements.totalQuestionCount.textContent = filteredQuestions.length;

  if (filteredQuestions.length === 0) {
    // 필터링 결과가 없을 때 보여줄 안내 화면
    elements.questionListContainer.innerHTML = `
      <div class="empty-feed-placeholder">
        <div class="empty-icon">🔍</div>
        <div class="empty-title">등록된 질문이 없습니다.</div>
        <div class="empty-desc">궁금한 내용을 먼저 질문해 보거나 다른 태그를 골라보세요.</div>
      </div>
    `;
    return;
  }

  // 최신 질문이 피드 가장 위에 올라오도록 역순 정렬하여 카드 생성
  [...filteredQuestions].reverse().forEach(question => {
    const card = document.createElement("article");
    card.className = "question-card";
    card.setAttribute("aria-label", "질문 카드");
    
    // 첫 이름 글자를 이용한 프로필 아바타 텍스트 추출
    const avatarChar = question.authorName ? question.authorName.charAt(0) : "학생";
    const dateFormatted = formatTimeAgo(question.createdAt);
    const replyCount = question.replies ? question.replies.length : 0;

    // 질문 카드 내부 템플릿 마크업 작성
    card.innerHTML = `
      <div class="card-header">
        <div class="card-author-info">
          <div class="card-avatar">${avatarChar}</div>
          <span class="card-author">${question.authorName}</span>
        </div>
        <span class="card-date">${dateFormatted}</span>
      </div>
      <h3 class="card-title">${escapeHTML(question.title)}</h3>
      <p class="card-excerpt">${escapeHTML(question.content)}</p>
      <div class="card-footer">
        <div class="card-tags">
          ${question.keywords.map(tag => `<span class="card-tag">🏷️ ${tag}</span>`).join('')}
        </div>
        <div class="card-stats">
          <div class="stat-item" title="답변 개수">
            <span class="stat-icon">💬</span>
            <span>답변 ${replyCount}</span>
          </div>
        </div>
      </div>
    `;

    // 카드를 클릭했을 때 해당 질문의 상세 내용 모달 열기 등록
    card.addEventListener("click", () => {
      openQuestionDetailModal(question.id);
    });

    elements.questionListContainer.appendChild(card);
  });
}

// 6.5. 3단: 우측 공지사항 렌더링
function renderNotices() {
  elements.noticeListContainer.innerHTML = "";

  state.notices.forEach(notice => {
    const noticeItem = document.createElement("div");
    noticeItem.className = "notice-item";
    
    noticeItem.innerHTML = `
      <span class="notice-tag">공지</span>
      <h3 class="notice-item-title">${escapeHTML(notice.title)}</h3>
      <div class="notice-item-date">${notice.createdAt}</div>
    `;

    // 공지사항 항목 클릭 시 상세 정보 모달 열기 등록
    noticeItem.addEventListener("click", () => {
      openNoticeDetailModal(notice);
    });

    elements.noticeListContainer.appendChild(noticeItem);
  });
}

// 7. 모달 제어 함수군

// 7.1. 질문 상세 정보 모달 열기
function openQuestionDetailModal(questionId) {
  state.currentSelectedQuestionId = questionId;
  const question = state.questions.find(q => q.id === questionId);
  if (!question) return;

  // 상세 데이터 바인딩
  elements.detailAuthorAvatar.textContent = question.authorName ? question.authorName.charAt(0) : "U";
  elements.detailAuthorName.textContent = question.authorName;
  elements.detailCreatedDate.textContent = new Date(question.createdAt).toLocaleString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  elements.detailQuestionTitle.textContent = question.title;
  elements.detailQuestionContent.textContent = question.content;
  
  // 태그 목록 렌더링
  elements.detailTagsContainer.innerHTML = question.keywords.map(tag => `<span class="card-tag">🏷️ ${tag}</span>`).join('');
  
  // 답변 리스트 렌더링
  renderReplies(question.replies);

  // 모달 보이기
  elements.questionModalOverlay.classList.add("active");
  document.body.style.overflow = "hidden"; // 모달 아래 본문 스크롤 막기
}

// 7.2. 모달 내 답변(댓글) 렌더링 함수
function renderReplies(replies) {
  elements.replyListContainer.innerHTML = "";
  elements.detailReplyCount.textContent = replies.length;

  if (replies.length === 0) {
    elements.replyListContainer.innerHTML = `
      <div style="text-align: center; padding: 24px; color: var(--text-muted); font-size: 0.85rem;">
        아직 등록된 답변이 없습니다. 지식을 나누어 학생의 공부를 도와주세요!
      </div>
    `;
    return;
  }

  replies.forEach(reply => {
    const card = document.createElement("div");
    card.className = "reply-card";
    const avatarChar = reply.authorName ? reply.authorName.charAt(0) : "U";
    const timeFormatted = formatTimeAgo(reply.createdAt);

    card.innerHTML = `
      <div class="reply-card-header">
        <div class="card-author-info">
          <div class="card-avatar" style="width: 20px; height: 20px; font-size: 0.65rem;">${avatarChar}</div>
          <span class="card-author" style="font-size: 0.75rem;">${reply.authorName}</span>
          ${reply.authorId === DEFAULT_USER.id ? '<span class="user-role" style="font-size: 0.6rem; padding: 1px 6px;">나</span>' : ''}
        </div>
        <span class="card-date">${timeFormatted}</span>
      </div>
      <p class="reply-card-content">${escapeHTML(reply.content)}</p>
    `;
    elements.replyListContainer.appendChild(card);
  });
}

// 7.3. 공지사항 상세 모달 열기
function openNoticeDetailModal(notice) {
  document.getElementById("notice-modal-title").textContent = notice.title;
  elements.noticeDetailDate.textContent = `등록일자: ${notice.createdAt}`;
  elements.noticeDetailContent.textContent = notice.content;

  elements.noticeModalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

// 7.4. 질문 상세 모달 닫기
function closeQuestionDetailModal() {
  elements.questionModalOverlay.classList.remove("active");
  document.body.style.overflow = "auto";
  state.currentSelectedQuestionId = null;
  elements.newReplyInput.value = "";
}

// 7.5. 공지사항 모달 닫기
function closeNoticeDetailModal() {
  elements.noticeModalOverlay.classList.remove("active");
  document.body.style.overflow = "auto";
}

// 8. 이벤트 등록 및 사용자 액션 처리 로직

// 8.1. 좌측 사이드바: 새 키워드 추가 처리
elements.keywordAddForm.addEventListener("submit", (e) => {
  e.preventDefault(); // submit으로 인한 브라우저 자동 새로고침(reload)을 방지
  const newKeyword = elements.newKeywordInput.value.trim();
  if (!newKeyword) return;

  // 이미 존재하는 키워드가 아닌 경우에만 저장소와 상태를 업데이트
  if (!state.keywords.includes(newKeyword)) {
    state.keywords.push(newKeyword);
    saveData("edu_keywords", state.keywords);
    renderKeywords();
  }

  elements.newKeywordInput.value = "";
});

// 8.2. 중앙 피드: 새 질문 작성 등록 처리
elements.questionCreateForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = elements.questionTitleInput.value.trim();
  const content = elements.questionContentInput.value.trim();
  const tagsText = elements.questionTagsInput.value.trim();

  if (!title || !content) return;

  // 쉼표로 분리한 태그들을 쪼개어 정돈하고 빈 값 제거
  let inputKeywords = tagsText
    ? tagsText.split(",").map(tag => tag.trim()).filter(tag => tag.length > 0)
    : [];

  // 입력된 새로운 태그들을 기존 키워드 목록에 추가 및 저장
  inputKeywords.forEach(tag => {
    if (!state.keywords.includes(tag)) {
      state.keywords.push(tag);
    }
  });
  saveData("edu_keywords", state.keywords);
  renderKeywords();

  // 요구사항: '테스트 유저(user_01)'가 작성자로 고정 설정되어 데이터 구조에 포함됨
  const newQuestion = {
    id: `q_${Date.now()}`,
    title: title,
    content: content,
    keywords: inputKeywords.length > 0 ? inputKeywords : ["기타"], // 태그 없을 시 '기타' 분류 지정
    authorId: DEFAULT_USER.id,
    authorName: DEFAULT_USER.name,
    createdAt: new Date().toISOString(),
    replies: []
  };

  // 질문 목록에 새 질문 추가 후 로컬 스토리지에 영구 보관
  state.questions.push(newQuestion);
  saveData("edu_questions", state.questions);

  // 작성 폼 초기화 및 화면 피드 목록 다시 그리기
  elements.questionTitleInput.value = "";
  elements.questionContentInput.value = "";
  elements.questionTagsInput.value = "";
  
  renderFeed();
});

// 8.3. 모달: 새 답변 등록 처리
elements.replyCreateForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const replyContent = elements.newReplyInput.value.trim();
  if (!replyContent || !state.currentSelectedQuestionId) return;

  // 현재 상세 보기 중인 질문 인덱스 찾기
  const questionIndex = state.questions.findIndex(q => q.id === state.currentSelectedQuestionId);
  if (questionIndex === -1) return;

  // 새 답변(댓글) 객체 생성 (테스트 유저 정보 바인딩)
  const newReply = {
    id: `r_${Date.now()}`,
    content: replyContent,
    authorId: DEFAULT_USER.id,
    authorName: DEFAULT_USER.name,
    createdAt: new Date().toISOString()
  };

  // 기존 질문에 답변 목록 추가 및 로컬 스토리지 데이터 동기화
  state.questions[questionIndex].replies.push(newReply);
  saveData("edu_questions", state.questions);

  // 모달 내부 답변 UI 목록 갱신 및 백그라운드 피드(댓글 수 표시) 동기화 갱신
  renderReplies(state.questions[questionIndex].replies);
  renderFeed();

  // 입력창 초기화
  elements.newReplyInput.value = "";
});

// 8.4. 모달 오버레이(배경) 영역 클릭 시 닫기 바인딩
elements.questionModalOverlay.addEventListener("click", (e) => {
  // 모달 외부 영역을 클릭했을 때만 닫기
  if (e.target === elements.questionModalOverlay) {
    closeQuestionDetailModal();
  }
});

elements.noticeModalOverlay.addEventListener("click", (e) => {
  if (e.target === elements.noticeModalOverlay) {
    closeNoticeDetailModal();
  }
});

// 8.5. 닫기 버튼 바인딩
elements.questionModalCloseBtn.addEventListener("click", closeQuestionDetailModal);
elements.noticeModalCloseBtn.addEventListener("click", closeNoticeDetailModal);


// 9. 보안 및 텍스트 이스케이프 헬퍼 함수
// (HTML 인젝션을 방지하기 위해 특수문자 <, >, & 등을 안전한 문자로 치환)
function escapeHTML(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}

// 10. 앱 초기 구동 시작점 (Init)
function init() {
  loadData();
  renderHeaderUserInfo();
  renderKeywords();
  renderFeed();
  renderNotices();
}

// 웹 페이지 로드가 완료되면 앱 구동 시작
document.addEventListener("DOMContentLoaded", init);
