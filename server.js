import Redis from "ioredis";

const redis = new Redis();

const main = async () => {
    //redis set
  await redis.set("name", "SUMIT");

  //redis Expiry
  await redis.set("otp", "12345", "EX", 10);
  const otp = await redis.get("otp");
  console.log("OTP:", otp);

//Redis get
  const value = await redis.get("name");
  const bike = await redis.get("bike");
  console.log("value :", value);
  console.log("bike :", bike);

  //Saving json object

  const user={
    name:"Sumit",
    age:22
  }
  await redis.set("user:5",JSON.stringify(user))

  const data=await redis.get("user:5")
const parsedUser = JSON.parse(data);

  console.log(parsedUser);
  


  redis.disconnect();
};

main();
