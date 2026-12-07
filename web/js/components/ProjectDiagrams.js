import { React, h, Fragment } from "../react-runtime.js";
import { CLS, REL, UW, UH, DFD, clip, wrap } from "../model.js";

const F = Fragment;

export function UmlDiagram() {
  const position = (clase) => [25 + clase[1] * 200, 25 + clase[2] * 190];
  const center = (clase) => {
    const [x, y] = position(clase);
    return [x + UW / 2, y + UH(clase) / 2];
  };

  return h(
    "div",
    { className: "uml" },
    h(
      "svg",
      { viewBox: "0 0 1000 770" },
      h(
        "defs",
        null,
        h(
          "marker",
          {
            id: "tri",
            markerWidth: 14,
            markerHeight: 14,
            refX: 12,
            refY: 7,
            orient: "auto",
          },
          h("path", {
            d: "M1,1 L12,7 L1,13 z",
            fill: "#1a1612",
            stroke: "#e9b44c",
            strokeWidth: 2,
          }),
        ),
      ),
      REL.map((relation, index) => {
        const source = CLS[relation[0]];
        const target = CLS[relation[1]];
        const sourceCenter = center(source);
        const targetCenter = center(target);
        const dx = targetCenter[0] - sourceCenter[0];
        const dy = targetCenter[1] - sourceCenter[1];
        const sourcePoint = clip(
          sourceCenter[0],
          sourceCenter[1],
          UW / 2,
          UH(source) / 2,
          dx,
          dy,
        );
        const targetPoint = clip(
          targetCenter[0],
          targetCenter[1],
          UW / 2,
          UH(target) / 2,
          -dx,
          -dy,
        );
        const normalX = -sourcePoint[3];
        const normalY = sourcePoint[2];
        const multiplicity = (text, x, y) =>
          h(
            "text",
            {
              x: x + normalX * 11,
              y: y + normalY * 11 + 4,
              fontSize: 13,
              fontWeight: 800,
              textAnchor: "middle",
              style: { fill: "#e9b44c" },
            },
            text,
          );

        return h(
          "g",
          { key: index },
          h("line", {
            x1: sourcePoint[0],
            y1: sourcePoint[1],
            x2: targetPoint[0],
            y2: targetPoint[1],
            stroke: "#e9b44c",
            strokeWidth: 2,
            markerEnd: relation[4] === "g" ? "url(#tri)" : undefined,
          }),
          relation[2] &&
            multiplicity(
              relation[2],
              sourcePoint[0] + sourcePoint[2] * 16,
              sourcePoint[1] + sourcePoint[3] * 16,
            ),
          relation[3] &&
            multiplicity(
              relation[3],
              targetPoint[0] + targetPoint[2] * 16,
              targetPoint[1] + targetPoint[3] * 16,
            ),
          relation[4] &&
            relation[4] !== "g" &&
            h(
              "text",
              {
                x: (sourcePoint[0] + targetPoint[0]) / 2,
                y: (sourcePoint[1] + targetPoint[1]) / 2 - 5,
                fontSize: 11,
                fontStyle: "italic",
                textAnchor: "middle",
                style: {
                  fill: "var(--tx)",
                  stroke: "var(--sf)",
                  strokeWidth: 4,
                  paintOrder: "stroke",
                },
              },
              relation[4],
            ),
        );
      }),
      CLS.map((clase) => {
        const [x, y] = position(clase);
        const attributeHeight = 24 + clase[4].length * 14 + 6;

        return h(
          "g",
          { key: clase[0] },
          h("rect", {
            x,
            y,
            width: UW,
            height: UH(clase),
            rx: 8,
            fill: "#1a1612",
            stroke: clase[3],
            strokeWidth: 2,
          }),
          h("path", {
            d: `M${x},${y + 24} v-16 a8,8 0 0 1 8,-8 h${UW - 16} a8,8 0 0 1 8,8 v16 z`,
            fill: clase[3],
          }),
          h(
            "text",
            {
              x: x + UW / 2,
              y: y + 17,
              textAnchor: "middle",
              fill: "#fff",
              fontWeight: 800,
              fontSize: 13,
            },
            clase[0],
          ),
          clase[4].map((attribute, index) =>
            h(
              "text",
              {
                key: attribute,
                x: x + 8,
                y: y + 38 + index * 14,
                fill: "#f4ede0",
                fontSize: 11,
              },
              `- ${attribute}`,
            ),
          ),
          h("line", {
            x1: x,
            x2: x + UW,
            y1: y + attributeHeight,
            y2: y + attributeHeight,
            stroke: clase[3],
          }),
          clase[5].map((method, index) =>
            h(
              "text",
              {
                key: method,
                x: x + 8,
                y: y + attributeHeight + 14 + index * 14,
                fill: "#cfc4b0",
                fontSize: 11,
              },
              `+ ${method}`,
            ),
          ),
        );
      }),
    ),
    h(
      "p",
      {
        className: "lead",
        style: { margin: "6px 0 0", fontSize: 13 },
      },
      "17 clases con atributos y métodos. Multiplicidades: 1, 0..1, *. El triángulo indica herencia (Barbero es un Empleado). Desliza horizontalmente en el celular.",
    ),
  );
}

