import { formatTag } from "@/lib/alternativesFilter";
import { colors } from "@/theme/colors";
import { AllergenKeys, LabelKeys, Product } from "@/types/product";
import { StyleSheet, View } from "react-native";
import Doticon from "../icons/Doticon";
import CardText from "../text/CardText";

type ProductNutritionProps = {
    product: Product;
    compareTo?: Product;
};

type NoneListed = "none listed";

function LineSeparator() {
    return (
        <View
            style={{
                width: 1,
                height: "90%",
                backgroundColor: colors.fontColor,
                borderRadius: 5,
                marginHorizontal: 8,
                alignSelf: "center",
            }}
        />
    );
}

function Line({ tag }: { tag: AllergenKeys | LabelKeys | NoneListed }) {
    return (
        <View style={{ flexDirection: "row", marginTop: 4 }}>
            <Doticon
                style={{ marginTop: 6, marginRight: 4, width: 4, height: 4 }}
                color={colors.fontColor}
            />
            <CardText>{formatTag(tag)}</CardText>
        </View>
    );
}

export default function ProductNutrition({ product }: ProductNutritionProps) {
    function renderLines(tags: AllergenKeys[] | LabelKeys[]) {
        if (tags.length) {
            return tags.map((tag: AllergenKeys | LabelKeys) => <Line key={tag} tag={tag} />);
        }
        return <Line tag="none listed" />;
    }
    return (
        <View style={styles.container}>
            <CardText variant="subtitle">Nutrition</CardText>
            <View style={styles.allergenSection}>
                <View style={styles.allergenColumn}>
                    <CardText variant="body" style={{ fontWeight: 600 }}>
                        Allergens
                    </CardText>
                    <View style={styles.allergenList}>{renderLines(product.allergens)}</View>
                </View>
                <LineSeparator />
                <View style={styles.allergenColumn}>
                    <CardText variant="body" style={{ fontWeight: 600 }}>
                        Traces
                    </CardText>
                    <View style={styles.allergenList}>{renderLines(product.traces)}</View>
                </View>
                <LineSeparator />
                <View style={styles.allergenColumn}>
                    <CardText variant="body" style={{ fontWeight: 600 }}>
                        Labels
                    </CardText>
                    <View style={styles.allergenList}>{renderLines(product.labels)}</View>
                </View>
            </View>
            <CardText style={{ fontSize: 10, marginTop: 24 }}>
                DISCLAIMER: All product information is community driven and sourced and may contain
                errors. Always verify allergen and nutritional information personally.
            </CardText>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 12,
    },
    allergenSection: {
        marginLeft: 6,
        marginTop: 8,
        flexDirection: "row",
        justifyContent: "space-evenly",
    },
    allergenList: {
        marginLeft: 4,
    },
    allergenColumn: {
        width: "30%",
    },
});
