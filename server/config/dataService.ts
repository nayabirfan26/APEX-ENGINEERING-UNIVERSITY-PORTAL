import { isConnected, jsonDb } from './db';
import { UserModel } from '../models/User';
import { ApplicationModel } from '../models/Application';

export const dbService = {
  users: {
    async create(fullName: string, email: string, passwordHash: string, role: 'student' | 'admin') {
      if (isConnected()) {
        const newUser = new UserModel({ fullName, email, passwordHash, role });
        const saved = await newUser.save();
        return saved.toObject();
      } else {
        const db = jsonDb.read();
        const newUser = {
          _id: 'u_' + Math.random().toString(36).substring(2, 11),
          fullName,
          email,
          passwordHash,
          role,
          createdAt: new Date()
        };
        db.users.push(newUser);
        jsonDb.write(db);
        return newUser;
      }
    },

    async findByEmail(email: string) {
      if (isConnected()) {
        const user = await UserModel.findOne({ email });
        return user ? user.toObject() : null;
      } else {
        const db = jsonDb.read();
        const user = db.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
        return user || null;
      }
    },

    async findById(id: string) {
      if (isConnected()) {
        const user = await UserModel.findById(id);
        return user ? user.toObject() : null;
      } else {
        const db = jsonDb.read();
        const user = db.users.find((u: any) => u._id === id);
        return user || null;
      }
    }
  },

  applications: {
    async create(userId: string, fullName: string, email: string, department: string, course: string, gpa: number, documents: string[]) {
      if (isConnected()) {
        const newApp = new ApplicationModel({ userId, fullName, email, department, course, gpa, documents });
        const saved = await newApp.save();
        return saved.toObject();
      } else {
        const db = jsonDb.read();
        const newApp = {
          _id: 'a_' + Math.random().toString(36).substring(2, 11),
          userId,
          fullName,
          email,
          department,
          course,
          gpa,
          documents,
          status: 'Pending',
          appliedAt: new Date()
        };
        db.applications.push(newApp);
        jsonDb.write(db);
        return newApp;
      }
    },

    async findByUserId(userId: string) {
      if (isConnected()) {
        const apps = await ApplicationModel.find({ userId });
        return apps.map((a: any) => a.toObject());
      } else {
        const db = jsonDb.read();
        return db.applications.filter((a: any) => a.userId === userId);
      }
    },

    async findAll() {
      if (isConnected()) {
        const apps = await ApplicationModel.find().sort({ appliedAt: -1 });
        return apps.map((a: any) => a.toObject());
      } else {
        const db = jsonDb.read();
        return [...db.applications].sort((a: any, b: any) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime());
      }
    },

    async updateStatus(id: string, status: 'Pending' | 'Approved' | 'Rejected') {
      if (isConnected()) {
        const updated = await ApplicationModel.findByIdAndUpdate(id, { status }, { new: true });
        return updated ? updated.toObject() : null;
      } else {
        const db = jsonDb.read();
        const appIndex = db.applications.findIndex((a: any) => a._id === id);
        if (appIndex !== -1) {
          db.applications[appIndex].status = status;
          jsonDb.write(db);
          return db.applications[appIndex];
        }
        return null;
      }
    }
  }
};
