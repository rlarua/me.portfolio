// src/data/*.json 무결성 검사. 실행: npm run validate:data
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const dataDir = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data')
const publicDir = resolve(dirname(fileURLToPath(import.meta.url)), '../public')
const load = (name) => JSON.parse(readFileSync(resolve(dataDir, name), 'utf8'))

const PROJECT_CATEGORIES = ['enterprise', 'mobile', 'ai']
const ICON_TYPES = ['Layout', 'Server', 'Database', 'Smartphone', 'Cpu', 'Zap', 'Globe']
const EXPECTED_COUNTS = {
  featuredProjects: 10,
  historyProjects: 29,
  historyPhases: 4,
  stackCategories: 4,
  stackGroups: 15,
}

const errors = []
const warnings = []

const isText = (value) => typeof value === 'string' && value.trim() !== ''
const isTextList = (value) => Array.isArray(value) && value.length > 0 && value.every(isText)

const requireText = (object, fields, where) => {
  for (const field of fields) {
    if (!isText(object?.[field])) errors.push(`${where}: "${field}" 누락 또는 빈 값`)
  }
}
const requireTextList = (object, fields, where) => {
  for (const field of fields) {
    if (!isTextList(object?.[field])) errors.push(`${where}: "${field}"는 비어 있지 않은 문자열 배열이어야 함`)
  }
}
const requireSegments = (segments, where) => {
  if (!Array.isArray(segments) || segments.length === 0 || !segments.every((s) => isText(s?.text))) {
    errors.push(`${where}: text를 가진 조각 배열이어야 함`)
  }
}

// --- projects.json ---
const projects = load('projects.json')
const projectIds = new Set()
projects.forEach((project, index) => {
  const where = `projects.json[${index}] (${project.title ?? '제목 없음'})`
  if (typeof project.id !== 'number') errors.push(`${where}: "id"는 숫자여야 함`)
  if (projectIds.has(project.id)) errors.push(`${where}: id ${project.id} 중복`)
  projectIds.add(project.id)
  requireText(project, ['title', 'client', 'period', 'description', 'category'], where)
  requireTextList(project, ['tags', 'keyResults'], where)
  if (!PROJECT_CATEGORIES.includes(project.category)) {
    errors.push(`${where}: 허용되지 않은 category "${project.category}"`)
  }
  if (project.siteUrl !== undefined && !/^https?:\/\//.test(project.siteUrl)) {
    errors.push(`${where}: siteUrl은 http(s) URL이어야 함`)
  }
  if (project.demoUrl !== undefined && !/^https?:\/\//.test(project.demoUrl)) {
    errors.push(`${where}: demoUrl은 http(s) URL이어야 함`)
  }
  if (project.visuals !== undefined) {
    if (!Array.isArray(project.visuals) || project.visuals.length === 0) {
      errors.push(`${where}: visuals는 비어 있지 않은 배열이어야 함`)
    } else {
      project.visuals.forEach((visual, visualIndex) => {
        const visualWhere = `${where}.visuals[${visualIndex}]`
        requireText(visual, ['src', 'caption', 'description'], visualWhere)
        if (isText(visual?.src)) {
          const assetPath = resolve(publicDir, visual.src.replace(/^\/+/, ''))
          if (!existsSync(assetPath)) {
            errors.push(`${visualWhere}: 이미지 파일이 존재하지 않음 (${visual.src})`)
          }
        }
      })
    }
  }
})

// --- projectHistory.json ---
const history = load('projectHistory.json')
const historyProjects = []
history.forEach((phase, phaseIndex) => {
  const where = `projectHistory.json[${phaseIndex}] (${phase.milestone ?? '마일스톤 없음'})`
  requireText(phase, ['period', 'milestone'], where)
  if (!Array.isArray(phase.projects) || phase.projects.length === 0) {
    errors.push(`${where}: "projects"가 비어 있음`)
    return
  }
  phase.projects.forEach((project, index) => {
    const projectWhere = `${where}.projects[${index}] (${project.title ?? '제목 없음'})`
    requireText(project, ['title', 'client', 'period', 'desc', 'tech', 'iconType'], projectWhere)
    if (!ICON_TYPES.includes(project.iconType)) {
      errors.push(`${projectWhere}: 허용되지 않은 iconType "${project.iconType}"`)
    }
    historyProjects.push(project)
  })
})

