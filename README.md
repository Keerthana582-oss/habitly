# Habitly

A responsive habit tracker built during the CodGen Frontend Internship.

## Week 2 features
- Habits are stored as JavaScript objects in an array and rendered dynamically.
- Add habits using the form, Enter key, and emoji picker.
- Empty and duplicate names show inline validation messages.
- Complete or uncomplete a habit for the current local date.
- Delete habits after a confirmation prompt.
- Today's completion summary and progress percentage update automatically.
- Habits are saved in `localStorage` with guarded reads and writes (`try/catch`).
- A daily quote is fetched from DummyJSON with a local fallback list.
- Responsive layout for mobile, tablet, and desktop.

## Run locally
Open `index.html` in a browser. No build tools or package installation are required. An internet connection is needed for the live quote; a fallback quote appears if the request fails.

## Deploy with GitHub Pages
1. Push `index.html`, `style.css`, `script.js`, and this README to the root of your existing `habitly` repository.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait for deployment and open the published URL in an incognito/private window.
6. Add a habit, refresh the page, and confirm the habit remains.

## Test checklist
- Add a non-empty habit; verify it appears.
- Try an empty name and a duplicate name; verify inline messages appear.
- Choose a different emoji and add another habit.
- Complete a habit and uncomplete it; verify the button and summary change.
- Delete a habit and confirm the browser prompt.
- Delete all habits; verify the empty state.
- Refresh; verify saved habits and completion state remain.
- Check the quote loads or a fallback quote is shown.
- Test mobile, tablet, and desktop widths.
