/** Adds the brand suffix only when the result stays short enough to show in search results. */
export const pageTitle = (title: string) => (title.length > 42 ? { absolute: title } : title);
