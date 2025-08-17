import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";

const PIXEL = 10;
const TILE_WIDTH = 16;
const TILE_HEIGHT = 10;
const TILE_WIDTH_PX = TILE_WIDTH * PIXEL;
const TILE_HEIGHT_PX = TILE_HEIGHT * PIXEL;
const SCREEN_WIDTH = Dimensions.get("window").width;
const NUM_TILES = Math.ceil(SCREEN_WIDTH / TILE_WIDTH_PX) + 1;

const COLORS = {
  LG: "#7FD76B", // Light Green
  DG: "#1F3A2D", // Dark Green
  BR: "#7A4F2A", // Brown
  B: "#030303", // Black
  T: "transparent",
};

const forestTile = [
  [
    "T",
    "T",
    "T",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "T",
    "T",
    "T",
    "T",
    "T",
    "T",
  ],
  [
    "T",
    "T",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "T",
    "T",
    "T",
    "T",
    "T",
  ],
  [
    "T",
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
    "T",
    "T",
    "T",
    "T",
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
    "T",
    "T",
    "T",
  ],
  [
    "LG",
    "LG",
    "LG",
    "B",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "LG",
    "B",
    "LG",
    "LG",
    "T",
    "T",
  ],
  [
    "T",
    "T",
    "T",
    "BR",
    "T",
    "T",
    "T",
    "T",
    "T",
    "T",
    "T",
    "BR",
    "T",
    "T",
    "T",
    "T",
  ],
  [
    "T",
    "T",
    "T",
    "BR",
    "T",
    "T",
    "T",
    "T",
    "T",
    "T",
    "T",
    "BR",
    "T",
    "T",
    "T",
    "T",
  ],
  [
    "T",
    "T",
    "T",
    "BR",
    "T",
    "T",
    "T",
    "T",
    "T",
    "T",
    "T",
    "BR",
    "T",
    "T",
    "T",
    "T",
  ],
  [
    "T",
    "T",
    "T",
    "BR",
    "T",
    "T",
    "T",
    "T",
    "T",
    "T",
    "T",
    "BR",
    "T",
    "T",
    "T",
    "T",
  ],
  [
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
    "DG",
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

const ForestTile = () => (
  <View style={{ flexDirection: "column" }}>
    {forestTile.map((row, i) => (
      <PixelRow key={i} row={row} />
    ))}
  </View>
);

const ForestBackground = () => (
  <View style={styles.container}>
    {Array.from({ length: NUM_TILES }).map((_, i) => (
      <ForestTile key={i} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 80, // Just above the ground
    width: "100%",
    flexDirection: "row",
    zIndex: 0, // Behind character, plants, etc.
  },
});

export default ForestBackground;
