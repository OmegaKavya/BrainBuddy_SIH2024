# BrainBuddy - Study Companion Prototype
*A project by my team Ignited Minds for Smart India Hackathon 2024*

## Overview
BrainBuddy is a front-end prototype of a study companion that mixes short lessons with small games. It is a set of static pages: there is no server, no AI model and no saved progress.

## Live Demo
[https://omegakavya.github.io/BrainBuddy_SIH2024/](https://omegakavya.github.io/BrainBuddy_SIH2024/)

The custom domain this previously used, brainbuddy.aggarwalkavya.me, has
expired. While its CNAME was in place the default GitHub Pages URL redirected
to the dead host as well, so the site was unreachable by any address.

## What works
- Three games: Tower of Hanoi, selection sort and an SQL snake.
- Timed five-question quizzes for Python, SQL and stacks.
- Cheat sheets for Python, SQL and stacks.
- A fixed, ready-made study plan for C programming.
- Speech to text through the browser's speech recognition, where the browser supports it.

## What is a mock-up or not built
- The login and sign-up store a name and password in the browser's local storage. It is not real authentication, so do not use a real password.
- Profile, progress, settings and the adaptive dashboard show sample data.
- Peer chat and a study chatbot were planned and never built.
- Java, JavaScript, PostgreSQL, MongoDB, arrays and queues have no study pages yet.

## Tech Stack
- Plain HTML, CSS and JavaScript with no build step.
- Tailwind CSS, Font Awesome, CodeMirror and Chart.js loaded from CDNs, plus a few hotlinked background images, so the pages need an internet connection.
- Hosted on GitHub Pages from the root of the `main` branch.

## Running Locally
```bash
git clone https://github.com/OmegaKavya/BrainBuddy_SIH2024.git
cd BrainBuddy_SIH2024
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Possible Next Steps
- A backend for accounts and saved progress.
- Points, streaks and a leaderboard.
- Study pages for the remaining subjects.

---
<p align="center">
  <b>Developed by Team Ignited Minds</b><br>
  Team Member: <a href="https://github.com/OmegaKavya">Kavya Aggarwal</a><br>
  B.Tech CSE, Gitam University<br>
  Smart India Hackathon 2024 Project
</p>
