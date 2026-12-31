import type { ReelDef } from "../types";
import { DemoScenes, demoTranscript } from "./demo/Scenes";
import { Flavia01Scenes } from "./flavia-01/Scenes";
import { Flavia02Scenes } from "./flavia-02/Scenes";
import { Flavia03Scenes } from "./flavia-03/Scenes";
import { Flavia04Scenes } from "./flavia-04/Scenes";
import { Flavia05Scenes } from "./flavia-05/Scenes";
import { Flavia06Scenes } from "./flavia-06/Scenes";
import { Flavia07Scenes } from "./flavia-07/Scenes";
import { Flavia09Scenes } from "./flavia-09/Scenes";
import { Flavia10Scenes } from "./flavia-10/Scenes";
import { Flavia11Scenes } from "./flavia-11/Scenes";
import { Flavia12Scenes } from "./flavia-12/Scenes";
import { Flavia13Scenes } from "./flavia-13/Scenes";
import { Flavia15Scenes } from "./flavia-15/Scenes";
import { Flavia14Scenes } from "./flavia-14/Scenes";
import { GlowCompleto, GlowEnxuto, GlowEstudio, GlowStory, GlowVerao, GlowVerao2, Story1, Story2, Story3 } from "./flavia-08/Stories";

// Cada Reel novo entra aqui. Exemplo de Reel real em references/exemplo-reel.md da skill.
export const reels: ReelDef[] = [
  { id: "demo", Scenes: DemoScenes, tag: "@flaviavcohen", demo: { transcript: demoTranscript } },
  {
    id: "flavia-01",
    Scenes: Flavia01Scenes,
    tag: "@flaviavcohen",
    velocidade: 1.1,
    faceSegments: [{ from: 0, position: "50% 20%" }], // em pé, andando na academia
  },
  {
    id: "flavia-02",
    Scenes: Flavia02Scenes,
    tag: "@flaviavcohen",
    velocidade: 1.1,
    faceSegments: [{ from: 0, position: "50% 10%" }], // sentada à mesa, mostrando os produtos
  },
  {
    id: "flavia-03",
    Scenes: Flavia03Scenes,
    tag: "@flaviavcohen",
    velocidade: 1.1,
    faceSegments: [{ from: 0, position: "50% 34%" }], // sentada à mesa, de blazer branco
  },
  // Testes de layout com o mesmo vídeo (comparação para a Flávia).
  { id: "flavia-03-cheia", media: "flavia-03", layout: "cheia", Scenes: Flavia03Scenes, tag: "@flaviavcohen", velocidade: 1.1 },
  {
    id: "flavia-03-moldura",
    media: "flavia-03",
    layout: "moldura",
    Scenes: Flavia03Scenes,
    tag: "@flaviavcohen",
    velocidade: 1.1,
    faceSegments: [{ from: 0, position: "50% 34%" }],
  },
  { id: "flavia-04", layout: "cheia", Scenes: Flavia04Scenes, tag: "@flaviavcohen", velocidade: 1.1 },
  {
    id: "flavia-05",
    Scenes: Flavia05Scenes,
    tag: "@flaviavcohen",
    velocidade: 1.1,
    faceSegments: [{ from: 0, position: "50% 20%" }], // sentada à mesa, blazer cinza
  },
  // Teste de paleta nude com o mesmo vídeo
  {
    id: "flavia-05-nude",
    media: "flavia-05",
    paleta: "nude",
    Scenes: Flavia05Scenes,
    tag: "@flaviavcohen",
    velocidade: 1.1,
    faceSegments: [{ from: 0, position: "50% 20%" }],
  },
  {
    id: "flavia-06",
    paleta: "nude",
    Scenes: Flavia06Scenes,
    tag: "@flaviavcohen",
    velocidade: 1.1,
    faceSegments: [{ from: 0, position: "50% 44%" }], // sentada no sofá, plano aberto
  },
  // POV do Khan: com a voz dela (e legenda) e sem voz (pra música do Instagram)
  { id: "flavia-07", layout: "cheia", Scenes: Flavia07Scenes, tag: "@flaviavcohen", velocidade: 1.1, legendaTop: 1400 },
  { id: "flavia-07-musica", media: "flavia-07", layout: "cheia", Scenes: Flavia07Scenes, velocidade: 1.1, semLegenda: true, semAudio: true },
  // Spoiler Brilho Glow (Stories, publi Always Fit)
  { id: "flavia-08-s1", layout: "cheia", Scenes: Story1, semAudio: true, semLegenda: true },
  { id: "flavia-08-s2", layout: "cheia", Scenes: Story2, semAudio: true, semLegenda: true },
  { id: "flavia-08-s3", layout: "cheia", Scenes: Story3, semAudio: true, semLegenda: true },
  { id: "flavia-08-full", layout: "cheia", Scenes: GlowCompleto, semAudio: true, semLegenda: true },
  { id: "flavia-08-story", layout: "cheia", Scenes: GlowStory, semAudio: true, semLegenda: true },
  { id: "flavia-08-estudio", layout: "cheia", Scenes: GlowEstudio, semAudio: true, semLegenda: true },
  { id: "flavia-08-enxuto", layout: "cheia", Scenes: GlowEnxuto, semAudio: true, semLegenda: true },
  { id: "flavia-08-verao", layout: "cheia", Scenes: GlowVerao, semAudio: true, semLegenda: true },
  { id: "flavia-08-verao2", layout: "cheia", Scenes: GlowVerao2, semAudio: true, semLegenda: true },
  // Brilho Glow (Always Fit) – vídeo completo com o material bruto do Rodrigo (02/12)
  { id: "flavia-09", layout: "cheia", Scenes: Flavia09Scenes, velocidade: 1.1 },
  // Brilho Glow v2: começo só com a voz dela sobre praia/treino/fotos, depois o produto
  { id: "flavia-10", layout: "cheia", Scenes: Flavia10Scenes, velocidade: 1.1, legendaOculta: [[28.95, 31.55]] },
  // Brilho Glow – versão final (roteiro novo com os 3 áudios gravados em 08/12)
  { id: "flavia-11", layout: "cheia", Scenes: Flavia11Scenes, velocidade: 1.1, legendaOculta: [[40.85, 43.5]], legendaAltura: [{ from: 43.5, to: 53.55, top: 235 }] },
  // Brilho Glow final, abrindo com "Gente, olha só esse dia" (sem o gancho da sardentinha)
  {
    id: "flavia-12",
    layout: "cheia",
    Scenes: Flavia12Scenes,
    velocidade: 1.1,
    legendaOculta: [[37.05, 38.2]],
    legendaAltura: [{ from: 34.5, to: 60, top: 140 }],
  },
  // Khan na hora da comida (sem publi)
  { id: "flavia-13", layout: "cheia", Scenes: Flavia13Scenes, velocidade: 1.1, legendaAltura: [{ from: 0, to: 15.1, top: 620 }, { from: 15.1, to: 28.2, top: 1190 }, { from: 28.2, to: 45, top: 620 }] },
  // Story do Brilho Glow só com o take de biquíni (sem áudio, para música no Instagram)
  { id: "flavia-14", layout: "cheia", Scenes: Flavia14Scenes, semAudio: true, semLegenda: true },
  { id: "flavia-15", layout: "cheia", Scenes: Flavia15Scenes, velocidade: 1.1, legendaTop: 1500, legendaDiscreta: true },
  // Teste do final com o top marrom (só para comparar o finalzinho)
  { id: "flavia-12b", layout: "cheia", Scenes: Flavia12Scenes, velocidade: 1.1, legendaOculta: [[37.05, 38.2]], legendaAltura: [{ from: 34.5, to: 60, top: 140 }] },
];
