import { Component, OnInit } from '@angular/core';

interface Project {
  id: number;
  title: string;
  description: string;
  link: string;
  image: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  newProject: Project = { id: 0, title: '', description: '', link: '', image: '' };

  ngOnInit() {
    this.loadProjects();
  }

  // 🧩 Load projects from localStorage or set defaults
  loadProjects() {
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      this.projects = JSON.parse(savedProjects);
    } else {
      this.projects = [
        {
          id: 1,
          title: 'Portfolio Website',
          description: 'A responsive Angular portfolio site with routing and Bootstrap UI.',
          link: 'https://your-portfolio-link.com',
          image: 'assets/portfolio-bg.jpg'
        },
        {
          id: 2,
          title: 'E-Commerce App',
          description: 'An Angular & Node.js shopping platform with authentication.',
          link: 'https://github.com/your-repo-link',
          image: 'assets/ecommerce-bg.jpg'
        }
      ];
      this.saveProjects();
    }
  }

  // 💾 Save projects to localStorage
  saveProjects() {
    localStorage.setItem('projects', JSON.stringify(this.projects));
  }

  // ➕ Add new project
  addProject() {
    this.newProject.id = this.projects.length + 1;
    this.projects.push({ ...this.newProject });
    this.saveProjects(); // ✅ Save after adding
    this.newProject = { id: 0, title: '', description: '', link: '', image: '' };
  }

  // 🗑️ Optional: Delete a project
  deleteProject(id: number) {
    this.projects = this.projects.filter(p => p.id !== id);
    this.saveProjects();
  }
}
