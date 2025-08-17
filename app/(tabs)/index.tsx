import PinkFlower from "@/components/blueflower";
import CoffeeShop from "@/components/CoffeeShop";
import Ground from "@/components/Ground";
import Hurdle from "@/components/Hurdle";
import Mug from "@/components/Mug";
import Mushroom from "@/components/mushroom";
import BlueFlower from "@/components/pinkflower";
import PixelCharacter from "@/components/PixelCharacter";
import Plant from "@/components/plant";
import Sky from "@/components/sky";
import { useRef } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const GROUND_HEIGHT = 100; // Adjust based on your ground component

export default function HomeScreen() {
  // Static positions for now (we'll add movement later)
  const characterX = useRef(50).current;
  const coffeeShopX = useRef(50).current;

  // Sample static game elements
  const staticElements = [
    { id: 1, Component: Plant, x: 300 },
    { id: 2, Component: Mug, x: 500 },
    { id: 3, Component: Hurdle, x: 700 },
    { id: 4, Component: PinkFlower, x: 900 },
    { id: 5, Component: BlueFlower, x: 1100 },
    { id: 6, Component: Mushroom, x: 1300 },
  ];

  return (
    <View style={styles.container}>
      {/* Background Sky - full screen */}
      <View style={styles.sky}>
        <Sky />
      </View>

      {/* Coffee Shop - positioned at start */}
      <View style={[styles.coffeeShop, { left: coffeeShopX }]}>
        <CoffeeShop />
      </View>

      {/* Game Elements */}
      {staticElements.map((element) => (
        <View
          key={element.id}
          style={[styles.gameElement, { left: element.x }]}
        >
          <element.Component />
        </View>
      ))}

      {/* Character */}
      <View style={[styles.character, { left: characterX }]}>
        <PixelCharacter />
      </View>

      {/* Ground - at bottom */}
      <View style={styles.ground}>
        <Ground />
      </View>

      {/* Score Display */}
      <View style={styles.scoreContainer}>
        <Text style={styles.scoreText}>Score: 0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    overflow: "hidden",
  },
  sky: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  character: {
    position: "absolute",
    bottom: GROUND_HEIGHT + 75, // 20px above ground
    width: 50, // Adjust based on your character size
    height: 80, // Adjust based on your character size
  },
  coffeeShop: {
    position: "absolute",
    width: 150,
    height: 120,
    bottom: GROUND_HEIGHT + 220, // 20px above ground
  },
  gameElement: {
    position: "absolute",
    width: 40, // Adjust based on your element sizes
    height: 40, // Adjust based on your element sizes
    bottom: GROUND_HEIGHT + 20, // 20px above ground
  },
  ground: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: GROUND_HEIGHT,
  },
  scoreContainer: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 10,
    borderRadius: 5,
  },
  scoreText: {
    color: "white",
    fontSize: 20,
  },
});
