export interface Student {
  id: number;
  name: string;
  rollNo: string;
  department: string;
  image: string;
  year: string;
  email: string;
}

export const students: Student[] = [
  { id: 101, name: 'Sai Teja', rollNo: '22A91A0501', department: 'CSE', image: 'https://i.pravatar.cc/180?img=11', year: 'IV B.Tech', email: 'saiteja@example.com' },
  { id: 102, name: 'Rahul', rollNo: '22A91A0402', department: 'ECE', image: 'https://i.pravatar.cc/180?img=12', year: 'IV B.Tech', email: 'rahul@example.com' },
  { id: 103, name: 'Priya', rollNo: '22A91A1203', department: 'IT', image: 'https://i.pravatar.cc/180?img=47', year: 'IV B.Tech', email: 'priya@example.com' },
  { id: 104, name: 'Kiran', rollNo: '22A91A0504', department: 'CSE', image: 'https://i.pravatar.cc/180?img=13', year: 'IV B.Tech', email: 'kiran@example.com' },
  { id: 105, name: 'Anjali', rollNo: '22A91A0405', department: 'ECE', image: 'https://i.pravatar.cc/180?img=45', year: 'IV B.Tech', email: 'anjali@example.com' },
  { id: 106, name: 'Arjun', rollNo: '22A91A1206', department: 'IT', image: 'https://i.pravatar.cc/180?img=14', year: 'IV B.Tech', email: 'arjun@example.com' }
];
