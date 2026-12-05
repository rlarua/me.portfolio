# 리뉴얼 전 베이스라인

포트폴리오 전면 리뉴얼을 시작하기 전의 상태를 기록한 문서입니다. 리뉴얼 후 같은 조건으로 다시 측정해 비교합니다.

## 측정 조건

| 항목 | 값 |
| :--- | :--- |
| 측정일 | 2026-12-05 |
| 기준 커밋 | `76b4738` (`main`) |
| 대상 | `npm run build` 결과물을 `npm run preview`로 띄운 `http://localhost:4173/` |
| 브라우저 | Google Chrome 158 (Chrome DevTools MCP로 제어) |
| Node / npm | v26.13.0 / 11.20.0 |
| 네트워크·CPU 스로틀링 | 없음 (로컬 측정) |

## 스크린샷

| 파일 | 뷰포트 | 전체 페이지 높이 |
| :--- | :--- | :--- |
| `desktop-1280.png` | 1280 × 800, DPR 1 | 4,813px |
| `mobile-375.png` | 375 × 812, DPR 1, 모바일·터치 에뮬레이션 | 8,365px |

- 스크롤 진입 애니메이션이 끝난 상태를 담기 위해 페이지 끝까지 한 번 스크롤한 뒤 촬영했습니다.
- 두 뷰포트 모두 가로 스크롤이 없었고 콘솔 오류·경고는 0건이었습니다.

## Lighthouse

| 범주 | 모바일 | 데스크톱 |
| :--- | :---: | :---: |
| Performance | 79 | 미측정 |
| Accessibility | 87 | 87 |
| Best Practices | 100 | 100 |
| SEO | 82 | 82 |

Accessibility, Best Practices, SEO는 Chrome DevTools MCP의 Lighthouse 감사로 측정했습니다. 이 감사는 Performance 범주를 제공하지 않아, 모바일 Performance는 Lighthouse CLI 13.7.0(`npx lighthouse http://localhost:4173/ --only-categories=performance`, 기본 모바일 프로필·시뮬레이션 스로틀링)으로 따로 측정했습니다. 데스크톱 Performance는 측정하지 않았습니다.

| 모바일 Performance 세부 지표 (Lighthouse CLI, 스로틀링 적용) | 값 |
| :--- | :---: |
| First Contentful Paint | 2.3s |
| Largest Contentful Paint | 4.8s |
| Total Blocking Time | 60ms |
| Cumulative Layout Shift | 0.003 |
| Speed Index | 3.2s |

아래는 스로틀링 없이 성능 트레이스로 잰 값입니다. 위 표와 조건이 달라 수치를 직접 비교할 수 없습니다.

| 지표 (스로틀링 없음, 캐시 무시 새로고침) | 모바일 375px | 데스크톱 1280px |
| :--- | :---: | :---: |
| LCP | 1,466ms | 1,033ms |
| LCP 중 TTFB | 1ms | 1ms |
| LCP 중 렌더 지연 | 1,465ms | 1,032ms |
| CLS | 0.00 | 0.00 |
| 렌더 차단 리소스 제거 시 예상 절감 | 238ms | 242ms |

LCP의 거의 전부가 렌더 지연입니다. 네트워크가 아니라 스크립트 실행과 진입 애니메이션이 첫 화면 표시를 늦추고 있다는 뜻입니다.

### 실패한 감사 항목 (모바일·데스크톱 동일)

접근성

- `color-contrast` — 32개 요소. 밝은 배경 위 Sunset Gold(`#ff9f0a`) 글자의 명암비가 1.96~2.05:1, 비활성 탭 글자가 4.34:1
- `aria-valid-attr-value` — 탭 트리거의 `aria-controls`가 존재하지 않는 패널 id를 가리킴
- `heading-order` — 제목 단계가 건너뜀 (`h4` "계획과 조율")
- `label-content-name-mismatch` — "Site" 링크의 `aria-label`에 보이는 글자가 포함되지 않음
- `landmark-one-main` — `main` 랜드마크 없음

SEO

- `meta-description` — 메타 설명 없음
- `robots-txt` — `robots.txt`가 없어 SPA 폴백 HTML이 응답됨

참고

- `<html lang="en">`으로 선언되어 있으나 본문은 한국어입니다.
- 이 버전의 Lighthouse가 함께 보고하는 Agentic Browsing 범주는 25점이었습니다. 리뉴얼 목표에는 포함하지 않습니다.

## 빌드 산출물

`npm run build` — 성공 (종료 코드 0, 947ms, 2,168개 모듈)

| 파일 | 크기 | gzip |
| :--- | ---: | ---: |
| `dist/index.html` | 1.13 kB | 0.64 kB |
| `dist/assets/index-*.css` | 52.36 kB | 8.70 kB |
| `dist/assets/index-*.js` | 429.97 kB | 138.39 kB |

## Lint

`npm run lint` — 실패 (종료 코드 1, 오류 162건, 경고 0건)

오류는 전부 저장소에 추적되지 않는 에이전트 도구 스크립트에서 나왔고, `src/` 아래 오류는 0건입니다.

