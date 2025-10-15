export type Product = {
  title: string;
  image: string;
  alt: string;
  price?: string;
};

export const featureIcons: { src: string; label: string }[] = [
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Ff5e38171d1e14e34a6c7e974da490d76?format=webp&width=800",
    label: "100% Natural",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F36e1618e1b984e37addc8645a158c979?format=webp&width=800",
    label: "Cruelty‑Free",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Fac18f2c1777c42c1982ec09b913b5fca?format=webp&width=800",
    label: "Sustainably Sourced",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F546cfed8976f43e9a6715f2d93ce7829?format=webp&width=800",
    label: "Non‑Toxic",
  },
];

// Populate product galleries using the user's provided images
export const bestSellers: Product[] = [
  { title: "Citrus Soap Loaf", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F42f064f2ad7c4b0b8e078572898e952e?format=webp&width=800", alt: "Slices of citrus‑tinted soap loaf" },
  { title: "Pink Whipped Scrub", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Fad8c8a1404494dcc97f4e47dd0dc43af?format=webp&width=800", alt: "Pink whipped scrub lifted from jar" },
  { title: "Olive Swirl Bars", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Fbe159ae673ba4449bf0d12e390ac68fa?format=webp&width=800", alt: "Rows of olive‑swirl handmade soaps" },
  { title: "Charcoal Cleanser Jar", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F43c06836d34b4782a50470598c052d14?format=webp&width=800", alt: "Amber jar cleanser with frangipani" },
  { title: "Garden Balm Tin", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F92e518a1863c46e08fe4d414a5ffe9f5?format=webp&width=800", alt: "Open tin of balm with green botanicals" },
  { title: "Pastel Swirl Bar", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Fb98f852c9b8a4590813a4d991521646d?format=webp&width=800", alt: "Pastel swirl soap bar in hand" },
  { title: "Marigold Soap Stack", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F5ef95303f43f42eb8b898346275cb54b?format=webp&width=800", alt: "Yellow soap stack held by hand" },
  { title: "Charcoal Honey Bars", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F8a8476889c714a738bbea7a8fc0825ea?format=webp&width=800", alt: "Dark charcoal bars with botanicals" },
  { title: "Stamped Balm Trio", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F80ee94d4ac6c49a09b9a94a11c644eff?format=webp&width=800", alt: "Three stamped balm tins" },
  { title: "Textured Heart Bars", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F9984b4156ea94d8ba44f623009dda4b2?format=webp&width=800", alt: "Heart shaped exfoliating bars" },
  { title: "Snowman Baby Soaps", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F7103b9eeee6c443c9b2e98b75075ee31?format=webp&width=800", alt: "Cute snowman shaped baby soaps" },
  { title: "Clay Squares Set", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Ffe77f2c205ed49d8a6a1e8f70b38bdd8?format=webp&width=800", alt: "Four mineral clay square soaps" },
];

export const newArrivals: Product[] = [
  { title: "Matcha Swirl Bars", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F410ce40ebd9d4a7789553793b30bd432?format=webp&width=800", alt: "Green matcha swirl soap trio" },
  { title: "Smiley Flower Soap", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F37790dba5ce84afeb95afd696b4919fe?format=webp&width=800", alt: "Pink smiley flower soap with petals" },
  { title: "Hello Kitty Baby Soaps", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Fcd07f78ff93540acab27fd1e0dc713f6?format=webp&width=800", alt: "Hello Kitty baby soaps with flowers" },
  { title: "Goat Milk Soap", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Fe9ae94e57d9c43ec98a68cdff12ebdaf?format=webp&width=800", alt: "Milk and oil beside pink soap bars" },
  { title: "Pumice Heart Bars", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F412efa6176664846959acb2ad25c6fab?format=webp&width=800", alt: "Assorted textured heart soaps on board" },
  { title: "Honey Oat Bars Pack", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Ff0569bfb84e4a759d10fd76d26ebf90?format=webp&width=800", alt: "Packaged handmade soap trio with flower" },
  { title: "Lemon Balm Travel Tins", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Ffc732fe6e3344e50989e1f89018b9523?format=webp&width=800", alt: "Rows of yellow balm in slider tins" },
  { title: "Herbal Balm Tin", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F38e83aa8273347feb64b93cd5306506d?format=webp&width=800", alt: "Open herbal balm tin on wood" },
  { title: "Herbal Flower Soap", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F01527fa30ec54e399063b1a0250b7ba3?format=webp&width=800", alt: "Green soap with flower garnish" },
  { title: "Natural Moisturiser Jars", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F6506dc4c394c40a3b71c1b816aa9345b?format=webp&width=800", alt: "Two amber moisturiser jars on pink" },
  { title: "Hair Conditioner Tin", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Fd04daca7526f47ba9d2747e578182e95?format=webp&width=800", alt: "Round conditioner tin with label" },
  { title: "Gel Cleanser Bottle", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Fbe7ff55b848a4fb9bdc2be663ef9f981?format=webp&width=800", alt: "Green gel cleanser pump bottle" },
  { title: "Layered Oat Soap", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F6855b78669c848eaaeaaf9b36df51447?format=webp&width=800", alt: "Three layered oat soaps with flower" },
  { title: "Pink Scrub Close‑up", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2F4fcc2a06066642aaa45ec09202e3cec4?format=webp&width=800", alt: "Hand scooping bright pink scrub" },
  { title: "Citrus Loaf Close‑up", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Ffb0f680bb31743d4ad2a8f280b08be6f?format=webp&width=800", alt: "Rows of yellow citrus soap loaf" },
  { title: "Olive Swirls Close‑up", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Fe315820bf0d44822bbbf449298d914b2?format=webp&width=800", alt: "Olive green swirl soap batch" },
  { title: "Charcoal Bars Close‑up", image: "https://cdn.builder.io/api/v1/image/assets%2F0532ae4c382f4318b06913e7bd67c785%2Fe80b00130c29427fac4a40018f2c3ffe?format=webp&width=800", alt: "Stack of charcoal bars with flowers" },
];