export function DfdDiagram() {
  const [selectedModel, setSelectedModel] = React.useState("amb");
  const diagram = DFD[selectedModel];
  const size = (node) => {
    if (node[0] === "p") {
      return selectedModel === "amb" ? [95, 60] : [78, 44];
    }

    return node[0] === "s" ? [68, 17] : [64, 22];
  };

  return h(
    F,
    null,
    h(
      "div",
      { className: "tabs" },
      Object.keys(DFD).map((key) =>
        h(
          "button",
          {
            key,
            className: selectedModel === key ? "on" : "",
            onClick: () => setSelectedModel(key),
          },
          DFD[key].t,
        ),
      ),
    ),
    h("p", { className: "lead" }, diagram.d),
    h(
      "div",
      { className: "uml" },
      h(
        "svg",
        {
          viewBox: `0 0 920 ${diagram.h}`,
          style: { minWidth: 820 },
        },
        h(
          "defs",
          null,
          h(
            "marker",
            {
              id: "ar",
              viewBox: "0 0 10 10",
              markerWidth: 8,
              markerHeight: 8,
              refX: 9,
              refY: 5,
              orient: "auto",
            },
            h("path", {
              d: "M0,0 L10,5 L0,10 z",
              style: { fill: "var(--tx)" },
            }),
          ),
        ),
        diagram.f.map((flow, index) => {
          const source = diagram.n[flow[0]];
          const target = diagram.n[flow[1]];
          const sourceSize = size(source);
          const targetSize = size(target);
          const dx = target[2] - source[2];
          const dy = target[3] - source[3];
          const length = Math.hypot(dx, dy) || 1;
          const curve = flow[3];
          const controlX =
            (source[2] + target[2]) / 2 - (dy / length) * curve * 2;
          const controlY =
            (source[3] + target[3]) / 2 + (dx / length) * curve * 2;
          const sourcePoint = clip(
            source[2],
            source[3],
            sourceSize[0],
            sourceSize[1],
            controlX - source[2],
            controlY - source[3],
            source[0] === "p",
          );
          const targetPoint = clip(
            target[2],
            target[3],
            targetSize[0],
            targetSize[1],
            controlX - target[2],
            controlY - target[3],
            target[0] === "p",
          );
          const labelX =
            0.25 * sourcePoint[0] + 0.5 * controlX + 0.25 * targetPoint[0];
          const labelY =
            0.25 * sourcePoint[1] + 0.5 * controlY + 0.25 * targetPoint[1];

          return h(
            "g",
            { key: index },
            h("path", {
              d: `M${sourcePoint[0]},${sourcePoint[1]} Q${controlX},${controlY} ${targetPoint[0]},${targetPoint[1]}`,
              fill: "none",
              strokeWidth: 1.8,
              markerEnd: "url(#ar)",
              style: { stroke: "var(--tx)" },
            }),
            h(
              "text",
              {
                x: labelX,
                y: labelY - 4,
                textAnchor: "middle",
                fontSize: 11,
                fontWeight: 700,
                style: {
                  fill: "var(--tx)",
                  stroke: "var(--sf)",
                  strokeWidth: 4,
                  paintOrder: "stroke",
                },
              },
              flow[2],
            ),
          );
        }),
        diagram.n.map((node, index) => {
          const [width, height] = size(node);
          const x = node[2];
          const y = node[3];

          if (node[0] === "e") {
            return h(
              "g",
              { key: index },
              h("rect", {
                x: x - width,
                y: y - height,
                width: width * 2,
                height: height * 2,
                rx: 4,
                fill: "#1d4ed8",
              }),
              h(
                "text",
                {
                  x,
                  y: y + 4,
                  textAnchor: "middle",
                  fontSize: 12,
                  fontWeight: 800,
                  fill: "#fff",
                },
                node[1],
              ),
            );
          }

          if (node[0] === "s") {
            return h(
              "g",
              { key: index },
              h("rect", {
                x: x - width,
                y: y - height,
                width: width * 2,
                height: height * 2,
                strokeWidth: 2,
                style: { fill: "var(--bg)", stroke: "#e9b44c" },
              }),
              h("line", {
                x1: x - width + 16,
                x2: x - width + 16,
                y1: y - height,
                y2: y + height,
                strokeWidth: 2,
                style: { stroke: "#e9b44c" },
              }),
              h(
                "text",
                {
                  x: x + 8,
                  y: y + 4,
                  textAnchor: "middle",
                  fontSize: 11,
                  fontWeight: 800,
                  style: { fill: "var(--tx)" },
                },
                node[1],
              ),
            );
          }

          const labelLines = wrap(node[1]);

          return h(
            "g",
            { key: index },
            h("ellipse", {
              cx: x,
              cy: y,
              rx: width,
              ry: height,
              fill: "#e9b44c",
              stroke: "#8a5d12",
              strokeWidth: 2,
            }),
            h(
              "text",
              {
                x,
                y:
                  y -
                  (selectedModel === "amb"
                    ? 28
                    : labelLines.length > 1
                      ? 13
                      : 11),
                textAnchor: "middle",
                fontSize: 11,
                fontWeight: 800,
                fill: "#7a1f1f",
              },
              node[4],
            ),
            labelLines.map((line, lineIndex) =>
              h(
                "text",
                {
                  key: lineIndex,
                  x,
                  y:
                    y +
                    (labelLines.length > 1
                      ? (selectedModel === "amb" ? 4 : 3) +
                        lineIndex * (selectedModel === "amb" ? 20 : 13)
                      : 5),
                  textAnchor: "middle",
                  fontSize: selectedModel === "amb" ? 18 : 12,
                  fontWeight: 800,
                  fill: "#17130e",
                },
                line,
              ),
            ),
          );
        }),
      ),
    ),
    h(
      "p",
      {
        className: "lead",
        style: { margin: "6px 0 0", fontSize: 13 },
      },
      "🟦 Entidad externa · 🟡 Proceso · ▭ Almacén de datos · → Flujo de datos",
    ),
  );
}
