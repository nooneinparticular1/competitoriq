import businessTypesData from "@/lib/data/business-types.json";

export type BusinessTypeDefinition = {
  code: string;
  label_de: string;
  label_en: string;
  google_search_terms: string[];
  keywords: string[];
};

export type BusinessCategory = {
  code: string;
  label_de: string;
  label_en: string;
  types: BusinessTypeDefinition[];
};

export type BusinessTypesData = {
  categories: BusinessCategory[];
};

export const BUSINESS_TYPES = businessTypesData as BusinessTypesData;

export function getBusinessTypeByCode(code: string): BusinessTypeDefinition | null {
  for (const category of BUSINESS_TYPES.categories) {
    const found = category.types.find((type) => type.code === code);
    if (found) {
      return found;
    }
  }

  return null;
}

export function flattenBusinessTypes(): Array<BusinessTypeDefinition & { categoryCode: string }> {
  return BUSINESS_TYPES.categories.flatMap((category) =>
    category.types.map((type) => ({
      ...type,
      categoryCode: category.code,
    })),
  );
}
