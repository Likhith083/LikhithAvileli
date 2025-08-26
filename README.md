# Likhith Reddy Avileli - Portfolio

Welcome to my personal portfolio website! This is a modern, responsive portfolio built with Next.js, TypeScript, and Tailwind CSS.

## 🌟 Live Demo

Visit my portfolio at: [https://likhith083.github.io/LikhithAvileli](https://likhith083.github.io/LikhithAvileli)

## 🚀 Features

- **Modern Design**: Clean and professional UI with smooth animations
- **Responsive**: Optimized for all devices and screen sizes
- **Performance**: Fast loading with Next.js optimization
- **SEO Friendly**: Proper meta tags and structured data
- **Dark/Light Mode**: Automatic theme detection
- **Interactive Elements**: Smooth scroll animations and hover effects

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS with custom animations
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Deployment**: GitHub Pages with GitHub Actions

## 📋 Sections

1. **Home**: Introduction and navigation to other sections
2. **Skills**: Technical skills and expertise areas
3. **Projects**: Showcase of my work and projects
4. **Resume**: Detailed professional experience and education
5. **Hobbies**: Personal interests and activities

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Likhith083/LikhithAvileli.git
cd LikhithAvileli
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:9002](http://localhost:9002) in your browser.

### Building for Production

```bash
npm run build
```

## 📝 Customization

### Personal Information

Update your personal information in `src/data/content.ts`:

```typescript
export const bioContent: Bio = {
  name: "Your Name",
  tagline: "Your Tagline",
  paragraph: "Your bio description",
  // ... other fields
};
```

### Projects

Add your projects to the `projectsData` array in the same file:

```typescript
export const projectsData: Project[] = [
  {
    id: '1',
    title: 'Project Title',
    description: 'Project description',
    imageUrl: 'project-image-url',
    tags: ['Tech1', 'Tech2'],
    link: 'project-link',
  },
  // ... more projects
];
```

## 🚀 Deployment

This portfolio is automatically deployed to GitHub Pages using GitHub Actions. The deployment workflow:

1. Triggers on push to main branch
2. Builds the Next.js application
3. Deploys to GitHub Pages

### Manual Deployment

If you need to deploy manually:

1. Build the project:
```bash
npm run build
```

2. The static files will be generated in the `out` directory
3. Deploy the `out` directory to your hosting service

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

This is a personal portfolio, but if you find any bugs or have suggestions, feel free to open an issue!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

- **LinkedIn**: [Likhith Avileli](https://www.linkedin.com/in/likhithavileli/)
- **GitHub**: [@Likhith083](https://github.com/Likhith083)
- **Email**: [Add your email here]

---

Made with ❤️ by Likhith Reddy Avileli
