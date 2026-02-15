import { MongoClient } from "mongodb";

// Use environment variable for connection string
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/coincoach";
const MONGODB_DB_NAME = "coincoach";

let cachedClient = null;
let cachedDb = null;

// In-memory store used when real MongoDB is unreachable. Persists for process lifetime.
const inMemoryStore = {};

function createInMemoryCollection(name) {
  if (!inMemoryStore[name]) inMemoryStore[name] = [];
  const coll = inMemoryStore[name];

  return {
    findOne: async (query = {}) => {
      if (!query || Object.keys(query).length === 0) return coll[0] || null;
      return coll.find(doc => {
        return Object.keys(query).every(k => doc[k] === query[k]);
      }) || null;
    },
    insertOne: async (doc) => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      const newDoc = { _id: id, ...doc };
      coll.push(newDoc);
      return { acknowledged: true, insertedId: id };
    },
    updateOne: async (filter, update) => {
      const idx = coll.findIndex(doc => Object.keys(filter).every(k => doc[k] === filter[k]));
      if (idx === -1) return { acknowledged: true, modifiedCount: 0 };
      const updated = { ...coll[idx] };
      if (update.$set) Object.assign(updated, update.$set);
      coll[idx] = updated;
      return { acknowledged: true, modifiedCount: 1 };
    },
    updateMany: async (filter, update) => {
      let modified = 0;
      coll.forEach((doc, i) => {
        if (Object.keys(filter).every(k => doc[k] === filter[k])) {
          if (update.$set) Object.assign(coll[i], update.$set);
          modified++;
        }
      });
      return { acknowledged: true, modifiedCount: modified };
    },
    find: (query = {}) => ({ toArray: async () => coll.filter(doc => {
      if (!query || Object.keys(query).length === 0) return true;
      return Object.keys(query).every(k => doc[k] === query[k]);
    }) }),
    aggregate: () => ({ toArray: async () => [] }),
    deleteOne: async (filter) => {
      const idx = coll.findIndex(doc => Object.keys(filter).every(k => doc[k] === filter[k]));
      if (idx === -1) return { acknowledged: true, deletedCount: 0 };
      coll.splice(idx, 1);
      return { acknowledged: true, deletedCount: 1 };
    },
    deleteMany: async (filter) => {
      const before = coll.length;
      for (let i = coll.length - 1; i >= 0; i--) {
        if (Object.keys(filter).every(k => coll[i][k] === filter[k])) coll.splice(i, 1);
      }
      return { acknowledged: true, deletedCount: before - coll.length };
    }
  };
}

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  try {
    console.log("📌 Connecting to MongoDB...");
    const client = new MongoClient(MONGODB_URI);
    await client.connect();
    const db = client.db(MONGODB_DB_NAME);

    cachedClient = client;
    cachedDb = db;

    console.log("✅ Connected to MongoDB:", MONGODB_DB_NAME);
    return { client, db };
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    console.warn("Using fallback in-memory stub database — app will run but data won't persist across restarts.");

    // Provide a lightweight in-memory DB that persists for the process lifetime.
    const stubDb = {
      collection: (name) => createInMemoryCollection(name)
    };

    cachedClient = null;
    cachedDb = stubDb;

    return { client: null, db: stubDb };
  }
}
