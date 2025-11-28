export default defineEventHandler(async (event) => {
  await useStorage("cache").set("123", new Date().toISOString());
  return true;
});
