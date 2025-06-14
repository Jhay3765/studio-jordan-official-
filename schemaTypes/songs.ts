// schemas/song.ts
export default {
  name: "song",
  title: "Song",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Song Title",
      type: "string",
    },
    {
      name: "embedUrl",
      title: "Spotify Embed URL",
      type: "url",
    },
  ],
};
