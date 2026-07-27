export const FIELD_LIMITS = {
  fullName: 80,
  professionalTitle: 100,
  location: 80,
  email: 120,
  phone: 30,
  url: 250,
  objective: 600,
  summary: 1200,
  experienceRole: 100,
  company: 120,
  experienceDescription: 1500,
  educationCourse: 120,
  institution: 120,
  educationDescription: 800,
  skill: 50,
  projectName: 120,
  projectDescription: 1000,
  courseOrCertification: 150,
  genericDescription: 1000,
} as const;

export const IMAGE_UPLOAD_RULES = {
  acceptedMimeTypes: ["image/jpeg", "image/png", "image/webp"],
  maxSizeInBytes: 5 * 1024 * 1024,
} as const;
