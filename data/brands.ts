export interface BrandLogo {
  id: string;
  name: string;
}

export interface BrandsData {
  title: string;
  brands: BrandLogo[];
}

export const brandsData: BrandsData = {
  title: "Featured In",
  brands: [
    { id: "brand-vogue", name: "Vogue India Kids" },
    { id: "brand-weddingsutra", name: "WeddingSutra" },
    { id: "brand-shaadiyaadgar", name: "Shaadi Yaadgar" },
    { id: "brand-whatshot", name: "What's Hot Mumbai" },
    { id: "brand-npa", name: "National Photo Association" },
    { id: "brand-mumbaimom", name: "Mumbai Mom Magazine" }
  ]
};
