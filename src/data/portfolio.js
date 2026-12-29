
const imageModules = import.meta.glob(
  "../assets/optimized-images/{weddings,portraits,events,graduations,fashion,family-portraits}/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const categories = [
  { id: "weddings", label: "Weddings" },
  { id: "portraits", label: "Portraits" },
  { id: "events", label: "Events" },
  { id: "graduations", label: "Graduations" },
  { id: "fashion", label: "Fashion" },
  { id: "family-portraits", label: "Family Portraits" },
];

const imagesById = new Map();

Object.entries(imageModules).forEach(([path, src]) => {
  const filename = path.split("/").pop();

  const match = filename.match(/^(.*)-(\d+)-(\d+)\.webp$/);

  if (!match) return;

  const [, categoryName, imageNumber, width] = match;
  const imageId = `${categoryName}-${imageNumber}`;
  const numericWidth = Number(width);

  if (!imagesById.has(imageId)) {
    imagesById.set(imageId, {
      id: imageId,
      src,
      width: numericWidth,
    });
  } else {
    const existingImage = imagesById.get(imageId);

    if (numericWidth > existingImage.width) {
      existingImage.src = src;
      existingImage.width = numericWidth;
    }
  }
});

const images = Array.from(imagesById.values())
  .map((image) => {
    const category = categories.find(
      (item) => item.id === image.id.substring(0, image.id.lastIndexOf("-")),
    );

    return category ? { ...image, category: category.id } : null;
  })
  .filter(Boolean);

// Generate a deterministic shuffle
function deterministicShuffle(array, seed = 42) {
  const shuffled = [...array];
  let currentSeed = seed;

  function random() {
    currentSeed = (currentSeed * 9301 + 49297) % 233280;
    return currentSeed / 233280;
  }

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i],
    ];
  }

  return shuffled;
}

const shuffledImages = deterministicShuffle(images);

console.log("Discovered image files:", Object.keys(imageModules));
console.log("Processed portfolio images:", shuffledImages);

const portfolio = {
  categories,
  images: shuffledImages,
};

export default portfolio;
