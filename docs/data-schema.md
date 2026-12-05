# 📊 데이터 스키마 가이드 (Data Schema Guide)

이 프로젝트는 JSON 데이터를 기반으로 포트폴리오 내용을 렌더링합니다. 데이터 구조를 변경하거나 새로운 항목을 추가할 때 아래 가이드를 참고하세요.

---

## 1. 프로젝트 데이터 (`src/data/projects.json`)

`Featured Projects` 섹션에 표시되는 주요 프로젝트 목록입니다.

| 필드명 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `id` | `number` | 고유 식별자 | |
| `title` | `string` | 프로젝트 제목 | |
| `client` | `string` | 고객사 또는 소속 | |
| `period` | `string` | 수행 기간 | 예: "2024.10 - 2025.03" |
| `siteUrl` | `string` | 프로젝트 사이트 URL | 선택 필드. 있을 때 외부 링크 버튼 표시 |
| `tags` | `string[]` | 기술 스택 태그 | 카드 상단에 표시됨 |
| `description` | `string` | 프로젝트 요약 설명 | |
| `category` | `string` | 필터링 카테고리 | `enterprise`, `mobile`, `ai` 중 하나 |
| `keyResults` | `string[]` | 주요 성과/특징 | 리스트 형태로 표시됨 |

---

## 2. 프로젝트 이력 (`src/data/projectHistory.json`)

`Complete Project History` 타임라인 섹션에 표시되는 전체 이력 데이터입니다.

### Phase 객체 (연대별 그룹)
| 필드명 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `period` | `string` | 해당 단계의 전체 기간 | 예: "2022 ~ 2025" |
| `milestone` | `string` | 단계의 핵심 명칭 | 예: "Enterprise AI & Platform" |
| `projects` | `object[]` | 해당 단계의 프로젝트 목록 | 아래 Project 객체 참고 |

### Project 객체 (세부 항목)
| 필드명 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `title` | `string` | 프로젝트 제목 | |
| `client` | `string` | 고객사/회사명 | |
| `period` | `string` | 세부 수행 기간 | |
| `desc` | `string` | 상세 설명 | 카드 앞면에 표시 |
| `tech` | `string` | 사용 기술 스택 | 카드 뒷면에 표시 |
| `iconType` | `string` | 아이콘 타입 | `Layout`, `Server`, `Database`, `Smartphone`, `Cpu`, `Zap`, `Globe` 중 선택 |

---

## 3. 기술 스택 (`src/data/techStacks.json`)

`Technology Stack` 섹션에 표시되는 기술 분류 데이터입니다.

### Category 객체
| 필드명 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `category` | `string` | 기술 카테고리명 | 예: "Native & App" |
| `icon` | `string` | 카테고리 아이콘 | `getIcon` 함수에서 매핑됨 |
| `stack` | `object[]` | 세부 기술 스택 목록 | 아래 Stack 객체 참고 |

### Stack 객체
| 필드명 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `name` | `string` | 기술명 | 예: "Mobile", "Frontend" |
| `skills` | `string[]` | 상세 스킬 목록 | 모달에서 배지로 표시됨 |
| `projects` | `string[]` | 관련 프로젝트명 | 모달 하단에 표시됨 |

---

## 4. 프로필·고정 문구 (`src/data/profile.json`)

화면에 직접 쓰이던 프로필, 성과 지표, 섹션 문구, 철학, 연락처를 모아 둔 파일입니다. 문구는 화면에 나오는 그대로 저장합니다.

| 키 | 타입 | 설명 |
| :--- | :--- | :--- |
| `profile` | `object` | 이름, 직함, 경력, 히어로 문구 |
| `stats` | `object[]` | 히어로 성과 지표 4건 |
| `navigation` | `string[]` | 상단 메뉴. 소문자로 바꾼 값이 섹션 앵커(`#about` 등)가 됨 |
| `sections` | `object` | 섹션별 제목·설명 문구 |
| `categories` | `object[]` | 주요 프로젝트 필터 탭 |
| `philosophy` | `object` | 엔지니어링 철학 섹션 |
| `contact` | `object` | 연락처 섹션과 푸터 |
| `meta` | `object` | 사이트 메타 정보 |

### `profile`
| 필드명 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `name` | `string` | 이름 | |
| `initial` | `string` | 로고 이니셜 | |
| `title` | `string` | 직함 | |
| `experience.value` | `string` | 경력 연수 표기 | 예: "18+" |
| `experience.label` | `string` | 경력 단위 라벨 | 예: "YEARS" |
| `headline` | `string[]` | 히어로 제목 | 항목마다 한 줄 |
| `motto` | `string` | 핵심 문구 | |
| `description` | `string` | 경력 요약 | |

### `stats[]`
| 필드명 | 타입 | 설명 |
| :--- | :--- | :--- |
| `label` | `string` | 지표 이름 |
| `value` | `string` | 수치 표기 |
| `desc` | `string` | 보조 설명 |

### `sections`
| 필드명 | 타입 | 설명 |
| :--- | :--- | :--- |
| `skills.title`, `skills.description` | `string` | 기술 스택 섹션 제목·설명 |
| `projects.title`, `projects.description` | `string` | 주요 프로젝트 섹션 제목·설명 |
| `history.title`, `history.description` | `string` | 전체 이력 섹션 제목·설명 |

