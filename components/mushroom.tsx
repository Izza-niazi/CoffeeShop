import React from "react";
import { StyleSheet, View } from "react-native";

const Pixel = ({ color }: { color: string }) => (
  <View style={[styles.pixel, { backgroundColor: color }]} />
);

const Mushroom = () => {
  // Colors used in the mushroom
  const R = "#e53935"; // Red cap
  const DR = "#c62828"; // Dark red for shading
  const W = "#f5f5f5"; // White dots
  const B = "transparent"; // Background (transparent)
  const T1 = "#d7ccc8"; // Top of stalk
  const T2 = "#bcaaa4"; // Bottom of stalk

  // 10x10 grid that forms the mushroom
  const pixelGrid: string[][] = [
    [B, B, B, W, R, R, W, B, B, B],
    [B, B, R, R, R, R, R, R, B, B],
    [B, R, R, W, DR, DR, W, R, R, B],
    [R, DR, DR, DR, DR, DR, DR, DR, DR, R],
    [B, B, B, B, T1, T1, B, B, B, B],
    [B, B, B, B, T2, T2, B, B, B, B],
    [B, B, B, B, T2, T2, B, B, B, B],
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

export default Mushroom;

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
