import { filterAllergens, normalizeIngredientTags } from "@/lib/alternativesFilter";
import { Nutriments, Product } from "@/types/product";

export function nutrimentMapper(raw: any): Nutriments {
    // raw: product.nutriments obj
    return {
        addedSugars100g: raw["added-sugars_100g"],
        carbohydrates100g: raw.carbohydrates_100g,
        calories100g: raw["energy-kcal_100g"],
        fat100g: raw.fat_100g,
        monounsatFat100g: raw["monounsaturated-fat_100g"],
        transFat100g: raw["trans-fat_100g"],
        fiber100g: raw.fiber_100g,
        polyunsatFat100g: raw["polyunsaturated-fat_100g"],
        protein100g: raw.proteins_100g,
        salt100g: raw.salt_100g,
        satFat100g: raw["saturated-fat_100g"],
        sugars100g: raw.sugars_100g,
        calcium100g: raw.calcium_100g,
        iron100g: raw.iron_100g,
        potassium100g: raw.potassium_100g,
        sodium100g: raw.sodium_100g,
        vitaminD100g: raw["vitamin-d_100g"],
        cholesterol100g: raw.cholesterol_100g,
    };
}

export function mapBarcodeProduct(raw: any): Product {
    return {
        code: raw.code,
        name: raw.product_name ?? "Unknown product",
        brand: raw.brands?.split(",")[0]?.trim(),
        brandTags: raw.brands_tags ?? [],
        ingredientTags: normalizeIngredientTags(raw.ingredients_tags ?? []),
        allergens: filterAllergens(raw.allergens_tags ?? []),
        labels: raw.labels_tags ?? [],
        imageUrl: raw.image_front_small_url,
        quantity: raw.quantity,
        category: raw.compared_to_category,
        traces: raw.traces_tags ?? [],
        nutrientLevels: raw.nutrient_levels ?? {},
        nutriments: nutrimentMapper(raw.nutriments ?? {}),
    };
}

export function mapSearchHit(raw: any): Product {
    return {
        code: raw.code,
        name: raw.product_name ?? "Unknown product",
        brand: Array.isArray(raw.brands) ? raw.brands[0] : raw.brands,
        brandTags: raw.brands ?? [],
        ingredientTags: normalizeIngredientTags(raw.ingredients_tags ?? []),
        allergens: filterAllergens(raw.allergens ?? []),
        labels: raw.labels ?? [],
        imageUrl: raw.image_front_small_url,
        quantity: raw.quantity,
        category: undefined, // only needed for the scanned product
        traces: raw.traces ?? [],
        nutrientLevels: raw.nutrient_levels ?? {},
        nutriments: nutrimentMapper(raw.nutriments ?? {}),
    };
}
