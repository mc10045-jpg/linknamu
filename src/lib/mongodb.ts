import { MongoClient } from "mongodb";

// 개발 중 코드가 다시 로드되어도 연결을 재사용하기 위해 전역에 보관합니다.
const globalForMongo = globalThis as unknown as {
  mongoClient?: Promise<MongoClient>;
};

/** MONGODB_URI가 설정되지 않았으면 null을 반환합니다. */
export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo.mongoClient) {
    globalForMongo.mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    })
      .connect()
      .catch((error) => {
        // 실패한 연결은 버려서 다음 요청 때 다시 시도합니다.
        globalForMongo.mongoClient = undefined;
        throw error;
      });
  }

  const client = await globalForMongo.mongoClient;
  return client.db(process.env.MONGODB_DB || "linknamu");
}
