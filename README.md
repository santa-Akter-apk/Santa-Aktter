# Santa Akter — WhatsApp Linking Guide

বাংলা নির্দেশিকা ও ২৪ ঘণ্টার Santa Akter guide-session dashboard.

## Features
- Bengali WhatsApp Linked Devices instructions.
- Safety guidance for unexpected linking notifications.
- 24-hour guide session with server-side expiry.
- Manual "I have read the guide" acknowledgement.
- Mobile-friendly layout.

## Important limitation
This app does **not** connect to WhatsApp, send WhatsApp linking notifications, generate or validate WhatsApp linking codes, generate WhatsApp QR codes, or verify a linked device. The dashboard tracks only a Santa Akter guidance session. The session store is in-memory and is cleared when the server restarts or redeploys.

## Run locally
```bash
npm install
npm start
```
Open http://localhost:3000

## Deploy to Render
1. Push these files to a GitHub repository.
2. In Render, choose New → Web Service and connect the repository.
3. Build command: `npm install`
4. Start command: `npm start`
5. Deploy. Health check: `/api/health`

No WhatsApp credentials, API keys, OTPs, or linking codes are required.
