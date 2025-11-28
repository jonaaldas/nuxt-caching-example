export default defineEventHandler(async (event) => {
  const res = await useStorage("cache").get("123");
  if (res) {
    console.log("Cache HIT");
    return res;
  }
  //..
  await useStorage("cache").set("123", "Hello World");
  return true;
});
