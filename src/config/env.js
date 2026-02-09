import "dotenv/config";
export const ENV={
    PORT:process.env.PORT||5001,
    MONGO_URL:process.env.MONGO_URL,
    NODE_ENV:process.env.NODE_ENV || "development",
    CLERK_PUBLISHABLE_KEY:process.env.CLERK_PUBLISHABLE_KEY,
    CLERK_SECRET_KEY:process.env.CLERK_SECRET_KEY
}