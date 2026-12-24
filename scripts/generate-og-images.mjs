import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '..')

const WIDTH = 1200
const HEIGHT = 630
const LOCALES = ['vi', 'en', 'zh']

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function truncateText(text, maxChars) {
  const clean = String(text || '').trim()
  if (clean.length <= maxChars) return clean
  return `${clean.slice(0, maxChars - 1).trim()}…`
}

function wrapLines(text, maxCharsPerLine, maxLines = 2) {
  const clean = String(text || '').trim()
  if (!clean) return []
  if (maxLines === 1) return [truncateText(clean, maxCharsPerLine)]

  const words = clean.split(/\s+/)
  const lines = []
  let current = ''
  let index = 0

  while (index < words.length) {
    const word = words[index]
    const candidate = current ? `${current} ${word}` : word

    if (candidate.length <= maxCharsPerLine) {
      current = candidate
      index++
    } else {
      if (!current) {
        current = truncateText(word, maxCharsPerLine)
        index++
      }
      lines.push(current)
      current = ''

      if (lines.length === maxLines - 1) {
        const rest = words.slice(index).join(' ')
        if (rest) {
          lines.push(truncateText(rest, maxCharsPerLine))
        }
        return lines
      }
    }
  }

  if (current) lines.push(current)
  return lines.slice(0, maxLines)
}

async function createRoundedAvatarBuffer(imagePath, w, h, radius = 24) {
  const resized = await sharp(imagePath)
    .resize(w, h, { fit: 'cover', position: 'top' })
    .png()
    .toBuffer()

  const maskSvg = Buffer.from(
    `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="${w}" height="${h}" rx="${radius}" ry="${radius}" fill="#fff"/>
    </svg>`
  )

  return sharp(resized)
    .composite([{ input: maskSvg, blend: 'dest-in' }])
    .png()
    .toBuffer()
}

async function createContainedPreviewBuffer(imagePath, w, h, radius = 18) {
  const resized = await sharp(imagePath)
    .resize(w - 32, h - 32, {
      fit: 'contain',
      background: { r: 255, g: 255, b: 255, alpha: 1 }
    })
    .extend({
      top: 16,
      bottom: 16,
      left: 16,
      right: 16,
      background: { r: 255, g: 255, b: 255, alpha: 1 }
    })
    .png()
    .toBuffer()

  const maskSvg = Buffer.from(
    `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="${w}" height="${h}" rx="${radius}" ry="${radius}" fill="#fff"/>
    </svg>`
  )

  return sharp(resized)
    .composite([{ input: maskSvg, blend: 'dest-in' }])
    .png()
    .toBuffer()
}

function renderTechPills(items, startX, y, maxRight = 785) {
  let cursorX = startX
  const pills = []

  for (const item of items.slice(0, 5)) {
    const label = String(item)
    const pillW = Math.max(88, Math.round(label.length * 10.2 + 30))
    if (cursorX + pillW > maxRight) break

    pills.push(`
      <g transform="translate(${cursorX}, ${y})">
        <rect x="0" y="0" width="${pillW}" height="38" rx="10" fill="#131c2e" stroke="#263554" stroke-width="1.5"/>
        <text x="${Math.round(pillW / 2)}" y="24" text-anchor="middle" fill="#cbd5e1" font-family="Consolas, 'Segoe UI', sans-serif" font-size="14.5" font-weight="600">${escapeXml(label)}</text>
      </g>
    `)
    cursorX += pillW + 10
  }

  return pills.join('\n')
}

