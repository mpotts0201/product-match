export type Levels = "low" | "moderate" | "high";
export type NutrientLevels = {
    fat?: Levels;
    "saturated-fat"?: Levels;
    sugars?: Levels;
    salt?: Levels;
};

export type LabelKeys =
    | "en:no-gluten"
    | "en:certified-gluten-free"
    | "en:organic"
    | "en:usda-organic"
    | "en:eu-organic"
    | "en:canada-organic"
    | "en:vegan"
    | "en:vegetarian"
    | "en:no-gmos"
    | "en:non-gmo-project"
    | "en:kosher"
    | "en:orthodox-union-kosher"
    | "en:fair-trade"
    | "en:fairtrade-international"
    | "en:no-artificial-flavors"
    | "en:no-preservatives";

export type AllergenKeys =
    | "en:gluten"
    | "en:milk"
    | "en:soybeans"
    | "en:nuts"
    | "en:eggs"
    | "en:peanuts"
    | "en:sesame-seeds"
    | "en:celery"
    | "en:mustard"
    | "en:sulphur-dioxide-and-sulphites"
    | "en:lupin"
    | "en:fish"
    | "en:crustaceans"
    | "en:molluscs";

// src/types/product.ts
export type Product = {
    code: string;
    name: string;
    brand?: string;
    brandTags: string[]; // for filtering out the same brand
    quantity?: string;
    imageUrl?: string;
    ingredientTags: string[];
    allergens: AllergenKeys[];
    labels: LabelKeys[];
    category?: string; // for the alternatives search
    traces: AllergenKeys[];
    nutrientLevels: NutrientLevels;
};
