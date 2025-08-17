import React from "react";
import { View } from "react-native";

const PIXEL = 3;

// Define colors
const T = "transparent";
const W = "#ffffff"; // Mug white
const D = "#e0e0e0d3"; // Mug shadow
const B = "#000000"; // Outline
const C1 = "#6e2e1c"; // Dark coffee
const C2 = "#a0522d"; // Mid coffee
const C3 = "#b86b3a"; // Light coffee
const S = "#f9f9f9b3"; // Steam
const P = "#ff8ab4"; // Deeper pink

// Pixel layout (15x14)
const mugPixels = [
  [T, T, T, T, T, T, B, B, B, B, B, T, S, T, T, T],

  [T, T, T, T, T, T, B, B, B, B, B, S, S, T, T, T],

  [T, T, T, T, T, T, B, B, B, S, S, S, T, T, T, T],

  [T, T, T, T, T, T, T, T, S, S, S, S, T, T, T, T],
  [T, T, T, T, T, T, T, T, S, S, T, T, T, T, T, T],
  [T, T, T, T, T, T, B, B, S, B, B, B, B, T, T, T],

  [T, T, T, T, T, T, W, W, W, W, W, W, B, T, T, T],
  [T, T, T, T, T, W, C1, C1, C2, C1, C1, W, T, T, T],
  [T, T, T, T, B, W, C1, C2, C3, C2, C1, W, B, T, T],
  [T, T, B, W, W, W, W, C1, C2, C1, W, W, B, T, T],
  [T, T, B, W, W, B, W, W, W, W, W, W, W, B, T, T, T],
  [T, T, B, W, T, B, W, W, P, W, P, W, W, B, T, T, T],
  [T, T, B, W, T, B, W, W, P, P, P, W, W, B, T, T, T],
  [T, T, B, W, W, B, W, W, W, P, W, W, W, B, T, T, T],
  [T, T, T, T, B, W, W, W, W, W, W, W, W, B, T, T, T, T],
  [T, T, T, T, B, B, D, D, D, D, D, D, B, T, T, T],
  [T, T, T, T, T, B, B, B, B, B, B, B, B, T, T, T],
];

const ExactMugPixelArt = () => {
  return (
    <View style={{ alignItems: "center" }}>
      {mugPixels.map((row, rowIndex) => (
        <View key={rowIndex} style={{ flexDirection: "row" }}>
          {row.map((color, colIndex) => (
            <View
              key={colIndex}
              style={{
                width: PIXEL,
                height: PIXEL,
                backgroundColor: color,
              }}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

export default ExactMugPixelArt;
