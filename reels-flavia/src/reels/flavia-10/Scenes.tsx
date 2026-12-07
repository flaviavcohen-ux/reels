import React from "react";
import { CaixasGancho } from "../../flavia/CaixasGancho";
import { Publicidade } from "../../flavia/Publicidade";
import { Scene } from "../../kit";

// Brilho Glow · Always Fit (publi) – versão 2. 0–23: só a voz dela sobre praia, treino, SUP e fotos.
// 23–43: parte do produto com ela aparecendo (sem o "se tem uma coisa que eu adoro…", que ficou baixo).
// 31,5–35,8: TRECHO RESERVADO pro antes e depois / take novo do produto no corpo.

const C: React.FC<{ from: number; to: number; amarela: string; branca?: string }> = ({ from, to, amarela, branca }) => (
  <Scene from={from} to={to} bare>
    <CaixasGancho from={from + 0.05} to={to} amarela={amarela} branca={branca} y={1390} />
  </Scene>
);

export const Flavia10Scenes: React.FC = () => (
  <>
    <Publicidade y={230} />
    <C from={0} to={2.7} amarela="A melhor estação do ano chegou ☀️" />
    <C from={9.56} to={16.1} amarela="Branquinha e sardentinha 🙋‍♀️" branca="e fico vermelha rapidinho" />
    <C from={22.9} to={27.9} amarela="Um brilho no corpo ✨" branca="parece que acabou de sair do mar 🌊" />
    <C from={27.96} to={31.55} amarela="Brilho Glow ✨" branca="Always Fit" />
    <C from={31.55} to={35.75} amarela="Partículas iluminadoras" branca="+ óleo de amêndoas doces e vitamina E" />
    <C from={37.46} to={43.2} amarela="Comenta GLOW 👇" branca="que eu te mando o link" />
  </>
);
