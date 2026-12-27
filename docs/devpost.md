## Inspiration

Scams don't come only by SMS any more. In one week my family got a fake "unpaid toll" text, a "your account has been limited" e-mail that looked exactly like PayPal, a QR code from a "buyer" who wanted to send money, and a missed call at 3 am from a country code nobody recognised. Each needed a different kind of check, and nobody knew which number to call afterwards.

The numbers are huge everywhere: Americans lost $470 million to text scams in 2024 (FTC), one in four people in the EU has been a victim of online fraud (FRA, 2026), Canadians reported $704 million lost in 2025 (CAFC), and India lost over ₹19,800 crore in 2025 (I4C). I wanted one tool that anyone, anywhere, can use in ten seconds, that explains the scam instead of just labelling it, and that knows exactly who to call where you live.

## What it does

Pick what you want to check, paste or scan it, and press the big button. The content is scanned on screen, each red-flag phrase lights up, and a rubber-stamp verdict lands on it: **SCAM**, **CAREFUL** or **LOOKS OK**. A full-screen result opens with Why, What to do and Details, plus Read aloud, Share picture, Warn family and Report pack.

- **Messages** (SMS, WhatsApp, DMs or a screenshot): 29 explainable red-flag rules, with the risky words highlighted and a one-line reason for each. Covers codes and PINs, "safe account" transfers, gift cards and crypto ATMs, unpaid tolls, tax refunds, "Hi Mum, this is my new number", fake police and "digital arrest", delivery fees, task jobs, remote-access apps and more. English, Hindi and Hinglish in full, and the strongest signals in Spanish, French, German, Portuguese and Arabic.
- **E-mails:** catches a display name that doesn't match the real address, look-alike sender domains, company mail from Gmail or Outlook, a Reply-To that sends your answer elsewhere, **SPF, DKIM and DMARC failures**, links whose text shows one site but open another, risky attachments (HTML, SVG, ISO, scripts, locked archives) and QR-code phishing.
- **Links:** look-alikes (`paypa1.com`), decoys (`usps.com-trackwrd.top`), fake government sites, short links, bare IPs, punycode, risky endings and app downloads. Then a **live lookup**: how old the website is, where the link really ends up after redirects, and whether the final page is a **sign-in page pretending to be a brand**. Only the link is sent, never the message.
- **QR codes** (photo, screenshot or camera, decoded on the device): says what scanning really does. A UPI, PayNow or bank QR "sends money; it can never receive it". It also spots crypto wallets, Wi-Fi joins and premium texts, and where you found the QR (a parking-meter sticker, or sent by a "buyer") changes the risk.
- **Phone numbers:** country, kind of number (mobile, internet/VoIP, premium-rate, forwarding), validity, "one-ring" callback countries, and what the caller claimed to be.
- **Live calls (call coach):** put a call on speaker and press Listen. Unbait follows what the caller says and turns red with one line to act on, such as "Police never arrest people on a phone call. Hang up", when it hears a request for a code, "don't hang up", "digital arrest", a remote-access app, a "safe account", gift cards or a relative in trouble. If the browser can't listen, you tick what you hear.
- **Passwords:** strength estimated the way attackers guess, plus a breach check against Have I Been Pwned that sends only 5 characters of a hash. One tap makes a random five-word passphrase. Passwords are never stored.
- **Eight regions** (India, US, UK, EU, Canada, Australia, Singapore, UAE): real government domains, how genuine senders text you (India's -S/-T headers, Singapore's "Likely-SCAM", Australia's new "Unverified" label), and the exact steps and helplines: 1930 and Chakshu, ReportFraud.ftc.gov and 7726, Report Fraud and 159, 17Cyber and 33700, the Canadian Anti-Fraud Centre, Scamwatch and IDCARE, ScamShield 1799, Dubai eCrime and Aman.
- **Evidence report:** if money is gone, one tap makes a **PDF** for the police or bank: what happened, the message with a SHA-256 fingerprint, e-mail headers, every red flag, the live lookup, your screenshot and where to report. It can also be copied as text for online police forms.
- **Community scam feed:** from any scam result, add it to a shared feed so others recognise it. You see exactly what will be shared first; names, numbers, codes, e-mails and link paths are removed on your device and again on the server, which only keeps it if its own check sees real scam signs. The same scam reported twice is counted, not duplicated.
- **Browser extension** (Chrome, Edge, Brave, Opera): warns you before you open a link that pretends to be a bank or brand, adds right-click "Check with Unbait", and has a toolbar checker. It runs the same engine inside the browser and sends nothing.
- **For everyone:** five interface languages (English, Hindi, Spanish, French and right-to-left Arabic), read aloud with adjustable speed, three text sizes, seven looks, motion settings, a "Protect a parent" link, a share-as-picture alert card, a 19-scam library and a "Spot the scam" quiz. Installable, works offline.

## Why Unbait and not other scam checkers?

Good checkers exist, such as caller-ID apps and cloud AI chatbots. Unbait is different in five ways:

1. **Private by design.** Messages are checked in the browser and never uploaded. The only network calls are the optional link lookup (just the link), the password check (5 characters of a hash) and the community feed, which gets a scam only when you press Share.
2. **It teaches, not just labels.** The fake words are highlighted and explained, so you spot the next one yourself.
3. **Seven checks in one, wherever the scam reaches you.** Messages, e-mails with header analysis, links with a live lookup, QR codes, phone numbers, leaked passwords and live calls, in the app and in the browser through the extension.
4. **It knows where you are.** Region-aware sender rules, official sites and helplines for 8 regions.
5. **It helps after the scam too.** An evidence report ready for the police or the bank, and a community feed so the next person is warned.

## Design

The default look is **Aurora**: soft lavender light and frosted-glass panels over a slowly drifting aurora, with one violet-to-cyan "signal" gradient for the important buttons and monospace for every number. Primary buttons lean slightly towards your pointer and ripple when pressed, panels glow where the pointer is, and cards rise into view as you scroll. A frosted side rail turns into a bottom tab bar on phones. The name and logo come from fishing: a bare hook whose line has been cut. The home screen has a **3D scene** made with three.js: a chrome hook baited with a scam text, surrounded by floating bait (a spoofed e-mail, a fake link, a QR code, a missed call, a genuine OTP), each stamped with its verdict. The app opens with a short cinematic: a hook drops with a fake parcel text, a SCAM stamp hits it and the line snaps, then the noise gathers into one clean signal line, the logo lights up, the name rises letter by letter and the screen opens like curtains. There are seven looks (Aurora, Aurora Night, Ink, Night, Print with the highest contrast, Festival and Neon), and motion can be set to full, calm or off; everything moving stops when reduced motion is on.

## How I built it

- **Engine** (TypeScript, runs in the browser): regex red-flag rules, each with a weight and a plain-language reason, combined with a noisy-OR so several weak signs add up. Signs of genuine messages lower the risk. Separate modules check links (tldts for real domain parsing, a look-alike and decoy detector), senders, e-mails (a MIME parser that handles multipart, base64, quoted-printable and encoded headers), QR payloads (UPI and EMVCo tag-length-value parsing), phone numbers (libphonenumber-js) and passwords.
- **On-device AI:** all-MiniLM-L6-v2 via Transformers.js in a Web Worker compares the meaning of a message with a library of known scams and genuine messages using a k-nearest-neighbour vote. It can raise the risk of new wording and lower it for ordinary messages, but it never erases a strong red flag.
- **Live lookup:** a Vercel Function resolves the host with DNS-over-HTTPS and refuses private addresses, follows redirects by hand, reads only the start of the final page for its title and a password box, and asks RDAP when the domain was registered. Nothing is stored.
- **QR and OCR:** the browser's BarcodeDetector where it exists, jsQR otherwise; Tesseract.js for screenshots. All on the device.
- **Evidence PDF:** jsPDF, generated on the device.
- **Call coach:** the Web Speech API turns the caller's words into text, restarting itself after pauses; a separate set of spoken-scam cues plus the message rules score the rolling transcript, and the phone vibrates when the verdict turns to "Hang up now".
- **Community feed:** a Vercel Function with a private Vercel Blob store. It strips personal details again, runs the same engine (bundled with esbuild) and keeps one record per scam with a count.
- **Extension:** Manifest V3, the same engine bundled with esbuild into a popup, a right-click menu and a link guard that shows its warning in a closed shadow root so websites can't restyle or hide it.
- **Languages:** Spanish, French and Arabic dictionaries keyed by the English text, with right-to-left layout for Arabic.
- **UI:** React 19, Vite 8, React Three Fiber for the 3D scene (lazy-loaded and skipped without WebGL), a PWA with a share target.
- **Quality:** 47 unit tests, 33 browser tests (including axe accessibility checks on 14 screens in all 7 looks) and a test that loads the extension in Chromium. oxlint, TypeScript and CI on GitHub Actions.

## Accuracy: measured, not claimed

I wrote a held-out set of 77 labelled messages (45 scams, 32 genuine) from all 8 regions and 4 languages, kept apart from the examples the AI learns from. With rules alone Unbait catches **44 of 45 scams with zero false alarms** (76 of 77 correct overall). The one miss is a Hinglish OTP request with no keyword, which the AI catches. The Accuracy page re-runs the test live in the browser. These are my own test messages, so real-world accuracy will be lower.

## Challenges I ran into

- **Look-alikes without false alarms.** Matching brand names inside domains flagged innocent words ("tracking" contains "ING", "startups" contains "UPS"). I rebuilt the matcher around real domain parsing, word tokens and look-alike letter swaps (`paypa1`, `rnicrosoft`), and added tests for words that must not trigger.
- **Facts that change.** Reporting services move: the UK replaced Action Fraud with Report Fraud in December 2025, Canada launched a new reporting site in November 2025, and Australia started labelling unregistered senders "Unverified" on 1 July 2026. Every helpline in the app was checked against the authority's own site.
- **A safe live lookup.** Fetching scam pages on a server is risky, so the function refuses private addresses at every redirect, never runs page scripts and reads only the first part of the page.
- **E-mails in the wild.** Real messages arrive as raw MIME, as copied text, or as HTML with hidden links. The parser handles all three.

## Accomplishments that I'm proud of

- One app that checks seven different kinds of bait, and stays private.
- Real region-aware help for 8 regions, with sources.
- An evidence report that turns a panicked moment into a clear next step.
- Accessible in all seven looks and five languages, with read-aloud.

## What I learned

The hardest part of fighting scams isn't detection, it's what comes next: people need to know why something is fake and exactly who to call. And every country does sender labels and reporting differently.

## What's next for Unbait

Publish the extension in the Chrome Web Store, translate the deeper help pages, a multilingual on-device model, and use the community feed to find new scam patterns faster.