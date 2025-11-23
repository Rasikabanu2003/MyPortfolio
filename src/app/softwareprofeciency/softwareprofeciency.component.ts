import { Component, OnInit } from '@angular/core';

interface Technology {
  id: number;
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-softwareproficiency',
  templateUrl: './softwareprofeciency.component.html',
  styleUrls: ['./softwareprofeciency.component.css']
})
export class SoftwareprofeciencyComponent implements OnInit {
  selectedTech: Technology | null = null;
  technologies: Technology[] = [];
  newTech: Technology = { id: 0, title: '', description: '', image: '' };

  ngOnInit() {
    const savedTechs = localStorage.getItem('technologies');
    if (savedTechs) {
      this.technologies = JSON.parse(savedTechs);
    } else {
      this.technologies = [
        {
          id: 1,
          title: 'Internet Technologies',
          description: 'HTML, CSS, JavaScript, and Angular for responsive web development.',
          image: 'assets/internet-tech.jpg'
        },
        {
          id: 2,
          title: '.NET Technology',
          description: 'Building web apps using ASP.NET Core, C#, and Entity Framework.',
          image: 'assets/dotnet-tech.jpg'
        },
        {
          id: 3,
          title: 'Database Management (DBMS)',
          description: 'Proficient in SQL Server, MySQL, and MongoDB for data handling.',
          image: 'assets/dbms-tech.jpg'
        }
      ];
      this.saveToLocalStorage();
    }
  }

  // Select one tech to show popup
  showDetails(tech: Technology) {
    this.selectedTech = tech;
  }

  // Close popup and show all cards again
  closeDetails() {
    this.selectedTech = null;
  }

  addTechnology() {
    if (!this.newTech.title || !this.newTech.description) return;
    this.newTech.id = this.technologies.length + 1;
    this.technologies.push({ ...this.newTech });
    this.saveToLocalStorage();
    this.newTech = { id: 0, title: '', description: '', image: '' };
  }

  saveToLocalStorage() {
    localStorage.setItem('technologies', JSON.stringify(this.technologies));
  }
}
