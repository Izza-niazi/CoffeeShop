import React from "react";
import { View } from "react-native";

const PIXEL_SIZE = 5;

const colors = {
  Y: "#b6a1c5ff", // Yellow (Hat)
  B: "#030303", // Black (Boot outline)
  R: "#7A4F2A", // Brown (Hair, Boots)
  DB: "#694424ff", // Brown (Hair, Boots)

  S: "#e4c4a0ff", // Skin
  W: "#FFFFFF", // White (Eye shine)
  O: "#a15985ff", // Olive (Overalls)
  H: "#3e1a30ff", // Olive (Overalls)

  L: "#956a84ff", // Light Yellow (Shirt)
  C: "#7e7188ff", // Yellow (Hat)

  T: "transparent", // Transparent
  G: "#a9a2a2ff",
};

const farmerGirlPixelData = [
  ["T", "T", "T", "T", "T", "T", "Y", "C", "T", "T", "T", "T", "T", "T", "T"],
  ["T", "T", "T", "T", "T", "Y", "Y", "C", "C", "T", "T", "T", "T", "T", "T"],
  ["T", "T", "T", "T", "Y", "Y", "Y", "Y", "C", "C", "T", "T", "T", "T", "T"],
  ["T", "T", "T", "L", "L", "L", "L", "L", "L", "L", "L", "T", "T", "T", "T"],
  ["T", "T", "C", "Y", "Y", "Y", "Y", "Y", "Y", "Y", "C", "T", "T", "T", "T"],
  ["T", "C", "Y", "Y", "Y", "Y", "Y", "Y", "Y", "Y", "Y", "C", "T", "T", "T"],
  ["L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "T", "T"],
  ["T", "T", "R", "R", "R", "R", "R", "R", "R", "R", "R", "R", "R", "T", "T"],
  ["T", "R", "R", "R", "R", "R", "R", "S", "S", "S", "S", "R", "R", "T", "T"],
  ["R", "R", "R", "R", "R", "R", "S", "S", "B", "S", "S", "R", "R", "T", "T"],
  ["T", "DB", "R", "R", "R", "R", "S", "S", "B", "S", "S", "S", "R", "T", "T"],

  ["T", "DB", "R", "R", "S", "R", "S", "S", "S", "S", "S", "S", "R", "T", "T"],
  ["DB", "R", "R", "R", "S", "R", "S", "S", "S", "S", "S", "S", "R", "T", "T"],
  [
    "DB",
    "DB",
    "R",
    "R",
    "R",
    "R",
    "R",
    "S",
    "S",
    "B",
    "S",
    "S",
    "T",
    "T",
    "T",
    "T",
    "T",
  ],
  ["T", "DB", "DB", "R", "R", "T", "S", "S", "S", "S", "T", "T", "T", "T", "T"],
  [
    "DB",
    "DB",
    "DB",
    "R",
    "R",
    "T",
    "T",
    "S",
    "S",
    "T",
    "T",
    "T",
    "T",
    "T",
    "T",
  ],
  [
    "T",
    "DB",
    "DB",
    "DB",
    "R",
    "L",
    "S",
    "S",
    "S",
    "S",
    "L",
    "L",
    "T",
    "T",
    "T",
  ],
  ["T", "T", "R", "L", "L", "L", "L", "S", "S", "L", "L", "L", "L", "T", "T"],
  ["T", "T", "T", "L", "L", "L", "O", "O", "O", "O", "L", "L", "L", "T", "T"],
  ["T", "T", "T", "L", "L", "O", "O", "H", "O", "H", "O", "L", "L", "T", "T"],
  ["T", "T", "T", "S", "S", "O", "O", "H", "H", "H", "O", "S", "S", "T", "T"],
  ["T", "T", "T", "S", "S", "O", "O", "O", "H", "O", "O", "S", "S", "T", "T"],
  ["T", "T", "T", "T", "T", "O", "O", "O", "O", "O", "O", "T", "T", "T", "T"],
  ["T", "T", "T", "T", "T", "L", "L", "T", "T", "L", "L", "T", "T", "T", "T"],
  ["T", "T", "T", "T", "T", "L", "L", "T", "T", "L", "L", "T", "T", "T", "T"],
  ["T", "T", "T", "T", "T", "G", "G", "T", "T", "G", "G", "T", "T", "T", "T"],
  ["T", "T", "T", "T", "T", "H", "H", "T", "T", "H", "H", "T", "T", "T", "T"],
];

const Pixel = ({ color }: { color: string }) => (
  <View
    style={{
      width: PIXEL_SIZE,
      height: PIXEL_SIZE,
      backgroundColor: color,
    }}
  />
);

const PixelRow = ({ row }: { row: string[] }) => (
  <View style={{ flexDirection: "row" }}>
    {row.map((colorCode, i) => (
      <Pixel key={i} color={colors[colorCode]} />
    ))}
  </View>
);

const FarmerGirl = () => (
  <View style={{ flexDirection: "column", alignItems: "center", margin: 20 }}>
    {farmerGirlPixelData.map((row, i) => (
      <PixelRow key={i} row={row} />
    ))}
  </View>
);

export default FarmerGirl;
