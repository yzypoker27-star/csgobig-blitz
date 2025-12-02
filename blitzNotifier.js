{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fmodern\fcharset0 Courier-Bold;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue0;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c0;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\b\fs26 \cf0 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 const puppeteer = require('puppeteer');\
const axios = require('axios');\
\
// ---------- CONFIG ----------\
const TELEGRAM_TOKEN = 'YOUR_TELEGRAM_BOT_TOKEN'; // replace with your bot token\
const TELEGRAM_CHAT_ID = \outl0\strokewidth0 \'918389878459:AAG9Ccqr-7sC0taC8Fj4L8tmgy1loZ8kVtQ\outl0\strokewidth0 \strokec2 ;          // replace with your chat ID\
const CSGOBIG_URL = 'https://csgobig.com/';\
const CHECK_INTERVAL_MS = 5000; // check every 5 seconds\
// ----------------------------\
\
async function sendTelegram(message) \{\
    try \{\
        const url = `https://api.telegram.org/bot$\{TELEGRAM_TOKEN\}/sendMessage`;\
        await axios.post(url, \{\
            chat_id: TELEGRAM_CHAT_ID,\
            text: message,\
            disable_web_page_preview: true\
        \});\
        console.log('Telegram message sent:', message);\
    \} catch (err) \{\
        console.error('Telegram error:', err.message);\
    \}\
\}\
\
(async () => \{\
    const browser = await puppeteer.launch(\{ headless: true \});\
    const page = await browser.newPage();\
    let prevState = 'inactive';\
\
    console.log('Starting Blitz monitoring...');\
    while (true) \{\
        try \{\
            await page.goto(CSGOBIG_URL, \{ waitUntil: 'networkidle2' \});\
            const isActive = await page.evaluate(() => \{\
                const el = document.querySelector('.blitz-modal__action-info-element-block');\
                return el && el.textContent.includes('Active');\
            \});\
\
            if (isActive && prevState !== 'active') \{\
                await sendTelegram('\uc0\u55357 \u56613  CSGOBig Blitz is NOW ACTIVE! Join fast.');\
                prevState = 'active';\
            \} else if (!isActive && prevState !== 'inactive') \{\
                prevState = 'inactive';\
            \}\
\
        \} catch (err) \{\
            console.error('Error checking Blitz:', err.message);\
        \}\
\
        await new Promise(r => setTimeout(r, CHECK_INTERVAL_MS));\
    \}\
\
\})();\
}