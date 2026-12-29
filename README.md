# LEVEL UP

Offline Android app: Body, Mind, Finance, Communication and Career, with a coach, workout and speaking timers, an Earn tracker, daily missions, XP, streaks, badges and a 12-month roadmap.

## Build the APK with GitHub Actions
1. Create a **private** GitHub repository.
2. Extract the zip and upload everything inside `levelup/` to the root of the repo, including the hidden `.github` folder. Using GitHub Desktop or `git push` on a computer is the safest way.
3. Open **Actions**, choose **Build LEVEL UP APK**, then **Run workflow** (a push to `main` also starts it).
4. When it turns green, open the run and download **LEVEL-UP-debug-apk**.
5. Extract it, move `app-debug.apk` to your phone, open it and allow installing from that source.

## Good to know
- Data is saved only on your phone. Uninstalling or clearing app data erases it, so use Customize > Backup.
- The PIN is a simple screen lock, not encryption.
- Speaking feedback uses offline rules. It checks structure and common mistakes, not meaning.
- To change content (missions, exercises, questions), edit `app/src/main/assets/data.js`.
