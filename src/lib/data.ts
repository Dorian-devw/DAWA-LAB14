import { Project } from '@/types';

export const projects: Project[] = [

    {
        slug: 'fabulae',
        title: 'Fabulae - Plataforma Educativa Gamificada',
        description: 'Plataforma educativa con gamificación y recomendaciones pedagógicas por IA. Arquitectura Monorepo (Django, Spring Boot, React, Android).',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop',
        technologies: ['Python', 'Django', 'Java', 'Spring', 'React', 'Kotlin', 'PostgreSQL', 'Docker'],
        githubUrl: '',
        featured: true,
    },
    {
        slug: 'goleate',
        title: 'GOLEATE! - Predicciones FIFA',
        description: 'Plataforma web gamificada de predicciones deportivas con WebSockets, IA (Llama 3) y rankings dinámicos en tiempo real.',
        image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=1200&auto=format&fit=crop',
        technologies: ['Next.js', 'NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'Redis', 'Docker'],
        githubUrl: '',
        featured: true,
    },
    {
        slug: 'bookstore',
        title: 'Bookstore',
        description: 'Aplicación web para una librería en desarrollo',
        image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop',
        technologies: ['PHP', 'Blade', 'JavaScript', 'CSS'],
        githubUrl: 'https://github.com/Dorian-devw/Bookstore1',
        featured: true,
    },
    {
        slug: 'sistema-biblioteca',
        title: 'Sistema Biblioteca',
        description: 'Trabajo aplicativo del curso de Base de Datos 2024 - II',
        image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop',
        technologies: ['Java', 'SQL Server', 'Database'],
        githubUrl: 'https://github.com/Dorian-devw/sistema_biblioteca',
        featured: false,
    },
    {
        slug: 'euronic',
        title: 'Euronic',
        description: 'App de traducción en fase de pre-lanzamiento (Trabajo Real)',
        image: 'https://images.unsplash.com/photo-1555448248-2571daf6344b?q=80&w=1200&auto=format&fit=crop',
        technologies: ['Dart', 'C++', 'JavaScript'],
        githubUrl: 'https://github.com/moment27Q/Euronic',
        featured: false,
    },
    {
        slug: 'erp-barberias',
        title: 'ERP Peluquería MVP',
        description: 'Software de Planificación de Recursos Empresariales (ERP) para Barberías',
        image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1200&auto=format&fit=crop',
        technologies: ['TypeScript', 'CSS', 'Python', 'React'],
        githubUrl: 'https://github.com/moment27Q/peluqueriamvp',
        featured: false,
    },
    {
        slug: 'ecommerce',
        title: 'E-Commerce Platform',
        description: 'Plataforma de comercio electrónico (Trabajo Real)',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop',
        technologies: ['Next.js', 'TypeScript', 'Tailwind'],
        githubUrl: 'https://github.com/moment27Q/ecommerce-moment27Q.github.io',
        featured: false,
    },
    {
        slug: 'analista-opex-capex',
        title: 'Analista Opex Capex',
        description: 'Dashboard de análisis financiero (Trabajo Real)',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
        technologies: ['TypeScript', 'JavaScript', 'HTML'],
        githubUrl: 'https://github.com/moment27Q/analista',
        featured: false,
    },
];

export const personalInfo = {

    name: 'Frank Sinca',

    title: 'Full Stack Developer',

    description: 'Desarrollador apasionado por crear experiencias web excepcionales',

    email: 'tatadoston@gmail.com',

    github: 'https://github.com/Dorian-devw',

    linkedin: 'https://www.linkedin.com/in/frank-sinca',

    siteUrl: 'https://tuportafolio.com',

    avatar: '/CARA.png',

};