// --- techStacks.json ---
const techStacks = load('techStacks.json')
const knownTitles = [...projects, ...historyProjects].map((project) => project.title).filter(isText)
let stackGroupCount = 0
techStacks.forEach((category, categoryIndex) => {
  const where = `techStacks.json[${categoryIndex}] (${category.category ?? '카테고리 없음'})`
  requireText(category, ['category', 'icon'], where)
  if (!ICON_TYPES.includes(category.icon)) errors.push(`${where}: 허용되지 않은 icon "${category.icon}"`)
  if (!Array.isArray(category.stack) || category.stack.length === 0) {
    errors.push(`${where}: "stack"이 비어 있음`)
    return
  }
  category.stack.forEach((group, index) => {
    const groupWhere = `${where}.stack[${index}] (${group.name ?? '이름 없음'})`
    stackGroupCount += 1
    requireText(group, ['name'], groupWhere)
    requireTextList(group, ['skills', 'projects'], groupWhere)
    for (const name of Array.isArray(group.projects) ? group.projects : []) {
      // 스택의 프로젝트명은 약칭이라 제목에 포함되면 매칭으로 본다.
      if (isText(name) && !knownTitles.some((title) => title.includes(name))) {
        warnings.push(`${groupWhere}: 프로젝트 "${name}"와 일치하는 제목이 projects/projectHistory에 없음`)
      }
    }
  })
})

// --- profile.json ---
const profileData = load('profile.json')
const { profile, stats, sections, categories, philosophy, contact, meta } = profileData
requireText(profile, ['name', 'initial', 'title', 'motto', 'description'], 'profile.json profile')
requireText(profile?.experience, ['value', 'label'], 'profile.json profile.experience')
requireTextList(profile, ['headline'], 'profile.json profile')
if (!Array.isArray(stats) || stats.length !== 4) errors.push('profile.json stats: 4건이어야 함')
;(Array.isArray(stats) ? stats : []).forEach((stat, index) => {
  requireText(stat, ['label', 'value', 'desc'], `profile.json stats[${index}]`)
})
requireTextList(profileData, ['navigation'], 'profile.json')
for (const key of ['skills', 'projects', 'history']) {
  requireText(sections?.[key], ['title', 'description'], `profile.json sections.${key}`)
}
const categoryValues = (Array.isArray(categories) ? categories : []).map((category) => category.value)
;(Array.isArray(categories) ? categories : []).forEach((category, index) => {
  requireText(category, ['value', 'label'], `profile.json categories[${index}]`)
})
for (const value of ['all', ...PROJECT_CATEGORIES]) {
  if (!categoryValues.includes(value)) errors.push(`profile.json categories: "${value}" 탭 누락`)
}
for (const value of categoryValues) {
  if (value !== 'all' && !PROJECT_CATEGORIES.includes(value)) {
    errors.push(`profile.json categories: 허용되지 않은 값 "${value}"`)
  }
}
requireText(philosophy, ['label', 'title', 'quoteLabel', 'quote'], 'profile.json philosophy')
;(Array.isArray(philosophy?.lead) ? philosophy.lead : [null]).forEach((line, index) => {
  requireSegments(line, `profile.json philosophy.lead[${index}]`)
})
if (!Array.isArray(philosophy?.principles) || philosophy.principles.length !== 3) {
  errors.push('profile.json philosophy.principles: 3건이어야 함')
}
;(Array.isArray(philosophy?.principles) ? philosophy.principles : []).forEach((principle, index) => {
  requireText(principle, ['title', 'desc'], `profile.json philosophy.principles[${index}]`)
})
requireSegments(contact?.headline, 'profile.json contact.headline')
requireText(contact, ['description', 'location', 'copyrightYear'], 'profile.json contact')
requireText(contact?.github, ['url', 'label'], 'profile.json contact.github')
requireText(contact?.email, ['address', 'label'], 'profile.json contact.email')
requireText(meta, ['domain', 'title', 'gaId', 'favicon'], 'profile.json meta')

