import React from "react";
import { useStageArea } from "../layout/area";
import { CHEIA_TOP } from "../layout/Stage";
import { font } from "../theme";

/** Marcação de publicidade (CONAR), pequena e discreta. */
/** `y`: distância do topo da tela (nos Stories, abaixo da barra do perfil: ~230). */
export const Publicidade: React.FC<{ y?: number }> = ({ y = 70 }) => {
  const area = useStageArea();
  const top = y - (area.variant === "cheia" ? CHEIA_TOP : 0);
  return (
  <div
    style={{
      position: "absolute",
      top,
      right: 50,
      fontFamily: font.body,
      fontWeight: 600,
      fontSize: 22,
      letterSpacing: 1,
      color: "rgba(46,34,38,0.6)",
      background: "rgba(255,255,255,0.6)",
      padding: "6px 14px",
      borderRadius: 20,
    }}
  >
    Publicidade
  </div>
);
};
