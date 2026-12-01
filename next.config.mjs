const immutable = "public, max-age=31536000, immutable";

export default {
  async headers() {
    return [{
      source: "/catalogue-photos/:asset([a-z0-9-]+-[a-f0-9]{12}-[0-9]+\\.webp)",
      headers: [
        { key: "Cache-Control", value: immutable },
        { key: "Vercel-CDN-Cache-Control", value: immutable },
      ],
    }];
  },
};
