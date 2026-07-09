import mongoose, { Schema, Document } from 'mongoose';

export interface IApplication extends Document {
  userId: string;
  fullName: string;
  email: string;
  department: string;
  course: string;
  gpa: number;
  documents: string[];
  status: 'Pending' | 'Approved' | 'Rejected';
  appliedAt: Date;
}

const ApplicationSchema: Schema = new Schema({
  userId: { type: String, required: true, index: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  department: { type: String, required: true },
  course: { type: String, required: true },
  gpa: { type: Number, required: true },
  documents: { type: [String], default: [] },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  appliedAt: { type: Date, default: Date.now },
});

export const ApplicationModel = (mongoose.models.Application || mongoose.model<IApplication>('Application', ApplicationSchema)) as any;
