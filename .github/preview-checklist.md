# Preview review checklist

Use a pull request targeting main to review changes before release.

## First preview verification

- Confirm the Netlify Deploy Preview check completes successfully.
- Open the preview URL supplied by Netlify on the pull request.
- Open that same URL on a phone using Wi-Fi or cellular data.
- Check the homepage, navigation, menu, live music, and marine forecast pages.
- Check images, scrolling, and the mobile navigation menu.
- Record any external integration failures separately from deployment failures.
- Confirm the preview corresponds to the pull request's latest commit.

## Approval workflow

1. Approve visual design and behavior before implementing website changes.
2. Implement approved changes on a separate branch.
3. Check the resulting Deploy Preview on desktop and a real phone.
4. Resolve review findings and obtain explicit release approval.
5. Merge into main only after approval; the existing GitHub Pages workflow publishes main.

This checklist does not itself enforce branch protection or deployment approvals.
The initial documentation-only pull request verifies preview delivery without changing website appearance.
