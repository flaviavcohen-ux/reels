// Capas do Reels Brilho Glow (1080x1920). Uso: node scripts/capa_glow.mjs
// A = foto do produto na cobertura · B = foto dela na praia (3:4 ampliada com fundo desfocado em cima/embaixo)
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import path from "node:path";
const dir = path.resolve("work/capa");
const css = `@font-face{font-family:M;src:url(montserrat-latin-wght-normal.woff2);font-weight:100 900}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:M}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.cx{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:12px}
.b{font-weight:800;font-size:66px;line-height:1.12;color:#111;padding:16px 34px;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.22);text-align:center}
.am{background:#FFE14A}.br{background:#fff;font-weight:700;font-size:52px}`;
const capas = {
  "capa-A-produto": `<div class="bg" style="background-image:url(produto.jpg)"></div>
    <div class="cx" style="top:300px"><div class="b am">meu glow de verão ☀️</div><div class="b br">sem ficar horas no sol</div></div>`,
  "capa-B-praia": `<div class="bg" style="background-image:url(praia.jpg);filter:blur(40px) brightness(.95);transform:scale(1.2)"></div>
    <div class="bg" style="top:240px;bottom:240px;background-image:url(praia.jpg)"></div>
    <div class="cx" style="top:300px"><div class="b am">meu glow de verão ☀️</div><div class="b br">sem ficar horas no sol</div></div>`,
  "capa-C-areia": `<div class="bg" style="background-image:url(areia.jpg);filter:blur(40px) brightness(.95);transform:scale(1.2)"></div>
    <div class="bg" style="top:300px;bottom:120px;background-image:url(areia.jpg);-webkit-mask-image:linear-gradient(transparent 0,#000 80px,#000 calc(100% - 60px),transparent 100%)"></div>
    <div class="cx" style="top:250px;gap:10px"><div class="b am" style="font-size:96px;line-height:1.05;padding:12px 34px;letter-spacing:-1px">MEU GLOW</div><div class="b am" style="font-size:96px;line-height:1.05;padding:12px 34px;letter-spacing:-1px">DE VERÃO ☀️</div></div>`,
};
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
for (const [nome, corpo] of Object.entries(capas)) {
  const f = path.join(dir, nome + ".html");
  (await import("node:fs")).writeFileSync(f, `<!doctype html><meta charset=utf-8><style>${css}</style><body>${corpo}</body>`);
  await p.goto("file://" + f); await p.waitForTimeout(400);
  await p.screenshot({ path: `out/${nome}.jpg`, type: "jpeg", quality: 93 });
}
await b.close(); console.log("ok");
