import { defineField, defineType } from "sanity";

export const videoType = defineType({
  name: "video",
  title: "Video",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "videoId",
      type: "string",
      title: "YouTube Video ID",
      description: "Just the ID part, everything after the v= in the URL",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      type: "string",
    }),
    defineField({
      name: "publishedAt",
      type: "date",
    }),
  ],
});
