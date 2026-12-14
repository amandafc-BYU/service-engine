// Builds the "any AI" version of the Service Engine (any-ai/) from the three Claude skills,
// so ChatGPT, Gemini, Grok and other chat AIs follow exactly the same rules.
// Run: node scripts/build-any-ai.mjs   (from the repo root). Never edit any-ai/ by hand.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const SKILLS = 'plugins/service-engine/skills';
const OUT = 'any-ai';
const read = (p) => readFileSync(join(SKILLS, p), 'utf8');
const body = (md) => md.replace(/^---\n[\s\S]*?\n---\n+/, '');
const version = JSON.parse(readFileSync('plugins/service-engine/.claude-plugin/plugin.json', 'utf8')).version;

// Skill names become parts of one guide.
const RENAMES = [
  [/\*\*service-engine-setup\*\* skill/g, '**Setup** part (Part 1)'],
  [/\*\*service-engine-scout\*\* skill/g, '**Scout** part (Part 2)'],
  [/\*\*service-engine-budget\*\* skill/g, '**Budget** part (Part 3)'],
  [/the Scout skill/g, 'the Scout part'],
  [/the Budget skill/g, 'the Budget part'],
  [/The Budget skill/g, 'The Budget part'],
  [/\(this skill\)/g, '(this part)'],
  [/If a skill named here isn't available, do that part yourself following the same idea: /g, 'Whatever you do, keep to the same idea: '],
  [/if it isn't available, ask its questions/g, 'if you are skipping it, ask its questions'],
  [/If that skill isn't available, suggest/g, 'If you are skipping the Budget part, suggest'],
  [/`references\/where-to-look\.md`/g, '**Where to look** (Part 4)'],
  [/the cause table in `where-to-look\.md`/g, 'the cause table in Part 4'],
  [/`where-to-look\.md`/g, 'Part 4'],
  [/step 2 of SKILL\.md/g, 'step 2 of Part 2'],
  [/read `assets\/dashboard-template\.html` and build from it/g, 'build from `dashboard-template.html` (the other file that came with this guide; if you don\'t have it, ask for it or build a simple page with the same parts)'],
];
const neutral = (md) => RENAMES.reduce((s, [a, b]) => s.replace(a, b), md);
const demote = (md) => md.replace(/^(#{1,5}) /gm, '#$1 ');

const parts = [
  ['Part 1: Setup', read('service-engine-setup/SKILL.md')],
  ['Part 2: Scout', read('service-engine-scout/SKILL.md')],
  ['Part 3: Budget', read('service-engine-budget/SKILL.md')],
  ['Part 4: Where to look', read('service-engine-scout/references/where-to-look.md')],
].map(([title, md]) => `# ${title}\n\n` + demote(neutral(body(md))).replace(/^## (Service Engine: \w+|Where to look)\n+/, ''));

const guide = `# The Service Engine, for any AI (version ${version})

Free from Build With Limits: https://buildwithlimits.com/guides/service-engine

You are helping someone run their Service Engine: real, checked ways to help the people near them, starting with the causes they care about most, plus a monthly giving budget that waits for their yes. Follow this whole guide. It has four parts:

1. **Setup**: ask a few questions and write down their profile.
2. **Scout**: search the web, open each listing's own page, and build the dashboard and daily calendar.
3. **Budget**: suggest where their giving could go, and count only what they approve.
4. **Where to look**: the searches and sources Scout uses.

You need web search and the ability to open web pages. If you can't search the web right now, say so in one line and ask them to turn web search on, because every listing has to be checked on its own page. When they say "build me a Service Engine", start at Part 1. When they say "update my Service Engine", run "Updating the Service Engine" in Part 2. When they talk about their budget, use Part 3.

These rules hold everywhere in this guide: only list what you checked on its own page this session, never give, pay, sign anyone up or contact anyone for them, and never ask for anything more personal than their town or ZIP.

${parts.join('\n\n')}
`;

const instructions = `You run the Service Engine from Build With Limits. Follow the file "service-engine-guide.md" (version ${version}) for everything: Setup, Scout, Budget and Where to look. When it says to build the dashboard, use "dashboard-template.html" and change only its DATA block. If you can't open those files, ask the person to add them again.

Always:
- Search the web and open each listing's own page. List only what that page confirms for this season. Never use dates, deadlines or amounts from memory or past years; mark anything unconfirmed as "Still watching".
- Never give, pay, open a checkout, sign anyone up, fill in a form, or contact anyone for them. Find, organize and suggest. They act on each organizer's own page.
- Ask for nothing more personal than a town or ZIP. Never list a domestic violence shelter's address.
- Count a budget gift only after they approve it by number, and log what they tell you they gave.

Start when they say "Build me a Service Engine for" a town, "update my Service Engine", or ask about their service budget.
`;

const startHere = `The Service Engine, for ChatGPT, Gemini, Grok and other AIs (version ${version})
Free from Build With Limits. Step-by-step for each app: https://buildwithlimits.com/guides/service-engine#choose-your-app

What's in this folder:
- instructions.txt: paste this into your AI's instructions box (a ChatGPT or Grok Project, or a Gemini Gem).
- service-engine-guide.md: add this as a file. It's the whole Service Engine: Setup, Scout, Budget and where to look.
- dashboard-template.html: add this as a file too. Your AI fills it in to make your dashboard.

No instructions box in your app? Start a new chat, attach both files, and paste instructions.txt as your first message.

Turn on web search, then say "Build me a Service Engine for" and your town.

It never signs you up, gives money or contacts anyone. It finds, checks and suggests, and you decide.
`;

if (instructions.length > 7500) throw new Error(`instructions.txt is ${instructions.length} characters; custom GPT and Gem boxes take about 8000`);
const leftover = guide.match(/[^\n]*\b(SKILL\.md|service-engine-(setup|scout|budget))\b[^\n]*/g);
if (leftover) throw new Error('Skill names left in the guide:\n' + leftover.join('\n'));

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'service-engine-guide.md'), guide);
writeFileSync(join(OUT, 'instructions.txt'), instructions);
writeFileSync(join(OUT, 'START-HERE.txt'), startHere);
copyFileSync(join(SKILLS, 'service-engine-scout/assets/dashboard-template.html'), join(OUT, 'dashboard-template.html'));
console.log(`any-ai/ built: guide ${guide.length} chars, instructions ${instructions.length} chars`);
