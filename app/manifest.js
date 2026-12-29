// Used when someone saves the site to their phone's home screen
export default function manifest() {
  return {
    name: "Luxury Cleaning",
    short_name: "Luxury Cleaning",
    start_url: "/",
    display: "browser",
    background_color: "#211b13",
    theme_color: "#211b13",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
