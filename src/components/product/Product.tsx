import { colors } from "@/theme/colors";
import { Levels, Product as ProductType } from "@/types/product";
import { Image, StyleSheet, View } from "react-native";
import Card from "../card/Card";
import Doticon from "../icons/Doticon";
import CardText from "../text/CardText";
import ProductDailyValues from "./ProductDailyValues";
import ProductNutrition from "./ProductNutrition";

type ProductProps = {
    isMainProduct?: boolean;
    product: ProductType;
    expandedToggleable: boolean;
};

const NutrientColors = {
    low: colors.green,
    moderate: colors.orange,
    high: colors.red,
};

function NutrientLine({ title, text }: { title: string; text: Levels }) {
    return (
        <View style={{ marginBottom: 2, flexDirection: "row" }}>
            <Doticon style={{ marginTop: 4, marginRight: 4 }} color={NutrientColors[text]} />
            <CardText>
                {title} {text}
            </CardText>
        </View>
    );
}

export default function Product({ product, expandedToggleable, isMainProduct }: ProductProps) {
    const expandedContent = (
        <View>
            <ProductDailyValues nutriments={product.nutriments} />
            <ProductNutrition product={product} />
        </View>
    );
    return (
        <Card
            title={product.name}
            expandedToggleable={expandedToggleable}
            expandedContent={expandedContent}
        >
            <View style={styles.cardLeft}>
                {!!product?.imageUrl ? (
                    <Image
                        style={{ borderRadius: 15 }}
                        resizeMode="cover"
                        width={100}
                        height={100}
                        source={{ uri: product.imageUrl }}
                    />
                ) : null}
            </View>
            <View style={styles.cardRight}>
                {product.nutrientLevels["saturated-fat"] ? (
                    <NutrientLine
                        title="Saturated fat"
                        text={product.nutrientLevels["saturated-fat"]}
                    />
                ) : null}
                {product.nutrientLevels.fat ? (
                    <NutrientLine title="Fats" text={product.nutrientLevels.fat} />
                ) : null}
                {product.nutrientLevels.sugars ? (
                    <NutrientLine title="Sugars" text={product.nutrientLevels.sugars} />
                ) : null}
                {product.nutrientLevels.salt ? (
                    <NutrientLine title="Salt" text={product.nutrientLevels.salt} />
                ) : null}
            </View>
        </Card>
    );
}

const styles = StyleSheet.create({
    cardLeft: {
        width: "40%",
    },
    cardRight: {
        width: "60%",
        marginTop: 4,
    },
    cardLine: {
        flexDirection: "row",
        marginTop: 4,
    },
    cardText: {
        wordWrap: "wrap",
        marginLeft: 3,
    },
});
