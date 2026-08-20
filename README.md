# me.portfolio

김명겸 — Full-Cycle Product Engineer 개인 포트폴리오 웹사이트.

**Live:** [justin-mk.me](https://justin-mk.me)

---

## Tech Stack

| 분류 | 사용 기술 |
| :--- | :--- |
| **Framework** | React 19, Vite 7 |
| **Styling** | Tailwind CSS 4 |
| **UI** | shadcn/ui (Radix UI) |
| **Animation** | Framer Motion |
| **Icons** | Lucide React |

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
| `npm run lint` | ESLint 검사 |

---

## Project Structure

```
src/
├── App.jsx              # 페이지 레이아웃 및 전체 섹션 구성
├── main.jsx             # 엔트리 포인트
├── index.css            # 전역 스타일 및 디자인 토큰
├── components/          # 화면 구성 컴포넌트
│   └── ui/              # shadcn/ui 기반 공통 컴포넌트
├── data/                # 프로필·프로젝트·기술 스택 데이터 (JSON)
└── lib/                 # 유틸리티
```

프로젝트 및 경력 데이터는 `src/data/` 의 JSON 파일에서 관리합니다. 데이터 구조는
[docs/data-schema.md](docs/data-schema.md) 를 참고하세요.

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
