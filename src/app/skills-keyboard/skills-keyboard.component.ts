import { Component } from '@angular/core';

interface SkillKey {
  name: string;
  // file in assets/images/skills, a key without an icon shows only its name
  icon?: string;
}

interface SkillRow {
  name: string;
  cssClass: string;
  keys: SkillKey[];
}

@Component({
  selector: 'app-skills-keyboard',
  templateUrl: './skills-keyboard.component.html',
  styleUrls: ['./skills-keyboard.component.scss']
})
export class SkillsKeyboardComponent {
  // kept in the code and not in Django, so it shows even if the server is down
  readonly rows: SkillRow[] = [
    {
      name: "AI and ML",
      cssClass: "row-ai",
      keys: [
        { name: "PyTorch", icon: "pytorch.svg" },
        { name: "RAG" },
        { name: "GNNs" },
        { name: "scikit-learn", icon: "scikitlearn.svg" },
        { name: "PyG" },
        { name: "MLflow" },
        { name: "Ray Tune" },
      ]
    },
    {
      name: "Backend",
      cssClass: "row-backend",
      keys: [
        { name: "Python", icon: "python.svg" },
        { name: "FastAPI", icon: "fastapi.svg" },
        { name: "Django", icon: "django.svg" },
        { name: "Flask", icon: "flask.svg" },
        { name: "PostgreSQL", icon: "postgresql.svg" },
        { name: "pgvector" },
        { name: "BM25" },
        { name: "MySQL", icon: "mysql.svg" },
      ]
    },
    {
      name: "Frontend",
      cssClass: "row-frontend",
      keys: [
        { name: "Angular", icon: "angular.svg" },
        { name: "React", icon: "react.svg" },
        { name: "TypeScript", icon: "typescript.svg" },
        { name: "JavaScript", icon: "javascript.svg" },
        { name: "HTML", icon: "html5.svg" },
        { name: "CSS", icon: "css3.svg" },
      ]
    },
    {
      name: "Tools",
      cssClass: "row-tools",
      keys: [
        { name: "Docker", icon: "docker.svg" },
        { name: "Git", icon: "git.svg" },
        { name: "Linux", icon: "linux.png" },
        { name: "Nginx", icon: "nginx.svg" },
        { name: "Google Cloud", icon: "googlecloud.svg" },
        { name: "Slurm" },
      ]
    },
  ];

  // Every key taps once per 14s loop. Starting each one 2.6s after the last
  // spreads the taps out, so the keyboard looks like someone is typing.
  tapDelay(rowIndex: number, keyIndex: number): string {
    const keysBefore = this.rows.slice(0, rowIndex).reduce((total, row) => total + row.keys.length, 0);
    return `${((keysBefore + keyIndex) * 2.6 % 14).toFixed(1)}s`;
  }
}
