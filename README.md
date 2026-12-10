# Advent of Code 2026 TypeScript

![](https://img.shields.io/badge/2026%20📅-orange) ![](https://img.shields.io/badge/Stars%20⭐-3-yellow) ![](https://img.shields.io/badge/Days%20completed-1-red)

## Badge workflow secrets

The workflow in `.github/workflows/update-badges.yml` updates the badges above on every push to `main`. It needs two repository secrets from your Advent of Code account.

### AOC_SESSION_ID (session cookie)

1. Log in to https://adventofcode.com in your browser.
2. Open the browser developer tools (F12).
3. Chromium-based browsers (Chrome, Edge, Brave): **Application** tab → **Cookies** → `https://adventofcode.com`. Firefox: **Storage** tab → **Cookies** → `https://adventofcode.com`.
4. Copy the value of the `session` cookie (a long hex string). Alternatively, use the **Network** tab and copy the `session=...` part of the `Cookie` header of any adventofcode.com request.

Treat this value like a password: anyone who has it is logged in as you. The cookie expires after about a month; if the badge workflow starts failing, log in again and refresh the secret.

### AOC_USER_ID (user id)

1. While logged in, go to https://adventofcode.com/2026/leaderboard/private.
2. If you have no private leaderboard yet, click **Create It**, then **View**.
3. The number at the end of the URL, `https://adventofcode.com/2026/leaderboard/private/view/<id>`, is your user id. (The same number shows on https://adventofcode.com/settings as "anonymous user #<id>" and as the prefix of your leaderboard join code `<id>-xxxxxx`.)

### Adding the secrets on GitHub

1. Push this repository to GitHub.
2. In the repo on GitHub: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**.
3. Add two secrets:
   - `AOC_USER_ID` — your user id from above
   - `AOC_SESSION_ID` — your session cookie from above
4. The next push to `main` triggers the workflow, which rewrites the badge numbers in this README and commits the change.

If the workflow fails at the commit step with a permission error, enable **Settings** → **Actions** → **General** → **Workflow permissions** → **Read and write permissions**.
