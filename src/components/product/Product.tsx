import { colors } from "@/theme/colors";
import { Levels, Product as ProductType } from "@/types/product";
import { Image, StyleSheet, View, ViewProps } from "react-native";
import Card from "../card/Card";
import CancelIcon from "../icons/CancelIcon";
import CheckIcon from "../icons/CheckIcon";
import Doticon from "../icons/Doticon";
import CardText from "../text/CardText";

type ProductProps = {
    isMainProduct?: boolean;
    product: ProductType;
    expandedToggleable: boolean;
};

type AllergenLineProps = ViewProps & {
    includes: boolean;
    text: string;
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

function AllergenLine({ includes, text }: AllergenLineProps) {
    return (
        <View style={styles.cardLine}>
            {includes ? <CheckIcon /> : <CancelIcon />}
            <CardText style={styles.cardText} variant="body">
                {text}
            </CardText>
        </View>
    );
}

export default function Product({ product, expandedToggleable, isMainProduct }: ProductProps) {
    const expandedContent = (
        <View style={{ marginTop: 12 }}>
            <CardText style={{ marginLeft: 6 }} variant="subtitle">
                Allergens
            </CardText>
            <CardText variant="body" style={{ marginTop: 4, marginLeft: 12, fontWeight: 600 }}>
                Gluten
            </CardText>
            <View style={{ marginLeft: 18 }}>
                {!!product?.labels ? (
                    <AllergenLine
                        includes={product.labels.includes("en:no-gluten")}
                        text="Labeled as Gluten Free"
                    />
                ) : null}
                {!!product?.allergens ? (
                    <AllergenLine
                        includes={!product.allergens.includes("en:gluten")}
                        text="Gluten not listed as allergen"
                    />
                ) : null}
                {!!product?.traces ? (
                    <AllergenLine
                        includes={!product.traces.includes("en:gluten")}
                        text="No Gluten Traces Contamination"
                    />
                ) : null}
            </View>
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