function buildProfileCardSvg({
  badgeText,
  brand,
  fullName,
  displayName,
  role,
  headline,
  stats,
  techList,
  domainHost,
  githubHost
}) {
  const headlineLines = wrapLines(headline, 46, 2)
  const pillsSvg = renderTechPills(techList, 64, 468)

  const statsSvg = (stats || []).slice(0, 3).map((st, idx) => {
    const x = 64 + idx * 238
    return `
      <g transform="translate(${x}, 372)">
        <rect x="0" y="0" width="224" height="72" rx="14" fill="#0f172a" stroke="#1e293b" stroke-width="1.5"/>
        <text x="16" y="31" fill="#38bdf8" font-family="Consolas, 'Segoe UI', sans-serif" font-size="22" font-weight="700">${escapeXml(st.value)}</text>
        <text x="16" y="53" fill="#94a3b8" font-family="'Segoe UI', Arial, sans-serif" font-size="12.5" font-weight="500">${escapeXml(truncateText(st.label, 25))}</text>
      </g>
    `
  }).join('\n')

  return Buffer.from(`
    <svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#070b14"/>
          <stop offset="55%" stop-color="#0c1426"/>
          <stop offset="100%" stop-color="#09101f"/>
        </linearGradient>
        <linearGradient id="accentBar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#2563eb"/>
          <stop offset="50%" stop-color="#0ea5e9"/>
          <stop offset="100%" stop-color="#14b8a6"/>
        </linearGradient>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" stroke-width="0.7" stroke-opacity="0.45"/>
        </pattern>
      </defs>

      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)"/>
      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)"/>
      <rect x="0" y="0" width="${WIDTH}" height="6" fill="url(#accentBar)"/>
      <rect x="28" y="28" width="${WIDTH - 56}" height="${HEIGHT - 56}" rx="28" fill="none" stroke="#1e293b" stroke-width="1.5"/>

      <g transform="translate(64, 62)">
        <rect x="0" y="0" width="356" height="36" rx="18" fill="#111d35" stroke="#2563eb" stroke-opacity="0.55" stroke-width="1.2"/>
        <circle cx="18" cy="18" r="5" fill="#10b981"/>
        <text x="34" y="23" fill="#7dd3fc" font-family="Consolas, 'Segoe UI', sans-serif" font-size="13.5" font-weight="700" letter-spacing="0.8">${escapeXml(badgeText)}</text>
      </g>

      <text x="64" y="160" fill="#f8fafc" font-family="'Segoe UI', Arial, sans-serif" font-size="50" font-weight="800">${escapeXml(fullName)} <tspan fill="#38bdf8" font-size="32" font-weight="700">(${escapeXml(displayName)})</tspan></text>
      <text x="64" y="206" fill="#60a5fa" font-family="'Segoe UI', Arial, sans-serif" font-size="25" font-weight="700">${escapeXml(role)}</text>

      ${headlineLines
        .map(
          (line, i) =>
            `<text x="64" y="${260 + i * 35}" fill="#cbd5e1" font-family="'Segoe UI', Arial, sans-serif" font-size="22" font-weight="500">${escapeXml(line)}</text>`
        )
        .join('\n')}

      ${statsSvg}
      ${pillsSvg}

      <rect x="826" y="76" width="310" height="382" rx="30" fill="#111c33" stroke="#2b3f66" stroke-width="2"/>

      <g transform="translate(826, 474)">
        <rect x="0" y="0" width="310" height="84" rx="18" fill="#0d1526" stroke="#1e293b" stroke-width="1.5"/>
        <text x="20" y="34" fill="#38bdf8" font-family="Consolas, monospace" font-size="17" font-weight="700">${escapeXml(brand)}</text>
        <text x="20" y="60" fill="#94a3b8" font-family="Consolas, 'Segoe UI', sans-serif" font-size="14.5">${escapeXml(domainHost)}</text>
      </g>

      <text x="64" y="554" fill="#64748b" font-family="Consolas, 'Segoe UI', sans-serif" font-size="15.5" font-weight="600">${escapeXml(domainHost)}${githubHost ? `  ·  ${escapeXml(githubHost)}` : ''}</text>
    </svg>
  `)
}

