import React from "react";
import { CaixasGancho } from "../../flavia/CaixasGancho";
import { FotoTelaCheia } from "../../flavia/kit";
import { Publicidade } from "../../flavia/Publicidade";
import { Scene } from "../../kit";

// Brilho Glow · Always Fit (publi) – versão final com o roteiro novo.
// Gancho (áudio novo) → praia/treino/SUP (só a voz) → cuidados (áudio novo) → produto (vídeo do glow no sol)
// → "sem precisar ficar horas no sol" (áudio novo) → CTA. Tempos = segundos da fala já cortada.

const C: React.FC<{ from: number; to: number; amarela: string; branca?: string; y?: number }> = ({ from, to, amarela, branca, y = 1390 }) => (
  <Scene from={from} to={to} bare>
    <CaixasGancho from={from + 0.05} to={to} amarela={amarela} branca={branca} y={y} />
  </Scene>
);

export const Flavia11Scenes: React.FC = () => (
  <>
    <C from={0} to={5.3} amarela="Sardentinha que fica vermelha só de olhar pro sol?" branca="para tudo e vem ver isso ☀️" />
    <C from={5.35} to={8.0} amarela="A melhor estação do ano chegou ☀️" />
    <C from={14.74} to={21.2} amarela="Branquinha e sardentinha 🙋‍♀️" branca="e fico vermelha rapidinho" />
    <C from={28.47} to={35.1} amarela="Meu verão tem regra ☀️" branca="protetor sempre · reaplicar · sombra · hidratação" />
    <C from={35.19} to={39.6} amarela="Um brilho no corpo ✨" branca="parece que acabou de sair do mar 🌊" />
    {/* Foto do produto no sol enquanto ela fala "o Brilho Glow da Always Fit" */}
    <Scene from={40.85} to={43.5} bare>
      <FotoTelaCheia src="reels/flavia-11/produto.jpg" from={40.85} to={43.5} />
    </Scene>
    <C from={40.9} to={43.5} amarela="Brilho Glow ✨" branca="Always Fit" y={440} />
    <C from={43.5} to={47.7} amarela="Partículas iluminadoras" branca="+ óleo de amêndoas doces e vitamina E" />
    <C from={49.36} to={53.5} amarela="Sem precisar ficar horas no sol ☀️" />
    <C from={53.59} to={59.46} amarela="Comenta GLOW 👇" branca="que eu te mando o link" />
    {/* Selo por último: fica por cima da foto do produto */}
    <Publicidade y={230} />
  </>
);
