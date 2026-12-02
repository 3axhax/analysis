const imageFiles = import.meta.glob<string>("../assets/article-groups/*.jpg", {
  eager: true,
  import: "default",
  query: "?url",
});
export const groupImages: Record<string, string> = Object.fromEntries(
  Object.entries(imageFiles).map(([path, url]) => [
    path
      .split("/")
      .pop()!
      .replace(/(?:-v1)?\.jpg$/, ""),
    url,
  ]),
);
groupImages["obshchiy-analiz-krovi"] = groupImages["complete-blood-count"];

const responsiveFiles = import.meta.glob<string>("../assets/optimized/article-groups/*.webp", {
  eager: true, import: "default", query: "?url",
});
export const groupImageSrcSets: Record<string, string> = {};
const variants: Record<string, { url: string; width: number }[]> = {};
for (const [path, url] of Object.entries(responsiveFiles)) {
  const match = path.split("/").pop()!.match(/^(.*?)(?:-v1)?-(320|640|960)\.webp$/);
  if (!match) continue;
  (variants[match[1]] ??= []).push({ url, width: Number(match[2]) });
}
for (const [alias, images] of Object.entries(variants)) {
  groupImages[alias] = images.find(image => image.width === 640)!.url;
  groupImageSrcSets[alias] = images.sort((a, b) => a.width - b.width)
    .map(image => `${image.url} ${image.width}w`).join(", ");
}
groupImages["obshchiy-analiz-krovi"] = groupImages["complete-blood-count"];
groupImageSrcSets["obshchiy-analiz-krovi"] = groupImageSrcSets["complete-blood-count"];
