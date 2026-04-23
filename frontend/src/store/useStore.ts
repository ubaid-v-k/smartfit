import { create } from 'zustand';
import axios from 'axios';

interface UserProfile {
  full_name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  target_weight: number;
  goal: string;
  activity_level: string;
  food_preference: string;
  workout_preference: string;
  country: string;
  language: string;
  limitations: string;
  sleep_target: number;
  water_target: number;
  avatar_url: string;
}

interface DailyLog {
  weight: number;
  water_intake: number;
  sleep_hours: number;
  mood: string;
  workout_completed: boolean;
  steps: number;
  calories_consumed: number;
}

interface AppState {
  profile: UserProfile | null;
  todayLog: DailyLog | null;
  streak: number;
  loading: boolean;
  fetchDashboard: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  updateDailyLog: (data: Partial<DailyLog>) => Promise<void>;
  searchFood: (q: string) => Promise<any[]>;
}

// Global Axios Config
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const useStore = create<AppState>((set, get) => ({
  profile: null,
  todayLog: null,
  streak: 0,
  loading: false,

  fetchDashboard: async () => {
    set({ loading: true });
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const res = await axios.get('http://127.0.0.1:8000/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      set({ 
        profile: res.data.profile, 
        todayLog: res.data.today_log, 
        streak: res.data.streak,
        loading: false 
      });
    } catch (error) {
      console.error("Dashboard fetch error", error);
      set({ loading: false });
    }
  },

  updateProfile: async (data) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://127.0.0.1:8000/profile', data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      set({ profile: res.data });
    } catch (error) {
      console.error("Profile update error", error);
    }
  },

  updateDailyLog: async (data) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://127.0.0.1:8000/daily-log', data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      set({ todayLog: res.data });
    } catch (error) {
      console.error("Daily log update error", error);
    }
  },

  searchFood: async (q) => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/food-search?q=${q}`);
      return res.data.results;
    } catch (error) {
      console.error("Food search error", error);
      return [];
    }
  }
}));
