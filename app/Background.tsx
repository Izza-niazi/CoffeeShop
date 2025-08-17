import ForestBackground from "@/components/Forest";
import GroundTile from "@/components/Ground";

import { ScrollView, StyleSheet } from "react-native";

export default function Background() {
  return (
    <ScrollView style={styles.container}>
      <ForestBackground />

      <GroundTile />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "black",
  },

  componentcontainer: {
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-evenly",
    gap: 10,
  },
  text: {
    fontSize: 20,
    color: "red",
  },
});
