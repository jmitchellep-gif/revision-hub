# Using ChatGPT for images and reviews

Set up on 22 Dec 2026. ChatGPT runs on a Mac through the Codex tool that comes inside the ChatGPT app.

## Who does what (John, 22 Dec)

- **ChatGPT leads on images.** Give it context, not a finished prompt: what the page is for, who sees it, the facts that must be right, John's rules and the space it has to fill. It suggests improvements, then chooses the composition, style and prompt.
- **Claude checks** the physics, size, format and John's rules. If ChatGPT wants to break one of those rules, put its case to John.
- **John approves** every image before it goes on the site.
- **ChatGPT also reviews.** It reports faults; Claude's strands make the fixes. It never edits the repo.

This replaces "Gemini creates, ChatGPT upscales" in `prompts.md`.

## How another thread uses it

Only the thread running on that Mac can reach it. Send that thread the brief, the paths of the files in this repo, and what you want back. The Mac must be awake and online.

## How it runs

```bash
/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex exec \
  --ignore-user-config --skip-git-repo-check \
  -c 'sandbox_mode="read-only"' -c 'approval_policy="never"' -c 'web_search="disabled"' \
  -o answer.md -i picture.jpg -- - < brief.txt
```

- To carry on the same conversation, use `codex exec resume` with the same options and put the conversation's id before the last `-`.
- For a repo review, run it from inside a clean copy of the repo.
- Images are saved in `~/.codex/generated_images/<conversation id>/`.

## What to expect

- **Image size:** the two made so far came out at about 1182 × 1331 px. Check the real size every time.
- **Time:** one image took about a minute. The long reviews took several minutes each.

## Getting a fair review

1. Use a new conversation, so it hasn't seen earlier opinions.
2. Give it the work and the standards, never the builder's notes or what you think is wrong.
3. Ask for a numbered fault list, worst first, with the evidence for each.
4. Check the serious faults in the code or on the page before telling John.
5. For questions, have it answer before it sees our answer.

## Rules

- No student data and no embargoed papers.
- No API key, because that is billed separately. John signs in to ChatGPT; Claude never handles the password.
- Don't change anything inside an app's folder, and don't run Google Chrome in the background on this Mac. It set off a macOS warning.
- **Screenshots can lie.** When the Claude app's browser pane is hidden, pages stop drawing, so controls can look out of place. Send the page a resize event first, and recheck any overlap before reporting it.
