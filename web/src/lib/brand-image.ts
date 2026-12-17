/**
 * generacion en build de favicon, iconos e imagen open graph con satori + resvg,
 * usando las tipografias reales de la marca (fraunces e inter).
 * solo se ejecuta en el servidor (endpoints de src/pages).
 */
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori, { type Font } from "satori";

export const brandColors = {
  ink: "#0b0b0c",
  inkRaised: "#141311",
  line: "#26231d",
  gold: "#c9a84c",
  goldBright: "#e8c96a",
  bone: "#edeae2",
  dim: "#a39c8e",
} as const;

const require = createRequire(import.meta.url);

function fontFile(pkg: string, file: string): Promise<Buffer> {
  const root = dirname(require.resolve(`${pkg}/package.json`));
  return readFile(join(root, "files", file));
}

let fontsPromise: Promise<Font[]> | null = null;

function loadFonts(): Promise<Font[]> {
  fontsPromise ??= Promise.all([
    fontFile("@fontsource/fraunces", "fraunces-latin-500-normal.woff"),
    fontFile("@fontsource/fraunces", "fraunces-latin-500-italic.woff"),
    fontFile("@fontsource/inter", "inter-latin-400-normal.woff"),
    fontFile("@fontsource/inter", "inter-latin-600-normal.woff"),
  ]).then(([serif, serifItalic, sans, sansBold]) => [
    { name: "Serif", data: serif, weight: 500, style: "normal" },
    { name: "Serif", data: serifItalic, weight: 500, style: "italic" },
    { name: "Sans", data: sans, weight: 400, style: "normal" },
    { name: "Sans", data: sansBold, weight: 600, style: "normal" },
  ]);
  return fontsPromise;
}

/* nodo minimo compatible con satori, sin depender de react */
type Node = { type: string; props: Record<string, unknown> };

function h(type: string, style: Record<string, unknown>, children?: unknown): Node {
  return { type, props: { style, children } };
}

async function toSvg(node: Node, width: number, height: number): Promise<string> {
  return satori(node as Parameters<typeof satori>[0], { width, height, fonts: await loadFonts() });
}

export function svgToPng(svg: string, width: number): Buffer {
  return new Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng();
}

/** marca: "z" en cursiva de fraunces, dorada, sobre negro calido con un marco fino */
function markNode(size: number, rounded: boolean): Node {
  const inset = size * 0.08;
  return h(
    "div",
    {
      width: size,
      height: size,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      background: brandColors.ink,
      borderRadius: rounded ? size * 0.22 : 0,
    },
    [
      h("div", {
        position: "absolute",
        top: inset,
        left: inset,
        right: inset,
        bottom: inset,
        border: `${Math.max(1, size * 0.018)}px solid ${brandColors.gold}`,
        borderRadius: rounded ? size * 0.16 : size * 0.06,
        opacity: 0.55,
      }),
      h(
        "span",
        {
          fontFamily: "Serif",
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: size * 0.7,
          lineHeight: 1,
          color: brandColors.goldBright,
          marginTop: -size * 0.06,
        },
        "Z",
      ),
    ],
  );
}

/** favicon vectorial (las letras se convierten a trazos, no depende de fuentes) */
export function renderMarkSvg(size = 512, rounded = true): Promise<string> {
  return toSvg(markNode(size, rounded), size, size);
}

/** png cuadrado de la marca, para iconos de app y favicon.ico */
export async function renderMarkPng(size: number, rounded = false): Promise<Buffer> {
  return svgToPng(await renderMarkSvg(512, rounded), size);
}

/** titular con palabras sueltas para que satori pueda mezclar redonda y cursiva */
function headline(parts: { text: string; em?: boolean }[]): Node[] {
  return parts.flatMap((part) =>
    part.text.split(" ").map((word) =>
      h(
        "span",
        {
          marginRight: 20,
          fontStyle: part.em ? "italic" : "normal",
          color: part.em ? brandColors.goldBright : brandColors.bone,
        },
        word,
      ),
    ),
  );
}

/** imagen open graph de 1200 x 630 */
export async function renderOgImage(): Promise<Buffer> {
  const node = h(
    "div",
    {
      // satori usa content-box: el padding se suma al tamaño
      width: 1200 - 72 * 2,
      height: 630 - 64 * 2,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "64px 72px",
      background: brandColors.ink,
      backgroundImage:
        "radial-gradient(circle at 85% 20%, rgba(201,168,76,0.18), rgba(11,11,12,0) 55%)",
      fontFamily: "Sans",
      color: brandColors.bone,
    },
    [
      h("div", { display: "flex", alignItems: "center", gap: 16, fontSize: 24 }, [
        h("div", { width: 36, height: 1, background: brandColors.gold }),
        h("span", { color: brandColors.gold, fontWeight: 600 }, "Zoi Agency"),
      ]),
      h(
        "div",
        {
          display: "flex",
          flexWrap: "wrap",
          fontFamily: "Serif",
          fontWeight: 500,
          fontSize: 74,
          lineHeight: 1.12,
          letterSpacing: -1,
          maxWidth: 980,
        },
        headline([
          { text: "Capta clientes con YouTube," },
          { text: "sin publicidad", em: true },
          { text: "y sin depender de la suerte." },
        ]),
      ),
      h(
        "div",
        {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 22,
          color: brandColors.dim,
        },
        [
          h("span", {}, "Sergio Estellés · Coaches, consultores y agencias"),
          h(
            "div",
            { display: "flex", gap: 6, width: 320 },
            [3, 3, 2, 4].map((grow, i) =>
              h("div", {
                flexGrow: grow,
                height: 5,
                borderRadius: 4,
                background: i === 0 ? brandColors.goldBright : brandColors.line,
              }),
            ),
          ),
        ],
      ),
    ],
  );

  return svgToPng(await toSvg(node, 1200, 630), 1200);
}

/** empaqueta varios png en un .ico (formato con png embebido, admitido por todos los navegadores) */
export function pngsToIco(images: { size: number; data: Buffer }[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });

  return Buffer.concat([header, ...entries, ...images.map((image) => image.data)]);
}
