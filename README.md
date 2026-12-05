# ANUJ AI — Personal Digital Twin (starter)

A private-first, Hinglish-friendly chat UI with a separate Node backend.

## Important architecture
- `public/` is the static website. It can be hosted on GitHub Pages.
- `server/` is the private API backend. It must be deployed separately (Render, Railway, Fly.io, or your own server).
- Never put `OPENAI_API_KEY` in `public/`, browser JavaScript, or GitHub.
- This starter uses a simple shared password token. For real personal use, deploy behind HTTPS and replace it with proper user authentication before sharing publicly.

## 1. Run the backend locally
1. Install Node.js 20+.
2. In `server/`, run `npm install`.
3. Copy `.env.example` to `.env` and fill in your API key, a long password, and allowed origin.
4. Run `npm start`.

## 2. Connect the frontend
Edit `public/app.js` and set `API_BASE` to your backend URL. For local testing use `http://localhost:3000`.
The current starter stores the password token in sessionStorage under `anuj_session`; add a small login screen before using the authenticated endpoint. This starter deliberately does not collect or embed your API key in the browser.

## 3. Publish the frontend
Upload the contents of `public/` to the root of a GitHub repository and enable Settings → Pages → Deploy from branch → main → /(root).

## 4. Personalize
Open **My style profile** and add your own messages. Start with varied examples: casual chats, jokes, serious replies, explanations, and short reactions. Only use messages you have permission to share. Avoid uploading other people's private details.

## Current limitations
- UI works as a local demo before backend connection.
- Authentication is a minimal starter, not production-grade identity management.
- Chat history is currently held in page memory and is not persisted.
- API use may incur separate usage charges. Set project usage limits and monitor usage.
\n\n## Style profile\nA starter style profile based on the user's own outgoing message bubbles is included in `STYLE-PROFILE.txt` and prefilled in the style editor on first load. Review/edit it before use. Screenshots can contain other people's private messages; only the user's outgoing style examples were used.\n
Emotional response preference: honest and emotional, matching the user's direct and sincere style rather than switching to a formal or detached tone.
