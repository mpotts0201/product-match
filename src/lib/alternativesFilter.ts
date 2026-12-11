import { AllergenKeys, Product } from "@/types/product";

export const GENERIC_TAGS = new Set([
    "cereal",
    "flour",
    "cereal-flour",
    "starch",
    "added-sugar",
    "disaccharide",
    "oil-and-fat",
    "vegetable-oil-and-fat",
    "vitamins",
    "minerals",
    "ingredients",
    "water",
    "salt",
    "flavoring",
    "flavouring",
    "sugar",
]);

export const ALLERGEN_BLACKLIST = new Set(["en:none"]);

export function alternativesFilter(product: Product, alts: Product[]) {
    // dedupe by barcode
    // require name and photo
    const seenBarcodes = new Set<string>([product.code]);
    const dedupedCleanAlts = alts.filter((alt: Product) => {
        if (!seenBarcodes.has(alt.code) && alt.name && alt.imageUrl) {
            seenBarcodes.add(alt.code);
            return true;
        }
        return false;
    });

    // drop same brand
    const productBrands = new Set<string>();
    (product.brandTags ?? []).forEach((brand: string) => {
        productBrands.add(normalizeTag(brand));
    });

    const dedupedByBrand = dedupedCleanAlts.filter((alt) => {
        const hasSameBrand = (alt.brandTags ?? []).reduce((acc: boolean, brand: string) => {
            if (productBrands.has(normalizeTag(brand))) {
                return true;
            }
            return acc;
        }, false);

        return !hasSameBrand;
    });

    return dedupedByBrand;
}

export function normalizeTag(tag: string): string {
    return tag
        .replace(/^[a-z]{2}:/, "")
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-");
}

export function formatTag(tag: string) {
    return tag.split(":").pop();
}

export function normalizeIngredientTags(tags: string[]) {
    return tags.map((tag: string) => normalizeTag(tag));
}

export function filterGenericTags(tags: string[]) {
    return tags.filter((ing) => !GENERIC_TAGS.has(ing));
}

export function filterAllergens(tags: AllergenKeys[]) {
    return tags.filter((tag) => !ALLERGEN_BLACKLIST.has(tag));
}
