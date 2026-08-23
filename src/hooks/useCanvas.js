import { useState, useEffect } from 'react';

export function useCanvas() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data feed simulating Canvas REST / iCal API payload
    const mockCanvasData = [
      { id: 1, title: 'Calculus Problem Set 4', course: 'MATH 253', dueDate: '11:59 PM Today', points: 50, urgent: true },
      { id: 2, title: 'Binary Tree Implementation', course: 'CS 201', dueDate: 'Aug 24, 11:59 PM', points: 100, urgent: false },
      { id: 3, title: 'Thermo & Kinetics Notes Check', course: 'PHYS 150', dueDate: 'Aug 26, 5:00 PM', points: 25, urgent: false },
    ];

    const timer = setTimeout(() => {
      setAssignments(mockCanvasData);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return { assignments, loading };
}