import React from "react";
import { StyleSheet, View } from "react-native";

const PIXEL = 10;

const COLORS = {
  LG: "#7FD76B",
  DG: "#1F3A2D",
  MG: "#3A6246",
  BG: "#0F2A21",
  T: "transparent",
};

const hurdleTile = [
  ["LG", "LG", "LG", "LG", "LG", "LG", "LG", "LG"],
  ["DG", "BG", "DG", "BG", "DG", "BG", "DG", "BG"],
  ["BG", "DG", "BG", "DG", "BG", "DG", "BG", "DG"],
  ["DG", "BG", "DG", "BG", "DG", "BG", "DG", "BG"],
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

const Hurdle = () => (
  <View style={styles.wrapper}>
    {hurdleTile.map((row, i) => (
      <PixelRow key={i} row={row} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "column",
  },
});

export default Hurdle;