| 파일 | 오류 수 |
| :--- | ---: |
| `.claude/skills/impeccable/scripts/detector/detect-antipatterns-browser.js` | 41 |
| `.cursor/skills/impeccable/scripts/detector/detect-antipatterns-browser.js` | 41 |
| `.claude/skills/impeccable/scripts/live-browser.js` | 30 |
| `.cursor/skills/impeccable/scripts/live-browser.js` | 30 |
| `.claude/skills/impeccable/scripts/modern-screenshot.umd.js` | 10 |
| `.cursor/skills/impeccable/scripts/modern-screenshot.umd.js` | 10 |

`eslint.config.js`의 전역 무시 목록이 `dist`뿐이라 `.claude/`, `.cursor/`가 검사 대상에 들어갑니다. 이 162건은 리뉴얼 이전부터 있던 실패이며, 이후 단계에서 생기는 lint 오류와 구분해야 합니다.

## 현행 구조 메모

- 섹션 앵커: 렌더된 DOM에 `#about`, `#skills`, `#projects`, `#contact`가 모두 존재합니다.
- 페이지 구성 순서: 헤더 → Hero(지표 4개) → Technology Stack → Featured Projects(탭 4개, 카드 10개) → 전체 프로젝트 보기 → Engineering Philosophy → Contact → 푸터

---

# 리뉴얼 후 측정

같은 조건(프리뷰 빌드 `http://localhost:4173/`, 스로틀링 없음)으로 2026-12-05에 `feat/portfolio-renewal` 브랜치를 다시 측정했습니다.

## 스크린샷

| 파일 | 뷰포트 | 테마 |
| :--- | :--- | :--- |
| `after-desktop-1280.png` | 1280 × 800, DPR 1, 전체 페이지 | 다크 |
| `after-mobile-375.png` | 375 × 812, DPR 1, 모바일·터치 에뮬레이션, 전체 페이지 | 다크 |
| `after-light-1280.png` | 1280 × 800, DPR 1, 첫 화면 | 라이트 |

## Lighthouse 전후 비교

| 범주 | 리뉴얼 전 | 리뉴얼 후 (모바일·다크) | 리뉴얼 후 (데스크톱·다크) | 리뉴얼 후 (라이트, 스냅샷) |
| :--- | :---: | :---: | :---: | :---: |
| Accessibility | 87 | 100 | 100 | 100 |
| Best Practices | 100 | 100 | 100 | 100 |
| SEO | 82 | 100 | 100 | 100 |
| Performance (모바일) | 79 | 미측정 | — | — |

- 리뉴얼 전 실패 항목 7건(`color-contrast`, `aria-valid-attr-value`, `heading-order`, `label-content-name-mismatch`, `landmark-one-main`, `meta-description`, `robots-txt`)은 모두 통과합니다.
- **Performance 점수는 리뉴얼 후 측정하지 못했습니다.** Chrome DevTools MCP의 감사에는 이 범주가 없습니다. 베이스라인과 같은 방식으로 `npx lighthouse http://localhost:4173/ --only-categories=performance`를 실행해 채워야 합니다.

## 성능 트레이스 전후 비교 (스로틀링 없음, 캐시 무시 새로고침)

| 지표 | 모바일 375px 전 | 모바일 375px 후 | 데스크톱 1280px 전 | 데스크톱 1280px 후 |
| :--- | :---: | :---: | :---: | :---: |
| LCP | 1,466ms | 269ms | 1,033ms | 281ms |
| CLS | 0.00 | 0.00 | 0.00 | 0.00 |

- 모바일은 두 번 측정했고 첫 회는 LCP가 4,483ms였습니다. 렌더 차단 구간이 4.3초였던 것으로 보아 외부 CDN(jsdelivr)의 Pretendard 스타일시트 응답이 그 회차에만 늦었던 것으로 추정합니다(원인을 따로 확인하지는 않았습니다). 표에는 두 번째 값을 적었습니다.
- 폰트 스타일시트는 여전히 렌더를 차단하는 외부 요청입니다. CDN이 느리면 첫 화면이 그만큼 늦어집니다.

## 빌드 산출물 전후 비교

| 파일 | 전 | 후 | 후 (gzip) |
| :--- | ---: | ---: | ---: |
| `dist/assets/index-*.js` | 429.97 kB | 329.35 kB | 103.51 kB |
| `dist/assets/index-*.css` | 52.36 kB | 32.80 kB | — |

framer-motion을 제거하고 애니메이션을 CSS로 옮긴 것이 JS 감소의 대부분입니다.

## 그 밖의 확인

- 뷰포트 375 / 768 / 1280 / 1440 × 다크·라이트 × 한국어·영어 16개 조합에서 가로 스크롤 없음, 콘솔 오류·경고 0건.
- `prefers-reduced-motion: reduce`에서 애니메이션·전환 길이가 0.01ms로 줄고, 성과 숫자는 카운트업 없이 최종값을 바로 표시.
- `npm run lint` 통과(리뉴얼 전 162건은 검사 대상에서 에이전트 도구 디렉토리를 제외해 해소).
