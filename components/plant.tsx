import React from "react";
import { StyleSheet, View } from "react-native";

const Pixel = ({ color }: { color: string }) => (
  <View style={[styles.pixel, { backgroundColor: color }]} />
);

const Plant = () => {
  const pixelGrid: string[][] = [
    // Leaves (Top 6 rows)
    [
      "transparent",
      "transparent",
      "transparent",
      "transparent",
      "#006400",
      "#228B22",
      "#006400",
      "transparent",
      "transparent",
      "transparent",
    ],
    [
      "transparent",
      "transparent",
      "transparent",
      "#228B22",
      "#ADFF2F",
      "#ADFF2F",
      "#228B22",
      "#006400",
      "transparent",
      "transparent",
    ],
    [
      "transparent",
      "transparent",
      "#228B22",
      "#ADFF2F",
      "#ADFF2F",
      "#ADFF2F",
      "#ADFF2F",
      "#228B22",
      "#006400",
      "transparent",
    ],
    [
      "transparent",
      "#006400",
      "#ADFF2F",
      "#ADFF2F",
      "#ADFF2F",

      "#ADFF2F",
      "#ADFF2F",
      "#ADFF2F",
      "#228B22",
      "#006400",
    ],

    [
      "transparent",
      "transparent",
      "#228B22",
      "#ADFF2F",
      "#ADFF2F",
      "#ADFF2F",
      "#ADFF2F",
      "#228B22",
      "#006400",
      "transparent",
    ],
    [
      "transparent",
      "transparent",
      "transparent",
      "#228B22",
      "#ADFF2F",
      "#ADFF2F",
      "#228B22",
      "#006400",
      "transparent",
      "transparent",
    ],

    // Leaves (Top 6 rows)
    [
      "transparent",
      "transparent",
      "transparent",
      "transparent",
      "#006400",
      "#228B22",
      "#006400",
      "transparent",
      "transparent",
      "transparent",
    ],

    // Pot Rim (wide and flat)
    [
      "transparent",
      "transparent",
      "#8B4513",
      "#8B4513",
      "#8B4513",
      "#8B4513",
      "#8B4513",
      "#8B4513",

      "#8B4513",

      "transparent",
    ],

    // Pot Body (rounded and tapered)
    [
      "transparent",
      "#transparent",
      "#D2691E",
      "#A0522D",
      "#A0522D",
      "#A0522D",
      "#A0522D",
      "#A0522D",

      "#D2691E",
      "#transparent",
    ],
    [
      "#transparent",
      "#transparent",
      "#transparent",
      "#A0522D",
      "#A0522D",
      "#A0522D",
      "#A0522D",
      "#A0522D",

      "#transparent",
      "#transparent",
    ],
    [
      "#transparent",
      "#transparent",
      "#transparent",
      "#A0522D",
      "#A0522D",
      "#A0522D",
      "#A0522D",
      "#A0522D",
      "#transparent",
      "#transparent",
    ],
  ];

  return (
    <View style={styles.container}>
      {pixelGrid.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((color, colIndex) => (
            <Pixel
              key={colIndex}
              color={color === "transparent" ? "transparent" : color}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

export default Plant;

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
  },
  pixel: {
    width: 6,
    height: 6,
  },
});
