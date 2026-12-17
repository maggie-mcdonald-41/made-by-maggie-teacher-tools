MADE BY MAGGIE — NARRATIVE WRITING ORGANIZER (v1 test build)

INSTALL
1. Extract the ZIP in your site repository root so narrative-tool/ is a sibling of races-tool/ and netlify/.
2. Leave races-tool and netlify unchanged. The dyslexia toggle references ../races-tool/OpenDyslexic-Regular.woff2, already in your RACES folder. No font file is included.
3. Preview at /narrative-tool/narrative-builder.html. The HTML references local CSS and JavaScript and external Google Identity Services and optional confetti scripts. Browser speech synthesis and spellcheck depend on browser/device support.
4. Use a test account on the actual authorized HTTPS origin before sharing with students. Google OAuth client ID and scopes are inherited from RACES; verify allowed JavaScript origins and permissions in your existing Google Cloud project. No API secret or Netlify change required.

TEST
- Write several plot sections. Check paragraph breaks in the final draft and that planning/theme notes are excluded.
- Edit the final draft, then change a plot section. The final draft should remain unchanged. Rebuild only after confirmation; copy/export should use the actual revised draft.
- Insert a starter, paste a sentence, use the coach, revise and rerun the coach. Download the report. Verify counts, section labels, approximate time, and first/latest snapshots.
- Refresh and check local restore. Create a teacher link, open in a new tab, verify prompt and selected scaffolds. Links have separate assignment keys, not access control.
- Sign in with test Google account A, write, wait for Drive saved status, export and inspect the final narrative and report. Sign out, sign into B and verify A's work is not shown. Return to A and confirm restore. Reload and sign in again to restore A. Test on a second browser and avoid simultaneous editing; newer timestamp wins on restore, not real-time merge.
- Test expired/denied Google credentials, dark mode, font, read aloud, mobile and school-managed devices.

DESIGN LIMITS
- One draft per account/assignment or guest browser/assignment. Start new story replaces that draft after confirmation. Guest draft stays separate on the device; sign in before writing on shared devices. Local storage is not encrypted or a security boundary.
- Google token stays in memory, so reconnect after refreshing. Drive saving approximately every 15 seconds while authorized. Local saving runs on edit; browser storage may be unavailable or full.
- Editing log groups changes after 1.8 seconds idle or on blur/sync, keeps 500 most recent events and section totals, plus first recorded/latest snapshot. Word changes are approximate. Active time is estimated from intervals between edits up to 15 seconds. Not an AI detector or tamper-proof record. Coach checks are simple heuristics, not semantic grading. No generative AI.
- Report appended to exported Doc and available as text download. Anyone with document access may see it. No separate authenticated teacher dashboard or automatic sharing. A report in the exported document records the export request; success is recorded in the local log after creation.
- Live Google sign-in, export, and real storage on deployed origin not verified in sandbox. JS syntax and inline Chromium interaction tests with simulated storage passed. No public sales gate or Payhip listing configured.
