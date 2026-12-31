import React from "react";
import { CaixasGancho } from "../../flavia/CaixasGancho";
import { Scene } from "../../kit";
import { Appear } from "../../kit/Appear";
import { useSeconds } from "../../kit/time";
import { useStageArea } from "../../layout/area";
import { AMARELO_FLAVIA, font } from "../../theme";

// Resposta aos comentários do post de álcool e câncer de mama (30/12).
// Céu ocupa o alto da tela (rosto ~860–1150): tudo que é texto fica em cima, legenda embaixo, no peito.
// Tempos = segundos da fala (depois de encurtar as pausas).

const C: React.FC<{ from: number; to: number; amarela: string; branca?: string; y?: number }> = ({ from, to, amarela, branca, y = 440 }) => (
  <Scene from={from} to={to} bare>
    <CaixasGancho from={from + 0.05} to={to} amarela={amarela} branca={branca} y={y} />
  </Scene>
);

/** Bloco com posição absoluta na tela (px do topo), visível entre from e to. */
const Topo: React.FC<{ from: number; to: number; y: number; gap?: number; children: React.ReactNode }> = ({ from, to, y, gap = 16, children }) => {
  const t = useSeconds();
  const area = useStageArea();
  if (t < from || t >= to) return null;
  return (
    <div style={{ position: "absolute", top: y - area.top, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap }}>
      {children}
    </div>
  );
};

/** Comentário no estilo de balão, sem nome de ninguém. */
const Comentario: React.FC<{ at: number; texto: string }> = ({ at, texto }) => (
  <Appear at={at} from="left">
    <div style={{ display: "flex", alignItems: "center", gap: 20, width: 900, background: "#fff", borderRadius: 26, padding: "16px 26px", boxShadow: "0 10px 28px rgba(0,0,0,.22)" }}>
      <div style={{ width: 54, height: 54, borderRadius: 27, background: "#d9d4d0", flexShrink: 0 }} />
      <div style={{ fontFamily: font.body, fontWeight: 700, fontSize: 37, lineHeight: 1.16, color: "#222" }}>{texto}</div>
    </div>
  </Appear>
);

/** Linha do dado científico: número grande amarelo + texto. */
const Dado: React.FC<{ at: number; num: string; texto: string }> = ({ at, num, texto }) => (
  <Appear at={at} from="up">
    <div style={{ display: "flex", alignItems: "center", gap: 24, width: 920, background: "#fff", borderRadius: 18, padding: "16px 28px", boxShadow: "0 10px 28px rgba(0,0,0,.22)" }}>
      <div style={{ fontFamily: font.body, fontWeight: 900, fontSize: 64, color: "#111", background: AMARELO_FLAVIA, borderRadius: 12, padding: "4px 18px", flexShrink: 0 }}>{num}</div>
      <div style={{ fontFamily: font.body, fontWeight: 700, fontSize: 38, lineHeight: 1.2, color: "#222" }}>{texto}</div>
    </div>
  </Appear>
);

export const Flavia15Scenes: React.FC = () => (
  <>
    <C from={0} to={7.25} amarela="Postei sobre álcool e câncer de mama 🍷" branca="e olha os comentários 👀" />

    <Scene from={7.3} to={14.7} bare>
      <Topo from={7.3} to={14.7} y={330} gap={12}>
        <Comentario at={7.6} texto="Estou fora desse terrorismo aí. Bebendo meu vinho sem medo 🍷" />
        <Comentario at={9.22} texto="Minha mãe teve câncer de mama sem nunca ter bebido uma taça 🤔" />
        <Comentario at={11.0} texto="Deixe quem quiser tomar os seus drinks em paz" />
        <Comentario at={12.4} texto="E quem acredita na OMS depois da covid?" />
      </Topo>
    </Scene>

    <C from={24.15} to={30.15} amarela="Fator de risco ≠ sentença" branca="nem quem não bebe tá livre" />

    <Scene from={30.2} to={36.4} bare>
      <Topo from={30.2} to={36.4} y={370} gap={14}>
        <Dado at={30.5} num="+7%" texto="de risco de câncer de mama com 1 dose por dia" />
        <Dado at={31.6} num="+32%" texto="com 3 a 4 doses por dia" />
        <Dado at={32.7} num="Grupo 1" texto="de cancerígenos da IARC, o mesmo do cigarro" />
      </Topo>
    </Scene>

    <C from={36.4} to={41.5} amarela="Eu amo um vinhozinho 🍷" branca="e mesmo assim vou falar dos riscos" />
    <C from={43.55} to={53.9} amarela="Informação não é crítica" branca="às suas escolhas" />
    <C from={54.2} to={61.0} amarela="Meu papel como médica é informar 🩺" branca="a escolha é sua" />
    <C from={61.85} to={70.8} amarela="Menos polêmica," branca="mais leveza e bom senso 🤍" />
  </>
);
