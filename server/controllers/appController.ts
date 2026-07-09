import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { dbService } from '../config/dataService';

const COURSE_MIN_GPA_MAP: Record<string, number> = {
  'BE Software Engineering': 3.2,
  'BE Cloud Computing & DevOps': 3.0,
  'BE Computer Systems Engineering': 3.1,
  'BE Artificial Intelligence & Robotics': 3.4,
  'BE Electrical Power Engineering': 2.8,
  'BE Electronics & Communication': 2.9,
  'BE Mechanical Engineering': 2.8,
  'BE Mechatronics Engineering': 3.0,
  'BE Aerospace Engineering': 3.5,
  'BE Avionics Engineering': 3.4,
  'BE Civil Engineering': 2.6,
  'BE Structural Engineering': 2.8,
  'BE Chemical Engineering': 2.7,
  'BE Petroleum & Gas Engineering': 2.9,
  'BE Biomedical Engineering': 3.0,
  'BE Bio-Informatics Engineering': 2.8,
  'BE Materials Engineering': 2.5,
  'BE Nanotechnology Engineering': 3.1,
  'BE Industrial Engineering': 2.5,
  'BE Manufacturing Automation': 2.7,
  'BE Environmental Engineering': 2.4,
  'BE Water Resource Management': 2.5,
  'BE Cyber Security': 3.3,
  'BE Network Infrastructure': 2.9
};

export async function submitApplication(req: AuthRequest, res: Response) {
  const { department, course, gpa } = req.body;
  const userId = req.user?.id;

  if (!department || !course || gpa === undefined) {
    res.status(400).json({ message: 'Department, Course selection, and GPA are required.' });
    return;
  }

  const numericGpa = parseFloat(gpa);
  if (isNaN(numericGpa) || numericGpa < 0 || numericGpa > 4.0) {
    res.status(400).json({ message: 'GPA must be a valid number between 0.0 and 4.0.' });
    return;
  }

  // GPA threshold eligibility verification
  const minGpa = COURSE_MIN_GPA_MAP[course];
  if (minGpa !== undefined && numericGpa < minGpa) {
    res.status(400).json({
      message: `Your cumulative GPA (${numericGpa.toFixed(2)}) does not meet the minimum requirement of ${minGpa.toFixed(2)} for ${course}.`
    });
    return;
  }

  if (!userId) {
    res.status(401).json({ message: 'Not authorized.' });
    return;
  }

  try {
    // Retrieve student's details
    const student = await dbService.users.findById(userId);
    if (!student) {
      res.status(404).json({ message: 'Student account not found.' });
      return;
    }

    // Check for existing application to enforce one active application
    const existingApps = await dbService.applications.findByUserId(userId);
    if (existingApps && existingApps.length > 0) {
      res.status(400).json({ message: 'You have already submitted an admission application.' });
      return;
    }

    // Default sample admission documents list for portal representation
    const documents = [
      'high_school_transcript.pdf',
      'personal_statement.pdf',
      'recommendation_letter.pdf'
    ];

    const application = await dbService.applications.create(
      userId,
      student.fullName,
      student.email,
      department,
      course,
      numericGpa,
      documents
    );

    res.status(201).json({
      message: 'Admission application submitted successfully.',
      application
    });
  } catch (error) {
    console.error('Submit application error:', error);
    res.status(500).json({ message: 'Server error during application submission.' });
  }
}

export async function getStudentApplication(req: AuthRequest, res: Response) {
  const userId = req.user?.id;

  if (!userId) {
    res.status(401).json({ message: 'Not authorized.' });
    return;
  }

  try {
    const apps = await dbService.applications.findByUserId(userId);
    // Return the first application or null if none exist
    res.json(apps && apps.length > 0 ? apps[0] : null);
  } catch (error) {
    console.error('Get student application error:', error);
    res.status(500).json({ message: 'Server error retrieving application.' });
  }
}

export async function getAllApplications(req: AuthRequest, res: Response) {
  const { department, status, search } = req.query;

  try {
    let apps = await dbService.applications.findAll();

    // Filter by department
    if (department && department !== 'All') {
      apps = apps.filter((a: any) => a.department === department);
    }

    // Filter by status
    if (status && status !== 'All') {
      apps = apps.filter((a: any) => a.status === status);
    }

    // Search query match
    if (search) {
      const queryStr = (search as string).toLowerCase();
      apps = apps.filter((a: any) =>
        a.fullName.toLowerCase().includes(queryStr) ||
        a.email.toLowerCase().includes(queryStr) ||
        a.course.toLowerCase().includes(queryStr)
      );
    }

    res.json(apps);
  } catch (error) {
    console.error('Get all applications error:', error);
    res.status(500).json({ message: 'Server error retrieving applications.' });
  }
}

export async function updateApplicationStatus(req: AuthRequest, res: Response) {
  const { id } = req.params;
  const { status } = req.body;

  if (!status || !['Approved', 'Rejected'].includes(status)) {
    res.status(400).json({ message: 'Invalid status. Status must be Approved or Rejected.' });
    return;
  }

  try {
    const updated = await dbService.applications.updateStatus(id, status);
    if (!updated) {
      res.status(404).json({ message: 'Application not found.' });
      return;
    }

    res.json({
      message: `Application ${status.toLowerCase()} successfully.`,
      application: updated
    });
  } catch (error) {
    console.error('Update application status error:', error);
    res.status(500).json({ message: 'Server error updating application.' });
  }
}