function buildProjectCardSvg({
  badgeText,
  project,
  fullName,
  displayName,
  role,
  domainHost,
  hasCover
}) {
  const titleLines = wrapLines(project.title, 33, 2)
  const taglineLines = wrapLines(project.tagline, 52, 2)
  const pillsSvg = renderTechPills(project.techStack || [], 64, 464, 780)

  const rightDiagramSvg = !hasCover
    ? `
      <g transform="translate(816, 102)">
        <rect x="0" y="0" width="320" height="404" rx="24" fill="#0d1527" stroke="#233554" stroke-width="1.5"/>
        <text x="22" y="36" fill="#7dd3fc" font-family="Consolas, 'Segoe UI', sans-serif" font-size="13" font-weight="700">SYSTEM ARCHITECTURE</text>
        ${(project.architecture?.nodes || []).slice(0, 4).map((node, i) => `
          <g transform="translate(18, ${54 + i * 83})">
            <rect x="0" y="0" width="284" height="68" rx="12" fill="#131f38" stroke="#2a3f68" stroke-width="1.2"/>
            <text x="14" y="24" fill="#38bdf8" font-family="Consolas, 'Segoe UI', sans-serif" font-size="11.5" font-weight="700">${escapeXml(`${i + 1}. ${truncateText(node.layer, 28)}`)}</text>
            <text x="14" y="47" fill="#e2e8f0" font-family="'Segoe UI', Arial, sans-serif" font-size="13.5" font-weight="600">${escapeXml(truncateText(node.title, 31))}</text>
          </g>
        `).join('\n')}
      </g>
    `
    : `
      <g transform="translate(816, 102)">
        <rect x="0" y="0" width="320" height="178" rx="24" fill="#111c33" stroke="#2b3f66" stroke-width="2"/>
        <rect x="0" y="196" width="320" height="210" rx="22" fill="#0d1527" stroke="#233554" stroke-width="1.5"/>
        <text x="20" y="228" fill="#7dd3fc" font-family="Consolas, 'Segoe UI', sans-serif" font-size="12.5" font-weight="700">SYSTEM LAYERS</text>
        ${(project.architecture?.nodes || []).slice(0, 2).map((node, i) => `
          <g transform="translate(18, ${244 + i * 76})">
            <rect x="0" y="0" width="284" height="62" rx="12" fill="#131f38" stroke="#2a3f68" stroke-width="1.2"/>
            <text x="14" y="22" fill="#38bdf8" font-family="Consolas, 'Segoe UI', sans-serif" font-size="11" font-weight="700">${escapeXml(`${i + 1}. ${truncateText(node.layer, 28)}`)}</text>
            <text x="14" y="43" fill="#e2e8f0" font-family="'Segoe UI', Arial, sans-serif" font-size="13" font-weight="600">${escapeXml(truncateText(node.title, 31))}</text>
          </g>
        `).join('\n')}
      </g>
    `

  return Buffer.from(`
    <svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgProj" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#070b14"/>
          <stop offset="55%" stop-color="#0d172c"/>
          <stop offset="100%" stop-color="#080f1d"/>
        </linearGradient>
        <linearGradient id="accentProj" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0ea5e9"/>
          <stop offset="50%" stop-color="#3b82f6"/>
          <stop offset="100%" stop-color="#10b981"/>
        </linearGradient>
        <pattern id="gridProj" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" stroke-width="0.7" stroke-opacity="0.45"/>
        </pattern>
      </defs>

      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bgProj)"/>
      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#gridProj)"/>
      <rect x="0" y="0" width="${WIDTH}" height="6" fill="url(#accentProj)"/>
      <rect x="28" y="28" width="${WIDTH - 56}" height="${HEIGHT - 56}" rx="28" fill="none" stroke="#1e293b" stroke-width="1.5"/>

      <g transform="translate(64, 62)">
        <rect x="0" y="0" width="290" height="36" rx="18" fill="#111d35" stroke="#0ea5e9" stroke-opacity="0.55" stroke-width="1.2"/>
        <text x="18" y="23" fill="#7dd3fc" font-family="Consolas, 'Segoe UI', sans-serif" font-size="13" font-weight="700" letter-spacing="0.6">${escapeXml(badgeText)}</text>

        <rect x="304" y="0" width="${Math.max(134, project.category.length * 10 + 34)}" height="36" rx="18" fill="#172554"/>
        <text x="322" y="23" fill="#93c5fd" font-family="Consolas, 'Segoe UI', sans-serif" font-size="13.5" font-weight="700">${escapeXml(project.category)}</text>
      </g>

      ${titleLines
        .map(
          (line, i) =>
            `<text x="64" y="${152 + i * 46}" fill="#f8fafc" font-family="'Segoe UI', Arial, sans-serif" font-size="36" font-weight="800">${escapeXml(line)}</text>`
        )
        .join('\n')}

      ${taglineLines
        .map(
          (line, i) =>
            `<text x="64" y="${262 + i * 31}" fill="#cbd5e1" font-family="'Segoe UI', Arial, sans-serif" font-size="20" font-weight="500">${escapeXml(line)}</text>`
        )
        .join('\n')}

      <g transform="translate(64, 352)">
        <rect x="0" y="0" width="716" height="84" rx="16" fill="#0f1b33" stroke="#2563eb" stroke-opacity="0.5" stroke-width="1.5"/>
        <text x="20" y="30" fill="#38bdf8" font-family="Consolas, 'Segoe UI', sans-serif" font-size="13.5" font-weight="700">ARCHITECTURE HIGHLIGHT</text>
        <text x="20" y="59" fill="#f1f5f9" font-family="Consolas, 'Segoe UI', sans-serif" font-size="19.5" font-weight="700">${escapeXml(truncateText(project.architecture?.badge || '', 52))}</text>
      </g>

      ${pillsSvg}
      ${rightDiagramSvg}

      <text x="64" y="554" fill="#94a3b8" font-family="'Segoe UI', Arial, sans-serif" font-size="16.5" font-weight="600">${escapeXml(fullName)} (${escapeXml(displayName)})  ·  <tspan fill="#60a5fa">${escapeXml(role)}</tspan>  ·  <tspan fill="#64748b" font-family="Consolas, monospace">${escapeXml(domainHost)}</tspan></text>
    </svg>
  `)
}

