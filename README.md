# me.portfolio

김명겸 — Full-Cycle Product Engineer 개인 포트폴리오 웹사이트.

**Live:** [justin-mk.me](https://justin-mk.me)

---

## Tech Stack

| 분류 | 사용 기술 |
| :--- | :--- |
| **Language** | TypeScript 6 (strict) |
| **Framework** | React 19, Vite 7 |
| **Styling** | Tailwind CSS 4 (시맨틱 디자인 토큰, 다크/라이트 테마) |
| **UI** | Radix UI (Dialog, Slot), class-variance-authority |
| **Animation** | CSS 애니메이션 (라이브러리 없음) |
| **Icons** | Lucide React |
| **Font** | Pretendard Variable |

---

## Getting Started

Node.js 20 이상이 필요합니다.

```bash
# 1. 레포지토리 클론
git clone https://github.com/rlarua/me.portfolio.git
cd me.portfolio

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행
npm run dev
```

개발 서버는 `http://localhost:5173` 에서 실행됩니다.

### Scripts

| 명령 | 설명 |
| :--- | :--- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 (`dist/`) |
| `npm run preview` | 빌드 결과물 로컬 확인 |
| `npm run typecheck` | TypeScript 타입 검사 (`tsc --noEmit`) |
| `npm run lint` | ESLint 검사 |
| `npm run validate:data` | `src/data/` JSON의 필수 필드·건수·한/영 구조 일치 검사 |

코드를 고친 뒤에는 `npm run typecheck && npm run lint && npm run build`를, 데이터를 고친 뒤에는 `npm run validate:data`도 함께 실행합니다.

---

## Project Structure

```
src/
├── App.tsx               # 페이지 셸: 섹션 배치, 프로젝트 상세 뷰·이력 이동 상태
├── main.tsx              # 엔트리 포인트
├── index.css             # 디자인 토큰(색상·타이포·간격·모션)과 전역 규칙
├── components/
│   ├── layout/           # SiteHeader, SiteFooter, Container, SectionHeader
│   ├── sections/         # Hero, TechStack, Projects, History, Philosophy, Contact
│   ├── features/         # ProjectDetailDialog, FilterChips
│   └── ui/               # Button, Badge, Dialog 등 공통 프리미티브
├── data/                 # 한국어 원본 데이터 (JSON)
│   └── en/               # 영문 데이터 (원본과 같은 구조·순서)
└── lib/                  # 타입, 데이터 접근, i18n, 테마, 유틸리티
scripts/
└── validate-data.mjs     # 데이터 검증 스크립트
```

프로젝트 및 경력 데이터는 `src/data/` 의 JSON 파일에서 관리합니다. 데이터 구조는
[docs/data-schema.md](docs/data-schema.md) 를 참고하세요.

### 테마와 언어

| 기능 | 기본값 | 저장 키 (`localStorage`) | 구현 |
| :--- | :--- | :--- | :--- |
| 테마 | 다크 | `portfolio-theme` (`dark` / `light`) | `src/lib/theme.ts`, `<html data-theme>` |
| 언어 | 한국어 | `portfolio-locale` (`ko` / `en`) | `src/lib/i18n.ts`, `<html lang>` |

- 헤더의 버튼으로 전환하며 선택은 다음 방문에도 유지됩니다.
- 화면에 고정된 UI 문구는 `src/lib/i18n.ts`의 사전에, 콘텐츠는 `src/data/`(한국어)와 `src/data/en/`(영어)에 있습니다.
- 영어 콘텐츠를 고칠 때는 한국어 원본과 항목 수·순서·`id`를 맞춰야 합니다. `npm run validate:data`가 확인합니다.

---

## Documentation

- [데이터 스키마](docs/data-schema.md)
- [디자인 가이드](docs/디자인_가이드.md)

---

## Contact

**김명겸 | Full-Cycle Product Engineer**

- **GitHub:** [@rlarua](https://github.com/rlarua)
- **Email:** [rlarua@outlook.com](mailto:rlarua@outlook.com)

---

## License

MIT
