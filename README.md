<p align="center"><img src="assets/logo.png" width="140" alt="AI Short Answer"></p>

<h1 align="center">AI Short Answer for DeepSeek Harness</h1>

<p align="center">
  <b>Short by default. Detailed on request.</b><br>
  A DeepSeek Harness plugin that makes cloud LLMs answer briefly by default and expand only when you ask for detail.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e?style=flat-square" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/DeepSeek%20Harness-0.2.x-4D6BFE?style=flat-square" alt="DeepSeek Harness 0.2.x">
  <img src="https://img.shields.io/badge/answers-1--3%20sentences-3b82f6?style=flat-square" alt="Answers in 1 to 3 sentences">
  <img src="https://img.shields.io/badge/network-none-ef4444?style=flat-square" alt="No network">
</p>

<p align="center">
  <b>English</b> | <a href="README.ru.md">Русский</a>
</p>

This is a DeepSeek Harness plugin, not a skill. It adds one prompt section to every session and needs no manual command.

The goal is simple: after a finished task you read one short result, not a report.

Author: Alexander Grigoriev (Closegamer)

## What it does

1. Defaults to the shortest complete answer: 1 to 3 sentences, or a short numbered list.
2. Puts the result first. No preamble, no restating the question, no recap of steps already shown.
3. After a finished task, reports only what changed and what is next.
4. Keeps code, commands, error text, file paths, and safety warnings complete. They are never shortened.
5. Answers in full detail when you ask for detail: "explain", "why", "how", "in detail", "more", "expand", "step by step". The next reply returns to short.

## Requirements

- DeepSeek Harness with the standard desktop or web profile. The plugin uses `ctx.systemPrompt`, which is part of the base profile.
- Network access only for the first installation from GitHub.

## Installation

### From the Plugins page (recommended)

1. Open DeepSeek Harness.
2. Open **Plugins** in the sidebar.
3. Click **Add plugin** or **Install**.
4. Paste the repository URL:

```text
https://github.com/Closegamer/ai-short-answer-dsh
```

5. Click **Install**. The plugin manager adds the package to the profile and enables the bundle.
6. Start a new chat. The plugin is active immediately when hot reload is on. Otherwise restart DeepSeek Harness.

### Manual profile install (advanced)

1. Add the package to the profile:

```powershell
dsh plugin --profile desktop add github:Closegamer/ai-short-answer-dsh
```

2. Add `ai-short-answer-dsh` to `dsh.profile.bundles` in `%USERPROFILE%\.dsh\profiles\desktop\package.json`:

```json
{
  "dsh": {
    "profile": {
      "bundles": [
        "@deepseek-ai/dsh-base",
        "@deepseek-ai/dsh-web-app",
        "ai-short-answer-dsh"
      ]
    }
  }
}
```

3. Restart DeepSeek Harness.

## Verify

Start a session and ask the agent to do a small task:

```text
Fix the failing test and tell me what changed.
```

The answer should be 1 to 3 sentences. Then ask:

```text
Explain the fix in detail.
```

That reply should be detailed. The next reply returns to short.

## How it works

The plugin registers one section on `ctx.systemPrompt`. Before each model request, the section adds the answer rules to the system prompt. It adds no tools, makes no network calls, reads no files, and does not change the session history.

## Limits

1. This is an instruction, not a runtime switch. A weak or small model can still ignore it.
2. Code, commands, errors, file paths, and safety warnings are always kept complete.
3. A detail request covers that reply only. The next reply returns to short by default.
4. It does not change provider settings, token limits, or the selected model.
5. Title generation and other auxiliary requests are not affected. Only the main agent loop receives the rule.

## Uninstall

Open **Plugins**, open the plugin, and click **Remove**. For a manual install, remove the package name from `dsh.profile.bundles` and run:

```powershell
dsh plugin --profile desktop remove ai-short-answer-dsh
```

## License

MIT. See [LICENSE](LICENSE).

---

writtenBy('Closegamer', 2026)
