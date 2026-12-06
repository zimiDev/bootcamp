# Python Bootcamp

A 14-day Python learning roadmap and a timed 20-question practice quiz. The quiz runs in the browser without an account. It does not ask for names or phone numbers, and answers and scores are not sent to Telegram.

## Run locally

```sh
git clone https://github.com/zimiDev/bootcamp.git
cd bootcamp
python -m http.server 8000
```

Open http://127.0.0.1:8000/ and choose **Python testini boshlash**. The score and suggested starting topic are shown locally.

## Files

- `index.html`, `style.css`: course page and quiz interface
- `script.js`: timer, scoring, and result display
- `questions.js`: quiz question bank

The static demo has no messaging backend. Never put a Telegram bot token in a browser script, even if it is Base64-encoded.
