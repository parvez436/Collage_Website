
import React from 'react';
import { Faculty, Lab, Achievement } from './types';

export const FACULTY_DATA: Faculty[] = [
  { 
    id: '1',
    name: "Dr. R. S. Kumar", 
    designation: "Professor & Dean", 
    expertise: ["Artificial Intelligence", "Computer Vision"], 
    email: "rskumar@csedepartment.edu",
    experience: "15+ years"
  },
  { 
    id: '2',
    name: "Dr. Anjali Sharma", 
    designation: "Professor", 
    expertise: ["Data Science", "Cloud Computing"], 
    email: "anjali.sharma@csedepartment.edu",
    experience: "12+ years"
  },
  { 
    id: '3',
    name: "Prof. Vikram Singh", 
    designation: "Associate Professor", 
    expertise: ["Cybersecurity", "IoT Systems"], 
    email: "vikram.singh@csedepartment.edu",
    experience: "10+ years"
  },
  { 
    id: '4',
    name: "Dr. Meera Patel", 
    designation: "Associate Professor", 
    expertise: ["DevOps", "Software Engineering"], 
    email: "meera.patel@csedepartment.edu",
    experience: "11+ years"
  }
];

export const LAB_DATA: Lab[] = [
  {
    id: 'l1',
    name: "Advanced Computing Lab",
    area: "1500 sq.ft",
    equipment: ["50+ High-end Workstations", "VR Equipment", "3D Printers"],
    inCharge: "Prof. Ramesh Kumar",
    courses: ["Data Structures", "Computer Networks", "OS"]
  },
  {
    id: 'l2',
    name: "Data Science & AI Lab",
    area: "1200 sq.ft",
    equipment: ["NVIDIA GPU Servers", "HPC Cluster", "Data Viz Tools"],
    inCharge: "Dr. Priya Sharma",
    courses: ["Machine Learning", "Big Data", "Deep Learning"]
  }
];

export const STATS = [
  { label: "Companies Visited", value: "85+", icon: "Building" },
  { label: "Placement Rate", value: "92%", icon: "GraduationCap" },
  { label: "Highest Package", value: "₹18 LPA", icon: "IndianRupee" },
  { label: "Active Research", value: "24+", icon: "Flask" },
];