async function main() {
  const outDir = path.join(ROOT_DIR, 'public', 'og')
  const projectsOutDir = path.join(outDir, 'projects')
  await fs.mkdir(projectsOutDir, { recursive: true })

  const avatarPath = path.join(ROOT_DIR, 'src', 'assets', 'home', 'pr_namnh.png')
  const teracomPath = path.join(ROOT_DIR, 'src', 'assets', 'home', 'teracom.webp')

  const roundedAvatar = await createRoundedAvatarBuffer(avatarPath, 294, 366, 24)
  const containedTeracom = await createContainedPreviewBuffer(teracomPath, 304, 162, 18)

  let generatedCount = 0

  for (const locale of LOCALES) {
    const jsonPath = path.join(ROOT_DIR, 'messages', `${locale}.json`)
    const raw = JSON.parse(await fs.readFile(jsonPath, 'utf8'))
    const meta = raw.Metadata
    const portfolio = raw.Portfolio
    const personal = portfolio.personal
    const domainHost = String(meta.siteUrl || 'https://www.webgiare.xyz').replace(/^https?:\/\//, '')
    const githubSocial = (portfolio.socials || []).find((s) => s.id === 'github')
    const githubHost = githubSocial?.url ? String(githubSocial.url).replace(/^https?:\/\//, '') : ''
    const coreTechs = (portfolio.allTechMarquee || []).slice(0, 5)

    // 1. Home OG image
    const homeSvg = buildProfileCardSvg({
      badgeText: meta.ogBadgeHome,
      brand: personal.brand,
      fullName: personal.fullName,
      displayName: personal.displayName,
      role: personal.role,
      headline: personal.headline,
      stats: portfolio.stats,
      techList: coreTechs,
      domainHost,
      githubHost
    })

    await sharp(homeSvg)
      .composite([{ input: roundedAvatar, left: 834, top: 84 }])
      .png({ quality: 90, compressionLevel: 9 })
      .toFile(path.join(outDir, `home-${locale}.png`))
    generatedCount++

    // 2. Resume OG image
    const resumeSvg = buildProfileCardSvg({
      badgeText: meta.ogBadgeResume,
      brand: personal.brand,
      fullName: personal.fullName,
      displayName: personal.displayName,
      role: personal.role,
      headline: raw.Resume?.metaDescription || personal.subheadline,
      stats: portfolio.stats,
      techList: coreTechs,
      domainHost,
      githubHost
    })

    await sharp(resumeSvg)
      .composite([{ input: roundedAvatar, left: 834, top: 84 }])
      .png({ quality: 90, compressionLevel: 9 })
      .toFile(path.join(outDir, `resume-${locale}.png`))
    generatedCount++

    // 3. Per-project OG images
    for (const project of portfolio.projects) {
      const hasCover = project.id === 'teracom-solution'
      const projSvg = buildProjectCardSvg({
        badgeText: meta.ogBadgeProject,
        project,
        fullName: personal.fullName,
        displayName: personal.displayName,
        role: personal.role,
        domainHost,
        hasCover
      })

      const pipeline = sharp(projSvg)
      if (hasCover) {
        pipeline.composite([{ input: containedTeracom, left: 824, top: 110 }])
      }

      await pipeline
        .png({ quality: 90, compressionLevel: 9 })
        .toFile(path.join(projectsOutDir, `${project.id}-${locale}.png`))
      generatedCount++
    }
  }

  await fs.copyFile(path.join(outDir, 'home-vi.png'), path.join(outDir, 'og-default.png'))
  generatedCount++

  console.log(`[SEO/OG] Successfully generated ${generatedCount} OpenGraph 1200x630 PNG images in public/og/`)
}

main().catch((err) => {
  console.error('[SEO/OG] Failed to generate OG images:', err)
  process.exit(1)
})
