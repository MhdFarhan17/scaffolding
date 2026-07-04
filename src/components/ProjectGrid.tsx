'use client';

import { useState } from 'react';
import { ProjectItem } from '@/types';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { projectsData } from '@/data/projects';

interface ProjectGridProps {
  dict: any;
}

export default function ProjectGrid({ dict }: ProjectGridProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleOpenModal = (project: ProjectItem) => {
    setSelectedProject(project);
    // Prevent scrolling on body when modal is open
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project) => (
          <ProjectCard 
            key={project.id} 
            project={project} 
            dict={dict} 
            onClick={() => handleOpenModal(project)} 
          />
        ))}
      </div>

      <ProjectModal 
        project={selectedProject} 
        isOpen={selectedProject !== null} 
        onClose={handleCloseModal}
        dict={dict}
      />
    </>
  );
}
