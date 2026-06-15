// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ["@nuxt/eslint", "shadcn-nuxt", "@nuxtjs/google-fonts"],
  postcss: {
    plugins: {
      "@tailwindcss/postcss": {},
    },
  },
  css: ["../../packages/ui/assets/tailwind.css"],
  googleFonts: {
    families: {
      Outfit: "100..900",
      "Cormorant Garamond": "300..700",
    },
  },
  shadcn: {
    componentDir: "./components/ui",
    prefix: "Ui",
  },
});
