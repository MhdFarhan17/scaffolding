import { create } from 'zustand';
import { supabase } from '@/lib/supabase';

interface Settings {
  company_name: string;
  whatsapp_number: string;
  email: string;
  address: string;
}

interface SettingsStore {
  settings: Settings | null;
  loading: boolean;
  fetchSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  settings: null,
  loading: true,
  fetchSettings: async () => {
    try {
      const { data, error } = await supabase.from('settings').select('*').single();
      if (data) {
        set({ settings: data, loading: false });
      } else {
        // Fallback if table is empty or error
        set({ 
          settings: {
            company_name: 'ScaffoldPro (CV. Scaffolding Makmur Djaya)',
            whatsapp_number: '6281211900924',
            email: 'admin@scaffoldpro.com',
            address: 'Jl. Juanda 1B No.43C, Samarinda'
          },
          loading: false 
        });
      }
    } catch (error) {
      set({ loading: false });
    }
  },
}));
