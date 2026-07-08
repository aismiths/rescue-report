#!/usr/bin/env node
'use strict'

const readline = require('readline')

const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
const ask = (q) => new Promise(resolve => rl.question(q, resolve))

async function main() {
  console.log('\n🔧 Smith Rescue Report Generator\n')

  const smith = await ask('Smith GitHub username (without @): ')
  const date = new Date().toISOString().split('T')[0]
  const duration = await ask('Duration (e.g. 3.5 hrs): ')
  const packageType = await ask('Package (Auth Rescue / Payment Fix / Security Audit / Deploy Fix / Full Rescue): ')
  const jobId = await ask('Smith Job ID (press Enter to skip): ')

  console.log('\nWhat was broken? (enter each item, empty line to finish):')
  const broken = []
  while (true) {
    const line = await ask('  - ')
    if (!line.trim()) break
    broken.push(line.trim())
  }

  console.log('\nWhat was fixed? (enter each item with commit ref, empty line to finish):')
  const fixed = []
  while (true) {
    const line = await ask('  - ')
    if (!line.trim()) break
    fixed.push(line.trim())
  }

  console.log('\nVerification steps? (enter each checkbox item, empty line to finish):')
  const verify = []
  while (true) {
    const line = await ask('  - [ ] ')
    if (!line.trim()) break
    verify.push(line.trim())
  }

  const watchFor = await ask('\nAnything to watch for? (optional, press Enter to skip): ')
  const jobUrl = jobId ? `https://aismiths.cloud/jobs/${jobId}` : ''
  const guideUrl = await ask('Rescue guide URL (optional, press Enter to skip): ')

  rl.close()

  const report = `# Rescue Report

**Smith:** @${smith}
**Date:** ${date}
**Duration:** ${duration}
**Package:** ${packageType}${jobId ? `\n**Job ID:** ${jobId}` : ''}

---

## What was broken

${broken.map(b => `- ${b}`).join('\n')}

---

## What was fixed

${fixed.map(f => `- ${f}`).join('\n')}

---

## Verify it works

${verify.map(v => `- [ ] ${v}`).join('\n')}

---
${watchFor ? `\n## Watch for\n\n${watchFor}\n\n---\n` : ''}
## Related
${jobUrl ? `\n- Smith job: ${jobUrl}` : ''}
${guideUrl ? `- Rescue guide: ${guideUrl}` : ''}

---

*Rescued by [Smith](https://aismiths.cloud) — the AI project rescue marketplace.*
`

  process.stdout.write('\n--- RESCUE.md ---\n\n')
  process.stdout.write(report)
  process.stdout.write('\n--- end ---\n')
  process.stdout.write('\nCopy the above into RESCUE.md in the client\'s repo root.\n\n')
}

main().catch(e => { console.error(e); process.exit(1) })
