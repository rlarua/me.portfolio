// src/data/*.json 무결성 검사. 실행: npm run validate:data
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const dataDir = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data')
const load = (name) => JSON.parse(readFileSync(resolve(dataDir, name), 'utf8'))

const PROJECT_CATEGORIES = ['enterprise', 'mobile', 'ai']
const ICON_TYPES = ['Layout', 'Server', 'Database', 'Smartphone', 'Cpu', 'Zap', 'Globe']
const EXPECTED_COUNTS = {
  featuredProjects: 10,
  historyProjects: 26,
  historyPhases: 4,
  stackCategories: 4,
  stackGroups: 14,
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
const { profile, stats, navigation, sections, categories, philosophy, contact, meta } = profileData
requireText(profile, ['name', 'initial', 'title', 'motto', 'description'], 'profile.json profile')
requireText(profile?.experience, ['value', 'label'], 'profile.json profile.experience')
requireTextList(profile, ['headline'], 'profile.json profile')
if (!Array.isArray(stats) || stats.length !== 4) errors.push('profile.json stats: 4건이어야 함')
;(Array.isArray(stats) ? stats : []).forEach((stat, index) => {
  requireText(stat, ['label', 'value', 'desc'], `profile.json stats[${index}]`)
})
requireTextList(profileData, ['navigation'], 'profile.json')
for (const key of ['skills', 'projects']) {
  requireText(sections?.[key], ['title', 'description'], `profile.json sections.${key}`)
}
requireText(
  sections?.history,
  ['prompt', 'showLabel', 'hideLabel', 'title', 'description'],
  'profile.json sections.history',
)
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
for (const warning of warnings) console.warn(`경고: ${warning}`)
for (const error of errors) console.error(`오류: ${error}`)
console.log(`결과: 오류 ${errors.length}건, 경고 ${warnings.length}건`)
process.exit(errors.length > 0 ? 1 : 0)
