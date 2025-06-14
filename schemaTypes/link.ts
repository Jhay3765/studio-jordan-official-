// schemas/link.ts
export default {
  name: "link",
  title: "Social Link",
  type: "document",
  fields: [
    {
      name: "label",
      title: "Label",
      type: "string",
    },
    {
      name: "href",
      title: "URL",
      type: "url",
    },
    {
      name: "icon",
      title: "Icon Name",
      type: "string",
      description: "e.g. spotify, youtube, instagram, twitter (used for rendering in frontend)",
    },
    {
      name: "color",
      title: "Brand Color",
      type: "string",
      description: "Hex color code like #1DB954",
    },
  ],
};
