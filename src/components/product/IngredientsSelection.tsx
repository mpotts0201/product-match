import CardText from "@/components/text/CardText";
import { filterGenericTags } from "@/lib/alternativesFilter";
import { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

type IngredientsSelectionProps = {
    ingredients: string[];
    selectedIngredients: string[];
    onPress: (selection: string) => void;
};

const sliceLimit = 8;

export default function IngredientsSelection({
    ingredients,
    selectedIngredients,
    onPress,
}: IngredientsSelectionProps) {
    const cleanedTags = filterGenericTags(ingredients);
    const [showAll, setShowAll] = useState<boolean>(false);
    const toggleShowMore = () => {
        setShowAll((s) => !s);
    };

    const renderSelections = () => {
        const filteredData = cleanedTags.filter((ing, i) => {
            if (showAll) return true;
            else if (selectedIngredients.includes(ing)) {
                return true;
            } else if (i >= sliceLimit) {
                return false;
            }
            return true;
        });

        return filteredData.map((ing) => {
            const selected = selectedIngredients.includes(ing);
            return (
                <TouchableOpacity
                    key={ing}
                    style={selected ? styles.ingredientPillSelected : styles.ingredientPillDefault}
                    onPress={() => onPress(ing)}
                >
                    <CardText variant="body" style={selected ? { color: "white" } : {}}>
                        {ing}
                    </CardText>
                </TouchableOpacity>
            );
        });
    };

    return (
        <>
            <View style={styles.titleContainer}>
                <CardText variant="title">Ingredients</CardText>
                {cleanedTags.length > sliceLimit ? (
                    <TouchableOpacity onPress={toggleShowMore}>
                        <CardText variant="subtitle" style={styles.showText}>
                            {showAll ? "Show less" : "Show all"}
                        </CardText>
                    </TouchableOpacity>
                ) : null}
            </View>
            <View style={styles.selectionContainer}>{renderSelections()}</View>
        </>
    );
}

const styles = StyleSheet.create({
    selectionContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBottom: 15,
    },
    titleContainer: {
        flexDirection: "row",
        marginBottom: 15,
        alignItems: "center",
    },
    showText: {
        color: "green",
        marginLeft: 15,
        textDecorationLine: "underline",
    },
    ingredientPillDefault: {
        borderRadius: 15,
        borderWidth: 1,
        borderColor: "grey",
        backgroundColor: "white",
        margin: 2,
        padding: 4,
        paddingHorizontal: 8,
        alignItems: "center",
        justifyContent: "center",
    },
    ingredientPillSelected: {
        borderRadius: 15,
        borderWidth: 1,
        borderColor: "green",
        backgroundColor: "green",
        margin: 2,
        padding: 4,
        paddingHorizontal: 8,
        alignItems: "center",
        justifyContent: "center",
    },
});
