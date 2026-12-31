# Password-recovery API — what the server must do

The v14.56 front end calls three endpoints (JSON, `POST`, base = `window.VOD_API_BASE`).
If the first call cannot reach the server, the page switches to a labelled Demo Mode (no SMS/email sent, nothing changed).

| Endpoint | Body | Success |
|---|---|---|
| `/auth/forgot-password` | `{email}` or `{phone:"+8801XXXXXXXXX"}` | `200 {ok:true}` (same reply whether or not the account exists) |
| `/auth/verify-otp` | `{email\|phone, otp:"123456"}` | `200 {ok:true, reset_token}` |
| `/auth/reset-password` | `{email\|phone, reset_token, password}` | `200 {ok:true}` |

Errors: non-2xx with `{error: "invalid_otp" \| "expired_otp" \| "too_many_attempts" \| "rate_limited"}`.

## Rules (the front end already mirrors these; the server must enforce them — client checks are only courtesy)
1. **Code:** 6 digits from a cryptographically secure RNG. Store only a hash. Issuing a new code invalidates earlier unused ones.
2. **Expiry:** 5 minutes. **Wrong guesses:** max 5 per code, then require a new code. Verify inside a transaction/row lock so parallel guesses are each counted.
3. **Send limits:** max 3 per phone/email per 10 min, 5 per day; per-IP hourly cap (≈10); a global daily cap so nobody can drain SMS credit. Count from stored sends, not memory/cache.
4. **No account enumeration:** always answer `forgot-password` with the same success reply.
5. **Phone format:** accept `01[3-9]XXXXXXXX`, `+8801…`, `8801…` and Bangla digits; store one canonical form.
6. **SMS text:** some Bangladeshi bulk-SMS gateways delay or block free-form OTP text. Use the gateway's required format, e.g. `Your Effective Education Hub OTP is 123456`.
7. **After a reset:** invalidate other sessions/"remember me" tokens and the reset token; require min 8 characters.
8. **Demo:** only ever return/show a code in a demo environment with no real SMS driver.

## Licence note
These rules were derived from reading the open-source HelloSquare kit (AGPL-3.0 with a mandatory visible-credit term).
No HelloSquare code or assets are included in this site. If you copy any of its code, logos or templates,
AGPL-3.0 and its credit requirement apply to what you publish.

## CORS (required — otherwise the browser blocks every call from your domain)
Your Render backend must allow the site's origin(s) and the headers the front end sends:
```js
// Express example
const cors = require('cors');
app.use(cors({
  origin: ['https://YOUR-DOMAIN.com', 'https://www.YOUR-DOMAIN.com'],   // exact origins, no trailing slash
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
}));
app.options('*', cors());   // answer preflight requests
```
The page also pings `GET /health` once after load to wake a sleeping Render instance (no-cors; the reply is ignored).
Forgot-password waits up to 40 s for a cold-starting server before it falls back to Demo Mode.
