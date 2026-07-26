import { createClient } from "redis";
export const client = createClient({
  url: "rediss://default:gQAAAAAAAYrPAAIgcDEzZmRlZWI2ZGUxNTU0NGI5OTgwMjQwNTQ5YjhjOTJlZg@renewing-caiman-101071.upstash.io:6379",
});
export const redisConnection = async () => {
  try {
    client.on("error", function (err) {
      throw err;
    });
    await client.connect();
    await client.set("foo", "bar");
    console.log("redis is running");
  } catch (error) {
    console.log("error happens in redis connection" + error);
  }
};
