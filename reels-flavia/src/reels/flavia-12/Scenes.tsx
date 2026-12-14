import React from "react";
import { CaixasGancho } from "../../flavia/CaixasGancho";
import { FotoTelaCheia, Rotulo } from "../../flavia/kit";
import { Publicidade } from "../../flavia/Publicidade";
import { Scene } from "../../kit";

// Brilho Glow · Always Fit (publi) – versão final com o roteiro novo.
// Abre com ela falando ("Gente, olha só esse dia…") → praia/treino/SUP (só a voz) → cuidados (áudio novo) → produto (vídeo do glow no sol)
// → "sem precisar ficar horas no sol" (áudio novo) → CTA. Tempos = segundos da fala já cortada.
// 38,1–48 (ela passando o produto no braço): sem caixas e com a legenda no alto, pra não cobrir o braço.

const C: React.FC<{ from: number; to: number; amarela: string; branca?: string; y?: number }> = ({ from, to, amarela, branca, y = 1390 }) => (
  <Scene from={from} to={to} bare>
    <CaixasGancho from={from + 0.05} to={to} amarela={amarela} branca={branca} y={y} />
  </Scene>
);

export const Flavia12Scenes: React.FC = () => (
  <>
    <C from={0.05} to={2.7} amarela="A melhor estação do ano chegou ☀️" />
    <C from={9.52} to={15.9} amarela="Branquinha e sardentinha 🙋‍♀️" branca="e fico vermelha rapidinho" />
    <C from={23.05} to={29.85} amarela="Meu verão tem regra ☀️" branca="protetor sempre · reaplicar · sombra · hidratação" />
    <C from={29.93} to={34.45} amarela="Um brilho no corpo ✨" branca="parece que acabou de sair do mar 🌊" />
    {/* Top marrom (cobertura) mostrando o frasco (34,6–37) → foto do produto no "Always Fit" */}
    <Scene from={37.05} to={38.2} bare>
      <FotoTelaCheia src="reels/flavia-12/produto.jpg" from={37.05} to={38.2} />
    </Scene>
    <C from={35.62} to={38.3} amarela="Brilho Glow ✨" branca="Always Fit" y={1640} />
    {/* Comparação (closes de 14/12, câmera traseira): ombro direito sem → ombro esquerdo com Glow */}
    <Scene from={42.43} to={43.03} bare>
      <Rotulo at={42.46} x={110} y={1450} texto="SEM" />
    </Scene>
    <Scene from={43.03} to={44.5} bare>
      <Rotulo at={43.06} x={640} y={1450} texto="COM ✨" destaque />
    </Scene>
    <C from={48.05} to={54.22} amarela="Comenta GLOW 👇" branca="que eu te mando o link" y={440} />
    {/* Selo por último: fica por cima da foto do produto */}
    <Publicidade y={230} />
  </>
);
