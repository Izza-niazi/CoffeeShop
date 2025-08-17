// components/Sky.tsx
import React from "react";
import { Dimensions, View } from "react-native";

const { height, width } = Dimensions.get("window");
const PIXEL_SIZE = 11;

const COLORS = {
  SB: "#87CEEB",
};

const rows = Math.ceil(height / PIXEL_SIZE);
const cols = Math.ceil(width / PIXEL_SIZE);

const generateSky = () => {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => "SB")
  );
};

const skyData = generateSky();

const Pixel = ({ color }: { color: string }) => (
  <View
    style={{
      width: PIXEL_SIZE,
      height: PIXEL_SIZE,
      backgroundColor: COLORS[color],
    }}
  />
);

const PixelRow = ({ row }: { row: string[] }) => (
  <View style={{ flexDirection: "row" }}>
    {row.map((code, idx) => (
      <Pixel key={idx} color={code} />
    ))}
  </View>
);

const Sky = () => (
  <View style={{ position: "absolute", top: 0, left: 0 }}>
    {skyData.map((row, idx) => (
      <PixelRow key={idx} row={row} />
    ))}
  </View>
);

export default Sky;
