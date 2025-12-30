// src/lib/utils/fetchDashboardData.ts

import axios from 'axios';

export type DashboardData = {
  [key: string]: any[]; // e.g. "lt-veh": [], "fci": [], etc.
};

/**
 * Fetches ongoing dashboard data from the FastAPI backend.
 * Maps 'wpn' from backend to 'small-arms' for frontend consistency.
 */
export async function fetchDashboardData(): Promise<DashboardData> {
  try {
    const response = await axios.get('http://127.0.0.1:8000/api/ongoing');

    const rawData = response.data;

    // Normalize key names for frontend use
    const transformedData: DashboardData = {
      'hy-veh': rawData['hy-veh'] ?? [],
      'lt-veh': rawData['lt-veh'] ?? [],
      'small-arms': rawData['wpn'] ?? [],
      'fci': rawData['fci'] ?? [],
      'others': rawData['others'] ?? [],
    };

    return transformedData;
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return {
      'hy-veh': [],
      'lt-veh': [],
      'small-arms': [],
      'fci': [],
      'others': [],
    };
  }
}
