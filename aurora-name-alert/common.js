// Aurora Name Alert — email verify/recovery pages (GitHub Pages).
// Hybrid architecture (2026-12-22): workers.dev is TLS-blocked from Iran,
// Appwrite is reachable, so these static pages call the Appwrite
// executions API directly from the browser. No secrets here: project and
// function ids are public; userId/secret come from the email link query.
const ANA = {
  endpoint: "https://nyc.cloud.appwrite.io/v1",
  projectId: "6b2a72fa0018e1bfdaba",
  functionId: "aurora-name-alert",
};

const STRINGS = {
  fa: {
    dir: "rtl", lang: "fa",
    verifyTitle: "تأیید ایمیل", verifyWorking: "در حال تأیید ایمیلت…",
    verifyOk: "✅ ایمیلت تأیید شد. برگرد به اکستنشن و وارد شو.",
    verifyFail: "❌ لینک تأیید معتبر نیست یا منقضی شده. از داخل اکستنشن دوباره درخواست تأیید بده.",
    recoveryTitle: "رمز جدید", newPassword: "رمز جدید (حداقل 8 کاراکتر)",
    resetBtn: "ثبت رمز جدید", resetWorking: "در حال ثبت…",
    resetOk: "✅ رمزت عوض شد. برگرد به اکستنشن و وارد شو.",
    resetFail: "❌ لینک بازیابی معتبر نیست یا منقضی شده. از داخل اکستنشن دوباره «فراموشی رمز» رو بزن.",
    weakPassword: "رمز باید حداقل 8 کاراکتر باشه.",
    missingParams: "❌ لینک ناقصه؛ لینک کامل داخل ایمیل رو باز کن.",
    network: "❌ اتصال برقرار نشد؛ اینترنتت رو چک کن و دوباره تلاش کن.",
    switchTo: "English",
  },
  en: {
    dir: "ltr", lang: "en",
    verifyTitle: "Email verification", verifyWorking: "Verifying your email…",
    verifyOk: "✅ Email verified. Go back to the extension and sign in.",
    verifyFail: "❌ This verification link is invalid or expired. Request a new one from the extension.",
    recoveryTitle: "New password", newPassword: "New password (at least 8 characters)",
    resetBtn: "Set new password", resetWorking: "Saving…",
    resetOk: "✅ Password reset. Sign in from the extension.",
    resetFail: "❌ This recovery link is invalid or expired. Use “Forgot password” in the extension again.",
    weakPassword: "Password must be at least 8 characters.",
    missingParams: "❌ Incomplete link; open the full link from your email.",
    network: "❌ Connection failed; check your internet and try again.",
    switchTo: "فارسی",
  },
};

function pickLang(search, navLang) {
  const q = new URLSearchParams(search || "").get("lang");
  if (q === "fa" || q === "en") return q;
  return String(navLang || "").toLowerCase().startsWith("fa") ? "fa" : "en";
}

// One executions-API call shaped like the backend HTTP routes.
async function callBackend(fetchImpl, { path, method = "POST", body = null }) {
  const res = await fetchImpl(
    `${ANA.endpoint}/functions/${ANA.functionId}/executions`,
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-appwrite-project": ANA.projectId,
      },
      body: JSON.stringify({
        body: body == null ? "" : JSON.stringify(body),
        async: false,
        path,
        method,
        headers: { "content-type": "application/json" },
      }),
    },
  );
  const execution = await res.json().catch(() => ({}));
  if (!res.ok || !execution || execution.status === "failed") {
    throw new Error("network");
  }
  let data = {};
  try { data = JSON.parse(execution.responseBody || "{}"); } catch { /* html ok */ }
  return { status: execution.responseStatusCode || 200, data };
}

async function verifyEmail(fetchImpl, userId, secret) {
  const qs = new URLSearchParams({ userId, secret }).toString();
  const { status } = await callBackend(fetchImpl,
    { path: `/auth/verify?${qs}`, method: "GET" });
  return status >= 200 && status < 300;
}

async function resetPassword(fetchImpl, userId, secret, password) {
  const { status } = await callBackend(fetchImpl,
    { path: "/auth/reset", method: "POST", body: { userId, secret, password } });
  return status >= 200 && status < 300;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { ANA, STRINGS, pickLang, callBackend, verifyEmail, resetPassword };
}
