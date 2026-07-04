'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Save, Building2, Mail, Phone, MapPin, Globe, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    company_name: '',
    whatsapp_number: '',
    email: '',
    address: ''
  });

  useEffect(() => {
    async function fetchSettings() {
      const { data, error } = await supabase.from('settings').select('*').single();
      if (data) {
        setSettings({
          company_name: data.company_name,
          whatsapp_number: data.whatsapp_number,
          email: data.email,
          address: data.address
        });
      }
      setLoading(false);
    }
    fetchSettings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('settings')
        .update({
          company_name: settings.company_name,
          whatsapp_number: settings.whatsapp_number,
          email: settings.email,
          address: settings.address,
          updated_at: new Date().toISOString()
        })
        .eq('id', 1);

      if (error) throw error;
      toast.success('Settings updated successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-8 h-8 text-construction-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-2xl font-black text-charcoal-900 dark:text-white">Settings</h2>
        <p className="text-charcoal-500 dark:text-charcoal-400 text-sm mt-1">Configure your portal preferences and business details.</p>
      </div>

      <div className="bg-white dark:bg-charcoal-900 rounded-2xl shadow-sm border border-charcoal-200 dark:border-charcoal-800 overflow-hidden">
        <div className="p-6 border-b border-charcoal-200 dark:border-charcoal-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-construction-100 dark:bg-construction-900/30 flex items-center justify-center">
            <Building2 className="w-6 h-6 text-construction-600 dark:text-construction-500" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-charcoal-900 dark:text-white">Business Profile</h3>
            <p className="text-sm text-charcoal-500">Update your company information displayed on the website.</p>
          </div>
        </div>
        
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">Company Name</label>
              <input
                type="text"
                name="company_name"
                value={settings.company_name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-700 rounded-xl focus:ring-2 focus:ring-construction-500 text-charcoal-900 dark:text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">WhatsApp Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-charcoal-400">
                  <Phone className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  name="whatsapp_number"
                  value={settings.whatsapp_number}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-700 rounded-xl focus:ring-2 focus:ring-construction-500 text-charcoal-900 dark:text-white"
                />
              </div>
              <p className="text-xs text-charcoal-500">Include country code (e.g., 62 for Indonesia). Used for checkout redirects.</p>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">Business Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-charcoal-400">
                <Mail className="h-5 w-5" />
              </div>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-700 rounded-xl focus:ring-2 focus:ring-construction-500 text-charcoal-900 dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-charcoal-700 dark:text-charcoal-300">Warehouse Address</label>
            <div className="relative">
              <div className="absolute top-3 left-0 pl-3 flex items-start pointer-events-none text-charcoal-400">
                <MapPin className="h-5 w-5" />
              </div>
              <textarea
                rows={3}
                name="address"
                value={settings.address}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-700 rounded-xl focus:ring-2 focus:ring-construction-500 text-charcoal-900 dark:text-white"
              />
            </div>
          </div>
        </div>
        
        <div className="px-6 py-4 bg-charcoal-50 dark:bg-charcoal-950/50 border-t border-charcoal-200 dark:border-charcoal-800 flex justify-end">
          <button 
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-charcoal-900 hover:bg-charcoal-800 dark:bg-white dark:hover:bg-charcoal-100 text-white dark:text-charcoal-950 px-6 py-2.5 rounded-xl font-bold transition-all shadow-md disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
      
      {/* System Preferences */}
      <div className="bg-white dark:bg-charcoal-900 rounded-2xl shadow-sm border border-charcoal-200 dark:border-charcoal-800 overflow-hidden">
        <div className="p-6 border-b border-charcoal-200 dark:border-charcoal-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
            <Globe className="w-6 h-6 text-blue-600 dark:text-blue-500" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-charcoal-900 dark:text-white">System Preferences</h3>
            <p className="text-sm text-charcoal-500">Configure global settings for the admin portal.</p>
          </div>
        </div>
        
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-charcoal-900 dark:text-white">Order Notifications</h4>
              <p className="text-sm text-charcoal-500">Receive email alerts when a new order is placed.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-charcoal-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-construction-300 dark:peer-focus:ring-construction-800 rounded-full peer dark:bg-charcoal-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-construction-500"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-charcoal-900 dark:text-white">Auto-Archive Completed Orders</h4>
              <p className="text-sm text-charcoal-500">Automatically hide orders 30 days after completion.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" className="sr-only peer" />
              <div className="w-11 h-6 bg-charcoal-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-construction-300 dark:peer-focus:ring-construction-800 rounded-full peer dark:bg-charcoal-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-construction-500"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
