import { MongoMemoryServer } from 'mongodb-memory-server';
import { mongoose, mongooseOpts } from '../../setup/database';

let mongod: MongoMemoryServer | undefined;

export async function setupMockDatabase () {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect( mongod.getUri(), mongooseOpts );
}

export async function disconnectMockDatabase () {
  try {
    await mongoose.disconnect();
  } finally {
    await mongod?.stop();
  }
}
