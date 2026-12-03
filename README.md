# Agorana HR: website

Agorana HR helps a small company manage leave, staff and company rules. It works in English and French.

**The company, Astrale Soft, is fictional.** All data is made up, and it is deleted every night.

**[Open the app](https://agorana-front.vercel.app)** · [Server code](https://github.com/bluVshal/agorana_back)

![The assistant quotes a company rule and prepares a leave request](docs/assistant.png)

## Try it in one minute

1. Open the app and choose **Employee**.
2. Open **My leave** and send a request.
3. At the top, change **View as** to **Manager**.
4. Open **Approvals** and approve the request.
5. Change back to **Employee**. The request is now approved.

You get your own copy of the company, so you can change anything.

## Pages

| Page | Who can open it |
|---|---|
| Home, My leave, Team, Company rules, Assistant | Everyone |
| Approvals | Managers and HR |
| Staff, Activity | HR |

The server checks these limits too.

## The AI assistant

You can ask about company rules and your own leave. It can prepare a leave request, but only you can send it.

Online, the Assistant page shows a video because the AI runs on a laptop. [Watch the video](https://agorana-front.vercel.app/assistant-demo.webm) (1 minute 35, no sound).

Read [how the assistant works and how often it is right](https://github.com/bluVshal/agorana_back#the-ai-assistant).

## Made to be easy to use

- The server counts working days as you choose dates.
- Errors say what to do next.
- Every page fits on a phone.
- The main actions have clear labels for screen readers.

It was tested in Microsoft Edge. It has not been tested with a screen reader.

## Built with

React, Vite, React Router and i18next.

## Run it on your computer

Start the [server](https://github.com/bluVshal/agorana_back#run-it-on-your-computer) first. Then run:

```sh
npm install
npm run dev
```

Open http://localhost:5182.

| Setting | What it is for |
|---|---|
| `VITE_API_URL` | The server's web address. Needed only online. |
