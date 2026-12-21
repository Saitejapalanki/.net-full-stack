export interface AppointmentForm {
  patientName: string; email: string; phone: string; age: number | null;
  gender: string; department: string; doctor: string;
  date: string; time: string; reason: string; terms: boolean;
}

export interface Appointment extends AppointmentForm {
  id: number;
  status: 'Confirmed' | 'Cancelled';
}

export const HOSPITAL_NAME = 'City Care Hospital';

export const DOCTORS: Record<string, string[]> = {
  'General Medicine': ['Dr. Ravi Kumar', 'Dr. Sneha Rao'],
  'Cardiology': ['Dr. Arjun Mehta', 'Dr. Priya Nair'],
  'Dermatology': ['Dr. Kavya Reddy', 'Dr. Imran Ali'],
  'Orthopedics': ['Dr. Suresh Babu', 'Dr. Anita Das'],
  'Neurology': ['Dr. Vikram Shah', 'Dr. Meena Iyer']
};
