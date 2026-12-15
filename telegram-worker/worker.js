// ============================================================
// مكتبة التميز — وسيط تنبيهات تيليجرام (Cloudflare Worker مجاني)
// بيستقبل التسجيل من الموقع ويبعته لزياد على تيليجرام مع سكرين التحويل.
//
// الأسرار المطلوبة في إعدادات الـ Worker (Settings > Variables and Secrets):
//   BOT_TOKEN : توكن البوت من BotFather  (سرّي — ما يتحطش في الموقع أبدًا)
//   CHAT_ID   : رقم محادثة زياد مع البوت
// ============================================================

const CORS = {
  "Access-Control-Allow-Origin": "https://ziadlila.github.io",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json", ...CORS },
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
    if (request.method !== "POST") return json({ ok: false, error: "POST only" }, 405);
    if (!env.BOT_TOKEN || !env.CHAT_ID)
      return json({ ok: false, error: "Worker secrets missing" }, 500);

    let o;
    try { o = await request.json(); }
    catch { return json({ ok: false, error: "Invalid JSON" }, 400); }

    // تحقق أساسي من شكل التسجيل
    const required = ["fullName", "phone", "productLabel", "transferTo"];
    if (required.some(k => !o[k] || String(o[k]).length > 200))
      return json({ ok: false, error: "Invalid order" }, 400);
    if (!/^01[0-9]{9}$/.test(String(o.phone).replace(/[\s-]/g, "")))
      return json({ ok: false, error: "Invalid phone" }, 400);
    // فودافون كاش: رقم عملية ١٢ رقم بالظبط — اتصالات كاش: من غير رقم عملية
    const opNum = String(o.operationNumber || "");
    if (String(o.transferTo).includes("فودافون") && !/^[0-9]{12}$/.test(opNum))
      return json({ ok: false, error: "Invalid operation number" }, 400);
    if (opNum && !/^[0-9]{12}$/.test(opNum))
      return json({ ok: false, error: "Invalid operation number" }, 400);
    if (o.screenshot && String(o.screenshot).length > 900000)
      return json({ ok: false, error: "Screenshot too large" }, 413);

    const lines = [
      "🔔 تسجيل جديد — مكتبة التميز",
      "",
      `👤 الاسم: ${o.fullName}`,
      o.type === "طالب"
        ? `🎓 ${o.year || ""} — قسم ${o.department || ""}`
        : "🛍️ عميل",
      `📦 الطلب: ${o.productLabel}${o.price ? ` — ${o.price} جنيه` : ""}`,
      ...(Array.isArray(o.subjects) && o.subjects.length
        ? [`📚 المواد (${o.subjects.length}): ${o.subjects.map(s => String(s).slice(0, 60)).join("، ")}`]
        : []),
      `📱 الموبايل: ${o.phone}`,
      `💸 حوّل على: ${o.transferTo}`,
      `🧾 رقم العملية: ${o.operationNumber || "بدون رقم عملية (اتصالات كاش)"}`,
      ...(o.notes ? [`🎓 ملاحظات الكاب: ${String(o.notes).slice(0, 200)}`] : []),
    ];
    const caption = lines.join("\n").slice(0, 1024);
    const api = `https://api.telegram.org/bot${env.BOT_TOKEN}`;

    try {
      let res;
      const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(o.screenshot || "");
      if (m) {
        const bytes = Uint8Array.from(atob(m[2]), c => c.charCodeAt(0));
        const form = new FormData();
        form.append("chat_id", env.CHAT_ID);
        form.append("caption", caption);
        form.append("photo", new Blob([bytes], { type: `image/${m[1]}` }), "transfer.jpg");
        res = await fetch(`${api}/sendPhoto`, { method: "POST", body: form });
      } else {
        res = await fetch(`${api}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: env.CHAT_ID, text: caption }),
        });
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok)
        return json({ ok: false, error: "Telegram rejected", detail: data.description || res.status }, 502);
      return json({ ok: true });
    } catch (e) {
      return json({ ok: false, error: String(e) }, 502);
    }
  },
};
