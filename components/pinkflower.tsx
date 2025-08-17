import React from "react";
import { StyleSheet, View } from "react-native";

const Pixel = ({ color }: { color: string }) => (
  <View style={[styles.pixel, { backgroundColor: color }]} />
);

const Flower = () => {
  // Colors
  const P1 = "#ffc1e3"; // Light pink
  const P2 = "#ff8ab4"; // Deeper pink
  const G1 = "#2e7d32"; // Dark green
  const G2 = "#4caf50"; // Medium green
  const G3 = "#81c784"; // Light green
  const T = "transparent";

  const pixelGrid: string[][] = [
    [T, T, P1, P2, P1, T, T],
    [T, P1, P2, P2, P2, P1, T],
    [T, T, P1, P2, P1, T, T],
    [T, T, T, P1, T, T, T],
    [G1, T, T, G3, T, T, G1],
    [G1, G2, T, G3, T, G2, G1],
    [G1, G2, G1, G2, G1, G2, G1],
    [T, G2, G2, G1, G2, G2, T],
    [T, T, G2, G1, G2, T, T],
    [T, T, T, G1, G2, T, T],
    [T, T, T, G1, T, T, T],
  ];

  return (
    <View style={styles.container}>
      {pixelGrid.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((color, colIndex) => (
            <Pixel key={colIndex} color={color} />
          ))}
        </View>
      ))}
    </View>
  );
};

export default Flower;

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
  },
  row: {
    flexDirection: "row",
  },
  pixel: {
    width: 6,
    height: 6,
  },
});
