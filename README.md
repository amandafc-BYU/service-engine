# Service Engine

Free AI skills that find real ways to help people near you, starting with the causes you care about most. They work in Claude, ChatGPT, Gemini, Grok and other AIs.

Your AI searches for drives, wish lists, local fundraisers and volunteer shifts in your town and checks each one on its own page. Then it builds you a dashboard:

- **Virtual tab:** ways to help from home.
- **Local tab:** outings.
- **Calendar:** one good thing to do every day.
- **Budget:** if you set one, it suggests where your monthly giving could go, and nothing counts until you say yes.

Made by Amanda Filomena at [Build With Limits](https://buildwithlimits.com/guides/service-engine).

## Demo

![The Service Engine dashboard, cycling through the overview, ways to help, budget and daily calendar](docs/demo/demo.gif)

This is a made-up town, so every listing is a placeholder. [Open the interactive example](https://buildwithlimits.com/service-engine/example.html) to click through the tabs, filters and calendar.

Here's roughly how a first run goes:

> **You:** Build me a Service Engine for Springfield.
>
> **Claude:** A few quick questions. How far will you drive? Through what date should I look? How old is the youngest helper? Which causes matter most to you? Do you want a monthly giving budget?
>
> **You:** 15 miles, through March. My youngest is 4. Women and children, and veterans. $30 a month.
>
> **Claude:** *(opens each organizer's page, then builds the dashboard)* I found 9 ways to help that are open now, 6 of them from home. Your causes are at the top. For your $30, I'd suggest: 1. the family shelter wish list ($10), 2. the online food drive ($10), 3. a local family's fundraiser after a house fire ($5). Which do you approve?
>
> **You:** Yes to 1.
>
> **Claude:** Done. $10 approved for the shelter wish list. You give on its own page, and $20 is left to plan.

<details>
<summary>Screens from the example</summary>

| | |
|---|---|
| ![Overview with today's good thing](docs/demo/1-dashboard.png) | ![Ways to help, filtered by kind and cause](docs/demo/2-ways-to-help.png) |
| ![Service budget with suggestions waiting for a yes](docs/demo/3-budget.png) | ![A good thing to do every day](docs/demo/4-calendar.png) |

</details>

## What's inside

| Skill | What it does |
|---|---|
| Setup | Asks your town, how far you'll drive, your time window, the youngest helper, your causes and a monthly budget |
| Scout | Finds local and at-home opportunities, checks each one, and builds the dashboard and calendar |
| Budget | Suggests specific gifts for your causes, waits for your yes, and keeps track of what's left |

## Install

### Claude Code

```
/plugin marketplace add amandafc-BYU/service-engine
/plugin install service-engine@build-with-limits
```

To get updates later, run `/plugin marketplace update build-with-limits`.

### Claude app (on a computer)

Download the plugin from the [Service Engine guide](https://buildwithlimits.com/guides/service-engine#choose-your-app). Turn on code execution ("Create and edit files" under Settings, then Capabilities). Then click **Plugins** in the left sidebar, choose **Add**, then **Upload plugin**, and pick the ZIP. You can also choose **Add marketplace** and enter `amandafc-BYU/service-engine` to get updates. Menu names change, so look for the closest match.

### ChatGPT, Gemini, Grok and other AIs

The [`any-ai`](any-ai) folder has the same three skills as one guide that any chat AI can follow:

- [`instructions.txt`](any-ai/instructions.txt): paste this into the instructions box.
- [`service-engine-guide.md`](any-ai/service-engine-guide.md): Setup, Scout, Budget and where to look, all in one file. Add it as a file.
- [`dashboard-template.html`](any-ai/dashboard-template.html): the dashboard page. Add it as a file too.

| App | Where they go |
|---|---|
| ChatGPT | A new **Project**: paste the instructions into the project's instructions, and add both files. |
| Gemini | A new **Gem**: paste the instructions, and add both files under Knowledge. |
| Grok | A new **Project**: paste the instructions, and add both files. |
| Anything else | Start a chat, attach both files, and paste the instructions as your first message. |

Turn on web search, then start a chat there and say "Build me a Service Engine for" and your town. Coding agents that read Agent Skills (SKILL.md folders) can use the skills in [`plugins/service-engine/skills`](plugins/service-engine/skills) as they are.

The `any-ai` folder is built from the skills by `node scripts/build-any-ai.mjs`, so both versions always follow the same rules.

### Just the prompt

Copy [`service-engine-prompt.txt`](service-engine-prompt.txt), fill in the brackets, and paste it into any AI chat with web search turned on. The setups above do a more careful job.

## Use it

Start a chat and say "Build me a Service Engine for" and your town. At the end, say yes to the weekly check, and your AI rechecks everything each week and shows you only what's new. If your app can't run tasks on a schedule, set a weekly reminder and say "update my Service Engine" in the same chat. For your budget, say "help with my service budget".

## What it never does

It searches the public web and opens organizers' pages. It never signs you up, gives money, pays, or contacts anyone for you, and it asks only for a town or ZIP code. Dates move and fundraisers change, so check each page before you go or give.
