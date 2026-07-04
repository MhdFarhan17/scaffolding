'use client';

import { ProjectItem } from '@/types';
import { X, MapPin, Calendar, Building2 } from 'lucide-react';
import Image from 'next/image';

interface ProjectModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
  dict: any;
}

export default function ProjectModal({ project, isOpen, onClose, dict }: ProjectModalProps) {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-charcoal-900/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white dark:bg-charcoal-900 w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header / Image Area */}
        <div className="relative h-64 sm:h-80 w-full flex-shrink-0 bg-charcoal-100 dark:bg-charcoal-800">
          <Image 
            src={project.image_url} 
            alt={project.title}
            fill
            className="object-cover"
            unoptimized
          />
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 dark:bg-black/40 dark:hover:bg-black/60 backdrop-blur-md text-white p-2 rounded-full transition-colors z-10"
            aria-label={dict.close}
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/20 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="inline-block px-3 py-1 bg-construction-500 text-charcoal-950 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
              {project.category}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              {project.title}
            </h2>
          </div>
        </div>

        {/* Body Area */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Main Details */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-charcoal-900 dark:text-white mb-3 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-construction-500" />
                  {dict.projectDetail}
                </h3>
                <p className="text-charcoal-600 dark:text-charcoal-300 leading-relaxed text-lg">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Meta Info */}
            <div className="space-y-6 bg-charcoal-50 dark:bg-charcoal-800/50 p-6 rounded-2xl border border-charcoal-100 dark:border-charcoal-700 h-fit">
              <div>
                <span className="block text-sm font-medium text-charcoal-500 dark:text-charcoal-400 mb-1">
                  {dict.location}
                </span>
                <div className="flex items-center gap-2 text-charcoal-900 dark:text-white font-bold">
                  <MapPin className="w-4 h-4 text-construction-500" />
                  {project.location}
                </div>
              </div>
              
              <div>
                <span className="block text-sm font-medium text-charcoal-500 dark:text-charcoal-400 mb-1">
                  {dict.year}
                </span>
                <div className="flex items-center gap-2 text-charcoal-900 dark:text-white font-bold">
                  <Calendar className="w-4 h-4 text-construction-500" />
                  {project.completionYear}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
