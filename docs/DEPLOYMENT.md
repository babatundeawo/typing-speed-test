# Deployment notes

- Every push to `main` runs **Actions > Deploy to GitHub Pages** and publishes the `site` folder.
- Check a deployment: GitHub repo > **Actions** tab > latest run. Green tick = live. Red cross = click the run and read the red step.
- **Update later:** change files in the cloned folder, open GitHub Desktop, type a summary, click **Commit to main**, then **Push origin**.
- **Roll back:** GitHub repo > **Commits** > click the bad commit > **...** menu > **Revert**, then merge the pull request it creates.
- **Change the look:** colours are the variables at the top of `site/style.css`. Word list is at the top of `site/app.js`.
- **After a big change**, edit `V='typesprint-v1'` in `site/sw.js` to `v2` so phones fetch the new files.
- GitHub Pages is free for **public** repositories only.
