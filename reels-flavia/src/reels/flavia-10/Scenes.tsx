import React from "react";
import { CaixasGancho } from "../../flavia/CaixasGancho";
import { Publicidade } from "../../flavia/Publicidade";
import { Scene } from "../../kit";

// Brilho Glow · Always Fit (publi) – versão 2. 0–23: só a voz dela sobre praia, treino, SUP e fotos.
// 23–46: parte do produto com ela aparecendo. 34–38: TRECHO RESERVADO pro take novo do produto no corpo.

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
    <C from={22.97} to={25.5} amarela="O que eu mais amo no verão?" branca="um brilho no corpo ✨" />
    <C from={30.4} to={33.98} amarela="Brilho Glow ✨" branca="Always Fit" />
    <C from={33.98} to={38.2} amarela="Partículas iluminadoras" branca="+ óleo de amêndoas doces e vitamina E" />
    <C from={39.91} to={45.65} amarela="Comenta GLOW 👇" branca="que eu te mando o link" />
  </>
);
