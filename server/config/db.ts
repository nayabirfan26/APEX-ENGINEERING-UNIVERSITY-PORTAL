import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { UserModel } from '../models/User';
import { ApplicationModel } from '../models/Application';

const MONGO_URI = process.env.MONGO_URI || '';
let isMongooseConnected = false;

export async function connectDB() {
  if (!MONGO_URI) {
    console.log('⚠️ MONGO_URI is not defined. Using the secure local JSON-file fallback database.');
    return;
  }

  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(MONGO_URI);
    isMongooseConnected = true;
    console.log('🔌 Connected to MongoDB Atlas via Mongoose.');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    console.log('⚠️ Falling back to local JSON-file database.');
  }
}

export function isConnected(): boolean {
  return isMongooseConnected && mongoose.connection.readyState === 1;
}

// Ensure the server directory exists
const serverDir = path.join(process.cwd(), 'server');
if (!fs.existsSync(serverDir)) {
  fs.mkdirSync(serverDir, { recursive: true });
}

const JSON_DB_PATH = path.join(serverDir, 'db.json');

// Initialize the JSON DB file if it doesn't exist
if (!fs.existsSync(JSON_DB_PATH)) {
  fs.writeFileSync(JSON_DB_PATH, JSON.stringify({ users: [], applications: [] }, null, 2));
}

// Low-level JSON DB utility
export const jsonDb = {
  read() {
    try {
      if (!fs.existsSync(JSON_DB_PATH)) {
        return { users: [], applications: [] };
      }
      const data = fs.readFileSync(JSON_DB_PATH, 'utf-8');
      return JSON.parse(data);
    } catch (e) {
      return { users: [], applications: [] };
    }
  },
  write(data: any) {
    try {
      fs.writeFileSync(JSON_DB_PATH, JSON.stringify(data, null, 2));
    } catch (e) {
      console.error('Error writing to fallback JSON database:', e);
    }
  }
};

// Seeder to populate initial data for testing
export async function seedDB() {
  const studentEmail = 'student@antigravity.edu';
  const adminEmail = 'admin@antigravity.edu';

  // Hashes for our demo credentials
  const studentHash = bcrypt.hashSync('student123', 10);
  const adminHash = bcrypt.hashSync('admin123', 10);

  if (isConnected()) {
    try {
      const userCount = await UserModel.countDocuments();
      if (userCount === 0) {
        console.log('🌱 Seeding default accounts to MongoDB...');
        await UserModel.create([
          { fullName: 'Katherine Johnson', email: studentEmail, passwordHash: studentHash, role: 'student' },
          { fullName: 'Director Charles Bolden', email: adminEmail, passwordHash: adminHash, role: 'admin' }
        ]);

        const appCount = await ApplicationModel.countDocuments();
        if (appCount === 0) {
          console.log('🌱 Seeding sample applications to MongoDB...');
          await ApplicationModel.create([
            {
              userId: 'seeded_std_1',
              fullName: 'Alan Shepard',
              email: 'ashepard@antigravity.edu',
              course: 'B.S. Aerospace Engineering & Astrodynamics',
              gpa: 3.92,
              documents: ['transcript_s1.pdf', 'recommendation_s1.pdf'],
              status: 'Pending'
            },
            {
              userId: 'seeded_std_2',
              fullName: 'Sally Ride',
              email: 'sride@antigravity.edu',
              course: 'M.S. Gravitational Wave Physics',
              gpa: 4.00,
              documents: ['transcript_s2.pdf', 'recommendation_s2.pdf', 'personal_statement.pdf'],
              status: 'Approved'
            },
            {
              userId: 'seeded_std_3',
              fullName: 'Neil Armstrong',
              email: 'narmstrong@antigravity.edu',
              course: 'Ph.D. Advanced Materials & Metamaterials',
              gpa: 3.78,
              documents: ['transcript_s3.pdf'],
              status: 'Pending'
            }
          ]);
        }
        console.log('✅ MongoDB seeding completed.');
      }
    } catch (error) {
      console.error('❌ Error during MongoDB seeding:', error);
    }
  } else {
    // JSON file seeding
    const db = jsonDb.read();
    if (db.users.length === 0) {
      console.log('🌱 Seeding default accounts to local JSON database...');
      db.users.push(
        { _id: 'u_student_demo', fullName: 'Katherine Johnson', email: studentEmail, passwordHash: studentHash, role: 'student', createdAt: new Date() },
        { _id: 'u_admin_demo', fullName: 'Director Charles Bolden', email: adminEmail, passwordHash: adminHash, role: 'admin', createdAt: new Date() }
      );

      if (db.applications.length === 0) {
        console.log('🌱 Seeding sample applications to local JSON database...');
        db.applications.push(
          {
            _id: 'a_seeded_1',
            userId: 'seeded_std_1',
            fullName: 'Alan Shepard',
            email: 'ashepard@antigravity.edu',
            course: 'B.S. Aerospace Engineering & Astrodynamics',
            gpa: 3.92,
            documents: ['transcript_s1.pdf', 'recommendation_s1.pdf'],
            status: 'Pending',
            appliedAt: new Date(Date.now() - 172800000) // 2 days ago
          },
          {
            _id: 'a_seeded_2',
            userId: 'seeded_std_2',
            fullName: 'Sally Ride',
            email: 'sride@antigravity.edu',
            course: 'M.S. Gravitational Wave Physics',
            gpa: 4.00,
            documents: ['transcript_s2.pdf', 'recommendation_s2.pdf', 'personal_statement.pdf'],
            status: 'Approved',
            appliedAt: new Date(Date.now() - 86400000) // 1 day ago
          },
          {
            _id: 'a_seeded_3',
            userId: 'seeded_std_3',
            fullName: 'Neil Armstrong',
            email: 'narmstrong@antigravity.edu',
            course: 'Ph.D. Advanced Materials & Metamaterials',
            gpa: 3.78,
            documents: ['transcript_s3.pdf'],
            status: 'Pending',
            appliedAt: new Date()
          }
        );
      }
      jsonDb.write(db);
      console.log('✅ Local JSON seeding completed.');
    }
  }
}

