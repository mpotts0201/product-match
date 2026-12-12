import { Nutriments, Product } from "@/types/product";
import { View } from "react-native";
import CardText from "../text/CardText";

type DailyValuesSectionProps = {
    nutriments: Nutriments;
    compareTo?: Product;
};

function Line({}) {
    // CardText with styles
}

export default function ProductDailyValues({ nutriments, compareTo }: DailyValuesSectionProps) {
    return (
        <View>
            <CardText variant="subtitle" style={{ textDecorationLine: "underline" }}>
                Estimated Daily Values Per 100g
            </CardText>
            <View>
                <CardText>Calories: {nutriments.calories100g?.toFixed(0) ?? "not listed"}</CardText>
                <CardText>Carbohydrates: {nutriments.carbohydrates100g?.toFixed()}</CardText>
                <CardText>Sugars: {nutriments.sugars100g}</CardText>
                <CardText>Added Sugars: {nutriments.addedSugars100g}</CardText>
                <CardText>Fiber: {nutriments.fiber100g}</CardText>
                <CardText>Fat: {nutriments.fat100g}</CardText>
                <CardText>Saturated Fat: {nutriments.satFat100g}</CardText>
                <CardText>Monounsaturated Fat: {nutriments.monounsatFat100g}</CardText>
                <CardText>Polyunsaturated Fat: {nutriments.polyunsatFat100g}</CardText>
                <CardText>Trans Fat: {nutriments.transFat100g}</CardText>
                <CardText>Protein: {nutriments.protein100g}</CardText>
                <CardText>Salt: {nutriments.salt100g}</CardText>
                <CardText>Sodium: {nutriments.sodium100g}</CardText>
                <CardText>Cholesterol: {nutriments.cholesterol100g}</CardText>
                <CardText>Calcium: {nutriments.calcium100g}</CardText>
                <CardText>Iron: {nutriments.iron100g}</CardText>
                <CardText>Potassium: {nutriments.potassium100g}</CardText>
                <CardText>Vitamin D: {nutriments.vitaminD100g}</CardText>
            </View>
        </View>
    );
}
