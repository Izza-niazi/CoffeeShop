import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";

const PIXEL = 10;
const TILE_WIDTH_BLOCKS = 14; // each GroundTile is 14 blocks wide
const TILE_WIDTH_PX = TILE_WIDTH_BLOCKS * PIXEL;
const SCREEN_WIDTH = Dimensions.get("window").width;
const NUM_TILES = Math.ceil(SCREEN_WIDTH / TILE_WIDTH_PX);

const COLORS = {
  LG: "#7FD76B",
  DG: "#1F3A2D",
  MG: "#3A6246",
  BG: "#0F2A21",
  T: "transparent",
};

const groundTile = [
  ["BG"],

  [
    "LG",
    "LG",
    "LG",
    "MG",
    "LG",
    "LG",
    "LG",
    "LG",
    "MG",
    "LG",
    "LG",
    "LG",
    "LG",
    "MG",
  ],

  [
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
  ],
  [
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
  ],
  [
    "LG",
    "LG",
    "LG",
    "MG",
    "LG",
    "LG",
    "LG",
    "LG",
    "MG",
    "LG",
    "LG",
    "LG",
    "LG",
    "MG",
  ],
  [
    "MG",
    "MG",
    "MG",
    "MG",
    "MG",
    "MG",
    "MG",
    "MG",
    "MG",
    "MG",
    "MG",
    "MG",
    "MG",
    "MG",
  ],

  ["DG", "DG", "DG", "DG", "DG", "DG", "DG", "DG", "DG", "DG", "DG", "DG"],

  [
    "MG",
    "DG",
    "MG",
    "DG",
    "MG",
    "MG",
    "DG",
    "MG",
    "DG",
    "MG",
    "DG",
    "MG",
    "DG",
    "MG",
  ],
  [
    "DG",
    "BG",
    "DG",
    "BG",
    "BG",
    "DG",
    "BG",
    "BG",
    "DG",
    "BG",
    "BG",
    "DG",
    "BG",
    "BG",
  ],
  [
    "BG",
    "DG",
    "BG",
    "DG",
    "BG",
    "BG",
    "DG",
    "BG",
    "BG",
    "DG",
    "BG",
    "BG",
    "DG",
    "BG",
  ],
  [
    "DG",
    "BG",
    "DG",
    "BG",
    "DG",
    "BG",
    "BG",
    "DG",
    "BG",
    "BG",
    "DG",
    "BG",
    "BG",
    "BG",
  ],
  [
    "BG",
    "DG",
    "BG",
    "DG",
    "BG",
    "DG",
    "BG",
    "BG",
    "DG",
    "BG",
    "BG",
    "DG",
    "BG",
    "DG",
  ],
  [
    "DG",
    "BG",
    "DG",
    "BG",
    "DG",
    "BG",
    "DG",
    "BG",
    "BG",
    "DG",
    "BG",
    "BG",
    "DG",
    "BG",
  ],
  [
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
  ],
  [
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
  ],
  [
    "BG",
    "BG",
    "BG",
    "BG",
    "DG",
    "DG",
    "DG",
    "DG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
  ],
  [
    "BG",
    "BG",
    "BG",
    "BG",
    "DG",
    "MG",
    "MG",
    "DG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
  ],
  [
    "BG",
    "BG",
    "BG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "BG",
    "BG",
    "BG",
    "BG",
    "BG",
  ],
];

const Pixel = ({ color }: { color: string }) => (
  <View
    style={{
      width: PIXEL,
      height: PIXEL,
      backgroundColor: color,
    }}
  />
);

const PixelRow = ({ row }: { row: string[] }) => (
  <View style={{ flexDirection: "row" }}>
    {row.map((code, i) => (
      <Pixel key={i} color={COLORS[code]} />
    ))}
  </View>
);

const GroundTile = () => (
  <View style={{ flexDirection: "column" }}>
    {groundTile.map((row, i) => (
      <PixelRow key={i} row={row} />
    ))}
  </View>
);

const Ground = () => (
  <View style={styles.groundRow}>
    {Array.from({ length: NUM_TILES }).map((_, i) => (
      <GroundTile key={i} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  groundRow: {
    flexDirection: "row",
    backgroundColor: COLORS.BG,
  },
});

export default Ground;
