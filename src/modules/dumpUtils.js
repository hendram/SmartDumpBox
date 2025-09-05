export function normalizeItems(rawItems) {
  return rawItems.map((item) => {
    if (typeof item === "string" && item.startsWith("http")) {
      if (/\.(jpg|jpeg|png|gif|webp)$/i.test(item)) {
        return { type: "image", value: item };
      }
      return { type: "website", value: item };
    } else if (typeof item === "string") {
      return { type: "text", value: item };
    } else {
      return { type: "component", value: item };
    }
  });
}
