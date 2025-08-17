import React from "react";
import { StyleSheet, View } from "react-native";

const Pixel = ({ color }: { color: string }) => (
  <View style={[styles.pixel, { backgroundColor: color }]} />
);

const BlueFlower = () => {
  // Colors from the image
  const B1 = "#81d4fa"; // Light blue
  const B2 = "#0288d1"; // Deep blue
  const G1 = "#1b5e20"; // Dark green
  const G2 = "#388e3c"; // Medium green
  const G3 = "#66bb6a"; // Light green
  const T = "transparent";

  const pixelGrid: string[][] = [
    [T, T, B1, T, B1, T, T],
    [T, B1, B2, B2, B2, B1, T],
    [T, T, B2, B2, B2, T, T],
    [T, T, T, G1, T, T, T],
    [T, G2, T, G2, T, G2, T],
    [G3, G2, T, G2, T, G2, G3],
    [T, G1, G2, G2, G2, G1, T],
    [T, T, G2, G1, G2, T, T],
    [T, T, G1, G2, G1, T, T],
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

export default BlueFlower;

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