### `categories[]`
| 필드명 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `value` | `string` | 필터 값 | `all` 또는 `projects.json`의 `category` 값 |
| `label` | `string` | 탭에 표시되는 이름 | |

### `philosophy`
| 필드명 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `label` | `string` | 섹션 라벨 | |
| `title` | `string` | 섹션 제목 | |
| `lead` | `Segment[][]` | 핵심 메시지 | 바깥 배열이 줄, 안쪽 배열이 글 조각 |
| `principles` | `object[]` | 3대 원칙 | 각 항목은 `title`, `desc` |
| `quoteLabel` | `string` | 인용 카드 라벨 | |
| `quote` | `string` | 인용문 | 따옴표는 화면에서 붙임 |

### `contact`
| 필드명 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `headline` | `Segment[]` | CTA 제목 | |
| `description` | `string` | CTA 설명 | |
| `github.url`, `github.label` | `string` | GitHub 주소와 접근성 라벨 | |
| `email.address`, `email.label` | `string` | 이메일 주소와 접근성 라벨 | |
| `location` | `string` | 푸터 위치 표기 | |
| `copyrightYear` | `string` | 카피라이트 연도 | |

### `meta`
| 필드명 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `domain` | `string` | 서비스 도메인 | |
| `title` | `string` | 문서 제목 | 언어가 바뀌면 화면이 `document.title`에 반영. 한국어 값은 `index.html`의 `<title>`과 같게 유지 |
| `gaId` | `string` | GA4 측정 ID | `index.html`의 gtag 스니펫과 같은 값 |
| `favicon` | `string` | 파비콘 경로 | |

`title`을 뺀 나머지는 값의 기록용입니다. `index.html`은 이 파일을 읽지 않으므로 값을 바꿀 때는 `index.html`(제목, 메타 태그, JSON-LD, gtag 스니펫)도 함께 고쳐야 합니다.

### Segment 객체
한 문장 안에서 일부만 강조할 때 쓰는 글 조각입니다.

| 필드명 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `text` | `string` | 글 내용 | 앞뒤 공백도 그대로 출력됨 |
| `highlight` | `boolean` | 강조색 적용 여부 | 선택 필드 |

---

## 5. 데이터 검증

```bash
npm run validate:data
```

`scripts/validate-data.mjs`가 네 파일의 필수 필드, 허용 값(`category`, `iconType`, `icon`), 건수(주요 프로젝트 10 / 이력 26 / Phase 4 / 스택 카테고리 4 / 스택 그룹 14)를 검사합니다. 오류가 있으면 종료 코드 1로 끝납니다. `techStacks.json`의 프로젝트명이 어느 프로젝트 제목에도 포함되지 않으면 경고만 출력합니다.

---

## 6. 영문 데이터 (`src/data/en/`)

영어 화면은 `src/data/en/` 아래의 같은 이름 파일 네 개(`profile.json`, `projects.json`, `projectHistory.json`, `techStacks.json`)를 읽습니다. 구조는 한국어 원본과 완전히 같고, 값만 번역되어 있습니다.

지켜야 할 규칙

- **항목 수와 순서를 원본과 맞춥니다.** 화면은 프로젝트를 `id`와 배열 위치로 연결합니다. 순서가 어긋나면 영어 화면에서 다른 프로젝트가 열립니다.
- 한/영이 같아야 하는 값(검증 스크립트가 강제): `id`, `category`, `iconType`, `icon`, `siteUrl`, `tags`, `skills`, `highlight`, `copyrightYear`, `github.url`, `email.address`, `meta.domain`, `meta.gaId`, `meta.favicon`.
- `categories[].value`도 필터 값이므로 번역하지 않습니다(검증 스크립트는 확인하지 않습니다). `period`는 "현재" 같은 한국어 표기만 번역합니다.
- `techStacks.json`의 `projects[]`(프로젝트 약칭)는 번역해도 됩니다. 스택과 프로젝트의 연결은 한국어 원본의 이름으로 찾은 뒤 위치로 잇기 때문입니다. 대신 배열 길이는 원본과 같아야 합니다.
- 한국어 원본에 항목을 추가·삭제하면 영문 파일의 같은 위치에도 반영합니다.

`npm run validate:data`는 영문 파일에도 같은 필수 필드·허용 값·건수 검사를 하고, 추가로 한/영의 구조 일치(키 구성, 값의 타입, 배열 길이, 위 목록의 값 일치)를 검사합니다.

화면에 고정된 UI 문구(버튼 이름, 접근성 라벨, 건수 표기 등)는 데이터가 아니라 `src/lib/i18n.ts`의 사전에 있습니다.

---

## 💡 팁: 아이콘 추가하기
새로운 아이콘을 사용하려면 `src/lib/types.ts`의 `ICON_TYPES`와 `src/lib/iconMap.ts`에 `lucide-react` 아이콘을 등록하고, `scripts/validate-data.mjs`의 허용 목록에도 추가해야 합니다.