// --- 한/영 구조 일치 ---
// 영문본은 한국어 원본과 같은 구조·순서·id여야 한다. 문자열 내용은 달라도 되지만 형태는 같아야 한다.
const SAME_VALUE_KEYS = new Set([
  'id', 'category', 'iconType', 'icon', 'siteUrl', 'demoUrl', 'src', 'tags', 'skills',
  'url', 'address', 'gaId', 'domain', 'favicon', 'highlight', 'copyrightYear',
])
const compareShape = (ko, en, where, key = '') => {
  if (Array.isArray(ko) || Array.isArray(en)) {
    if (!Array.isArray(ko) || !Array.isArray(en)) return errors.push(`${where}: 한/영 타입 불일치(배열)`)
    if (ko.length !== en.length) return errors.push(`${where}: 한/영 배열 길이 불일치 (${ko.length} / ${en.length})`)
    if (SAME_VALUE_KEYS.has(key) && JSON.stringify(ko) !== JSON.stringify(en)) {
      errors.push(`${where}: 한/영 값이 같아야 함`)
    }
    ko.forEach((item, index) => compareShape(item, en[index], `${where}[${index}]`, key))
    return
  }
  if (ko !== null && typeof ko === 'object') {
    if (en === null || typeof en !== 'object') return errors.push(`${where}: 한/영 타입 불일치(객체)`)
    const koKeys = Object.keys(ko)
    const enKeys = Object.keys(en)
    if (koKeys.join('|') !== enKeys.join('|')) {
      return errors.push(`${where}: 한/영 키 불일치 (${koKeys.join(', ')} / ${enKeys.join(', ')})`)
    }
    for (const childKey of koKeys) compareShape(ko[childKey], en[childKey], `${where}.${childKey}`, childKey)
    return
  }
  if (typeof ko !== typeof en) return errors.push(`${where}: 한/영 타입 불일치 (${typeof ko} / ${typeof en})`)
  if (SAME_VALUE_KEYS.has(key) && ko !== en) errors.push(`${where}: 한/영 값이 같아야 함 ("${ko}" / "${en}")`)
  if (typeof en === 'string' && en.trim() === '') errors.push(`${where}: 영문 값이 비어 있음`)
  if (typeof en === 'string' && /[가-힣]/.test(en)) warnings.push(`${where}: 영문본에 한글이 남아 있음 ("${en}")`)
}

const enProjects = load('en/projects.json')
const enHistory = load('en/projectHistory.json')
const enTechStacks = load('en/techStacks.json')
const enProfile = load('en/profile.json')
compareShape(projects, enProjects, 'en/projects.json')
compareShape(history, enHistory, 'en/projectHistory.json')
compareShape(techStacks, enTechStacks, 'en/techStacks.json')
compareShape(profileData, enProfile, 'en/profile.json')
categories.forEach((category, index) => {
  if (category.value !== enProfile.categories?.[index]?.value) {
    errors.push(`en/profile.json categories[${index}]: value가 한국어 원본과 같아야 함`)
  }
})

// 스택 → 프로젝트 교차 참조는 한국어 제목으로 매칭한 위치(id·인덱스)를 쓰므로,
// 영문본은 같은 자리에 같은 개수의 프로젝트명이 있기만 하면 같은 대상으로 해석된다.
const countStackLinks = (stacks) =>
  stacks.reduce((total, category) => total + category.stack.reduce((sum, group) => sum + group.projects.length, 0), 0)
const stackLinkCount = { ko: countStackLinks(techStacks), en: countStackLinks(enTechStacks) }
if (stackLinkCount.ko !== stackLinkCount.en) {
  errors.push(`스택 → 프로젝트 참조 개수 불일치 (한 ${stackLinkCount.ko} / 영 ${stackLinkCount.en})`)
}
const enHistoryProjectCount = enHistory.reduce((total, phase) => total + phase.projects.length, 0)
const enStackGroupCount = enTechStacks.reduce((total, category) => total + category.stack.length, 0)

// --- 건수 ---
const counts = {
  featuredProjects: projects.length,
  historyProjects: historyProjects.length,
  historyPhases: history.length,
  stackCategories: techStacks.length,
  stackGroups: stackGroupCount,
}
for (const [key, expected] of Object.entries(EXPECTED_COUNTS)) {
  if (counts[key] !== expected) errors.push(`건수 불일치: ${key} = ${counts[key]} (기대값 ${expected})`)
}

console.log(
  `건수: 주요 프로젝트 ${counts.featuredProjects} / 이력 ${counts.historyProjects} / Phase ${counts.historyPhases} / 스택 카테고리 ${counts.stackCategories} / 스택 그룹 ${counts.stackGroups}`,
)
console.log(
  `건수(영문): 주요 프로젝트 ${enProjects.length} / 이력 ${enHistoryProjectCount} / Phase ${enHistory.length} / 스택 카테고리 ${enTechStacks.length} / 스택 그룹 ${enStackGroupCount}`,
)
console.log(`스택 → 프로젝트 참조: 한 ${stackLinkCount.ko}건 / 영 ${stackLinkCount.en}건`)
for (const warning of warnings) console.warn(`경고: ${warning}`)
for (const error of errors) console.error(`오류: ${error}`)
console.log(`결과: 오류 ${errors.length}건, 경고 ${warnings.length}건`)
process.exit(errors.length > 0 ? 1 : 0)
