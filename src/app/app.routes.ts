import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
    title: 'Khai Ning (Mr KN) — Senior Full-Stack Engineer',
  },
  {
    path: 'story',
    loadComponent: () => import('./features/story/story.component').then((m) => m.StoryComponent),
    title: 'Experience — Khai Ning (Mr KN)',
  },
  {
    path: 'projects',
    loadComponent: () =>
      import('./features/projects/projects.component').then((m) => m.ProjectsComponent),
    title: 'Selected Work — Khai Ning (Mr KN)',
  },
  {
    path: 'capabilities',
    loadComponent: () =>
      import('./features/capabilities/capabilities.component').then((m) => m.CapabilitiesComponent),
    title: 'Capabilities — Khai Ning (Mr KN)',
  },
  {
    path: 'resume',
    loadComponent: () =>
      import('./features/resume/resume.component').then((m) => m.ResumeComponent),
    title: 'Resume — Khai Ning (Mr KN)',
  },
  {
    path: 'notes',
    loadComponent: () => import('./features/notes/notes.component').then((m) => m.NotesComponent),
    title: 'Technical Notes — Khai Ning (Mr KN)',
  },
  {
    path: 'notes/:id',
    loadComponent: () => import('./features/notes/notes.component').then((m) => m.NotesComponent),
    title: 'Technical Notes — Khai Ning (Mr KN)',
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./features/contact/contact.component').then((m) => m.ContactComponent),
    title: 'Contact — Khai Ning (Mr KN)',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: 'Page Not Found — Khai Ning (Mr KN)',
  },
];
