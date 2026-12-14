# Service Engine

Free Claude skills that find real ways to help people near you, starting with the causes you care about most.

Your Claude searches for drives, wish lists, local fundraisers and volunteer shifts in your town and checks each one on its own page. Then it builds you a dashboard:

- **Virtual tab:** ways to help from home.
- **Local tab:** outings.
- **Calendar:** one good thing to do every day.
- **Budget:** if you set one, it suggests where your monthly giving could go, and nothing counts until you say yes.

Made by Amanda Filomena at [Build With Limits](https://buildwithlimits.com/guides/service-engine).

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

### Claude app (web, desktop or mobile)

Download the plugin from the [Service Engine guide](https://buildwithlimits.com/guides/service-engine). Then upload it under Customize, then Plugins. Menu names change, so look for the closest match in your app.

### Any other AI

Copy [`service-engine-prompt.txt`](service-engine-prompt.txt), fill in the brackets, and paste it into a chat with web search turned on.

## Use it

Start a chat and say "Build me a Service Engine for" and your town. Later, say "update my Service Engine" or "help with my service budget".

## What it never does

It searches the public web and opens organizers' pages. It never signs you up, gives money, pays, or contacts anyone for you, and it asks only for a town or ZIP code. Dates move and fundraisers change, so check each page before you go or give.
