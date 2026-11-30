/* Netlify runs this after every successful deploy: tell IndexNow (Bing,
   which feeds ChatGPT search and Copilot, plus Yandex, Seznam and others)
   that the pages in the sitemap may have changed. The key file lives at
   /ae1d554caccf121071372b9818bcc46f.txt in public/. */
const KEY = "ae1d554caccf121071372b9818bcc46f";
const SITE = "https://gobt.in";

const indexNow = async (req: Request) => {
  /* only production deploys, not previews or branch deploys */
  const body = await req.json().catch(() => ({}));
  const context = body?.payload?.context ?? process.env.CONTEXT;
  if (context && context !== "production") return;

  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(SITE) && !/\.(png|jpe?g|webp)$/.test(u));
  if (!urlList.length) return;
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: "gobt.in", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  });
  console.log("indexnow:", res.status, urlList.length, "urls");
};

export default indexNow;
