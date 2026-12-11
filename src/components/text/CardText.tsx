import { colors } from "@/theme/colors";
import { StyleSheet, Text, TextProps } from "react-native";

type CardTextProps = TextProps & {
    variant?: "title" | "body" | "subtitle";
};

export default function CardText({ variant = "body", children, style }: CardTextProps) {
    return <Text style={[styles[variant], style]}>{children}</Text>;
}

const styles = StyleSheet.create({
    body: {
        color: colors.fontColor,
        fontSize: 12,
        fontWeight: 500,
    },
    title: {
        color: colors.fontColor,
        fontSize: 16,
        fontWeight: 600,
    },
    subtitle: {
        color: colors.fontColor,
        fontSize: 14,
        fontWeight: 500,
    },
});
