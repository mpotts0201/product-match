import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

export default function Doticon({ color, style }: { color: string; style?: StyleProp<ViewStyle> }) {
    return <View style={[{ backgroundColor: color }, styles.dot, style]} />;
}

const styles = StyleSheet.create({
    dot: {
        width: 8,
        height: 8,
        borderRadius: 50,
    },
});
