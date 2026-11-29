import { readFile } from "node:fs/promises";
import path from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";

const ROOT = process.cwd();
const asset = (...parts) => path.join(ROOT, "src", "assets", ...parts);

const h = (type, props = {}, ...children) => ({
  type,
  props: { ...props, children },
});

const colors = {
  chalk: "#f8f9fa",
  red: "#c51e25",
  blue: "#0f1e36",
  brown: "#8c5230",
  yellow: "#fbde74",
  ink: "#1a1a1a",
  terminal: "#14171c",
  terminalBar: "#1a1e24",
};

const font = async (file, name, weight) => {
  const buffer = await readFile(asset("fonts", ...file));
  return {
    name,
    weight,
    style: "normal",
    data: buffer.buffer.slice(
      buffer.byteOffset,
      buffer.byteOffset + buffer.byteLength,
    ),
  };
};

const fonts = await Promise.all([
  font(["cinzel", "Cinzel-Black.ttf"], "Cinzel", 900),
  font(["cinzel", "Cinzel-Bold.ttf"], "Cinzel", 700),
  font(
    ["plus-jakarta-sans", "PlusJakartaSans-Regular.ttf"],
    "PlusJakartaSans",
    400,
  ),
  font(
    ["plus-jakarta-sans", "PlusJakartaSans-SemiBold.ttf"],
    "PlusJakartaSans",
    600,
  ),
  font(["jet-brains-mono", "JetBrainsMono-Medium.ttf"], "JetBrainsMono", 500),
]);

const photoBuffer = await sharp(await readFile(asset("argie-mashle-avatar-working.avif")))
  .rotate()
  .resize(940, 800, { fit: "cover", position: "centre" })
  .jpeg({ quality: 92 })
  .toBuffer();
const photoSrc = `data:image/jpeg;base64,${photoBuffer.toString("base64")}`;

const triangle = (side) => ({
  width: 0,
  height: 0,
  borderTopWidth: 14,
  borderBottomWidth: 14,
  [side === "left" ? "borderLeftWidth" : "borderRightWidth"]: 20,
  borderTopStyle: "solid",
  borderBottomStyle: "solid",
  [side === "left" ? "borderLeftStyle" : "borderRightStyle"]: "solid",
  borderTopColor: "transparent",
  borderBottomColor: "transparent",
  [side === "left" ? "borderLeftColor" : "borderRightColor"]: colors.red,
});

const dot = (color) => ({
  width: 12,
  height: 12,
  borderRadius: "50%",
  backgroundColor: color,
});

const shape = {
  position: "absolute",
  display: "flex",
};

const tree = h(
  "div",
  {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      backgroundColor: colors.chalk,
      padding: "64px 72px",
      boxSizing: "border-box",
      fontFamily: "PlusJakartaSans",
    },
  },
  h(
    "div",
    {
      style: {
        width: 552,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingRight: 40,
        boxSizing: "border-box",
      },
    },
    h(
      "div",
      { style: { display: "flex", alignItems: "center", gap: 12 } },
      h("div", { style: triangle("left") }),
      h(
        "div",
        {
          style: {
            fontFamily: "Cinzel",
            fontWeight: 700,
            fontSize: 40,
            color: colors.red,
            lineHeight: 1.3,
          },
        },
        "Argie Rincón",
      ),
      h("div", { style: triangle("right") }),
    ),
    h(
      "div",
      {
        style: {
          marginTop: 32,
          fontFamily: "Cinzel",
          fontWeight: 900,
          fontSize: 62,
          lineHeight: 1.14,
          color: colors.blue,
          textTransform: "uppercase",
          letterSpacing: "-0.5px",
        },
      },
      "Full Stack Java Developer",
    ),
    h(
      "div",
      {
        style: {
          marginTop: 30,
          width: 480,
          fontSize: 22,
          lineHeight: 1.5,
          color: colors.ink,
        },
      },
      "Convierto ideas en productos digitales listos para producción, uniendo diseño funcional con desarrollo escalable.",
    ),
  ),
  h(
    "div",
    {
      style: {
        position: "relative",
        width: 504,
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      },
    },
    h("div", {
      style: {
        ...shape,
        left: 0,
        top: 24,
        width: 140,
        height: 50,
        backgroundColor: colors.brown,
      },
    }),
    h("div", {
      style: {
        ...shape,
        left: 150,
        top: 24,
        width: 72,
        height: 72,
        borderRadius: "50%",
        backgroundColor: colors.yellow,
      },
    }),
    h("div", {
      style: {
        ...shape,
        right: 0,
        top: 150,
        width: 130,
        height: 130,
        borderRadius: "50%",
        backgroundColor: colors.red,
      },
    }),
    h("div", {
      style: {
        ...shape,
        left: 0,
        bottom: 48,
        width: 110,
        height: 50,
        backgroundColor: colors.red,
      },
    }),
    h(
      "div",
      {
        style: {
          ...shape,
          left: 178,
          bottom: 0,
          width: 190,
          height: 84,
          overflow: "hidden",
          backgroundColor: colors.yellow,
        },
      },
      h("div", {
        style: {
          position: "absolute",
          left: 25,
          bottom: -76,
          width: 140,
          height: 140,
          borderRadius: "50%",
          backgroundColor: colors.blue,
        },
      }),
    ),
    h("div", {
      style: {
        ...shape,
        right: 8,
        bottom: 16,
        width: 72,
        height: 72,
        borderRadius: "50%",
        backgroundColor: colors.brown,
      },
    }),
    h(
      "div",
      {
        style: {
          position: "relative",
          display: "flex",
          flexDirection: "column",
          width: 440,
          height: 430,
          marginLeft: 36,
          borderWidth: 2,
          borderStyle: "solid",
          borderColor: colors.blue,
          borderTopLeftWidth: 0,
          borderBottomLeftWidth: 0,
          borderTopRightRadius: 24,
          borderBottomRightRadius: 24,
          overflow: "hidden",
          backgroundColor: colors.terminal,
        },
      },
      h(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 8,
            paddingLeft: 16,
            paddingRight: 16,
            height: 48,
            flexShrink: 0,
            borderBottomWidth: 1,
            borderBottomStyle: "solid",
            borderBottomColor: "rgba(248,249,250,0.1)",
            backgroundColor: colors.terminalBar,
          },
        },
        h("div", { style: dot("#ff5f56") }),
        h("div", { style: dot("#ffbd2e") }),
        h("div", { style: dot("#27c93f") }),
        h(
          "div",
          {
            style: {
              marginLeft: "auto",
              fontFamily: "JetBrainsMono",
              fontWeight: 500,
              fontSize: 15,
              color: "rgba(255,253,254,0.75)",
            },
          },
          "Full Stack Argie Agent",
        ),
      ),
      h("img", {
        src: photoSrc,
        style: {
          width: "100%",
          height: "100%",
          objectFit: "cover",
        },
      }),
    ),
  ),
);

const svg = await satori(tree, { width: 1200, height: 630, fonts });
const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } })
  .render()
  .asPng();
const output = path.join(ROOT, "public", "og-image.jpg");
await sharp(png).jpeg({ quality: 92, mozjpeg: true }).toFile(output);
console.log(`OG image generada: ${path.relative(ROOT, output)}`);
