'use client';

import { ProjectItem } from '@/types';
import Image from 'next/image';
import { MapPin, ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  project: ProjectItem;
  dict: any;
  onClick: () => void;
}

export default function ProjectCard({ project, dict, onClick }: ProjectCardProps) {
  return (
    <div 
      className="group bg-white dark:bg-charcoal-800 rounded-3xl overflow-hidden border border-charcoal-200 dark:border-charcoal-700 shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col h-full hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="relative h-56 w-full overflow-hidden bg-charcoal-100 dark:bg-charcoal-900">
        <Image
          src={project.image_url}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          unoptimized
        />
        <div className="absolute inset-0 bg-charcoal-900/20 group-hover:bg-transparent transition-colors duration-300" />
        
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 dark:bg-charcoal-900/90 backdrop-blur-sm text-charcoal-900 dark:text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
            {project.category}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-xs font-medium text-charcoal-500 dark:text-charcoal-400 mb-3">
          <MapPin className="w-3.5 h-3.5 text-construction-500" />
          <span>{project.location}</span>
          <span className="mx-1">•</span>
          <span>{project.completionYear}</span>
        </div>
        
        <h3 className="text-xl font-bold text-charcoal-900 dark:text-white mb-3 line-clamp-2 leading-tight group-hover:text-construction-500 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-charcoal-600 dark:text-charcoal-300 text-sm line-clamp-3 mb-6 flex-1">
          {project.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between text-sm font-bold text-charcoal-900 dark:text-white border-t border-charcoal-100 dark:border-charcoal-700 pt-4 group-hover:text-construction-500 transition-colors">
          <span>{dict.viewDetails}</span>
          <div className="w-8 h-8 rounded-full bg-charcoal-50 dark:bg-charcoal-900 flex items-center justify-center group-hover:bg-construction-500 group-hover:text-charcoal-950 transition-colors">
            <ExternalLink className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
