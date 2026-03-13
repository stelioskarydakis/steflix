export const categoriesNameMapper = (category: string) => {
  switch (category) {
    case "trending":
      return "Trending";
    case "continue-watching":
      return "Continue Watching";
    case "my-list":
      return "My List";
    case "saved":
      return "Saved";
    default:
      return category;
  }
};
