// Capas do Reel álcool e câncer de mama (1080x1920). Uso: NODE_PATH=$(npm root -g) node scripts/capa_alcool.mjs
// Foto 3:4 ocupa a área do grid (y 240–1680) com o fundo desfocado da própria foto em cima e embaixo.
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const dir = path.resolve("work/capa");
const css = `@font-face{font-family:M;src:url(montserrat-latin-wght-normal.woff2);font-weight:100 900}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:M}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.cx{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:10px}
.b{font-weight:800;font-size:88px;line-height:1.05;letter-spacing:-1px;color:#111;padding:12px 32px;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.25);text-align:center}
.am{background:#FFE14A}.br{background:#fff;font-weight:700;font-size:50px;padding:12px 30px;letter-spacing:0}`;
const mask = "-webkit-mask-image:linear-gradient(transparent 0,#000 80px,#000 calc(100% - 60px),transparent 100%)";
const foto = (img, top, bottom) => `<div class="bg" style="background-image:url(${img});filter:blur(40px) brightness(.95);transform:scale(1.2)"></div>
    <div class="bg" style="top:${top}px;bottom:${bottom}px;background-image:url(${img});${mask}"></div>`;
const titulo = (top) => `<div class="cx" style="top:${top}px"><div class="b am">ÁLCOOL E</div><div class="b am">CÂNCER DE MAMA</div><div class="b br">respondendo os comentários 👀</div></div>`;
const capas = {
  "capa-alcool-cerveja": foto("cerveja.jpg", 200, 200) + titulo(262),
  "capa-alcool-piscina": foto("piscina.jpg", 200, 200) + titulo(420),
};
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
for (const [nome, corpo] of Object.entries(capas)) {
  const f = path.join(dir, nome + ".html");
  fs.writeFileSync(f, `<!doctype html><meta charset=utf-8><style>${css}</style><body>${corpo}</body>`);
  await p.goto("file://" + f); await p.waitForTimeout(400);
  await p.screenshot({ path: `out/${nome}.jpg`, type: "jpeg", quality: 93 });
}
await b.close(); console.log("ok");
