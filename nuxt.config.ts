// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  nitro: {
    devStorage: {
      cache: {
        driver: "fs",
        base: "./.cache",
      },
    },
    storage: {
      cache: {
        driver: "upstash",
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      },
    },
  },
});
