# Walid Siddig - Portfolio Website

A modern, responsive portfolio website for Data Scientists with a clean dark theme and GitHub integration.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark Theme**: Clean, professional dark color scheme
- **GitHub Integration**: Automatically loads your repositories and displays them as projects
- **Interactive Elements**: Smooth scrolling, animations, and hover effects
- **Contact Form**: Functional contact form that opens your email client
- **Resume Section**: Dedicated section for your resume/CV
- **Modern UI**: Beautiful gradients, glassmorphism effects, and smooth transitions

## Sections

1. **Hero Section**: Introduction with your name, title, and call-to-action buttons
2. **About**: Personal description and technical skills showcase
3. **Projects**: Dynamic project cards loaded from your GitHub repositories
4. **Resume**: Download link and experience timeline
5. **Contact**: Contact information and functional contact form

## Setup Instructions

### 1. Basic Setup
The website is ready to use! Simply open `index.html` in your browser.

### 2. Customize Your Information

#### Update Personal Details
Edit `index.html` to customize:
- Your name and title in the hero section
- About section content
- Contact information
- Experience timeline in the resume section

#### Add Your GitHub Username
To integrate your GitHub repositories:

1. Open `script.js`
2. Find the line: `showPlaceholderProjects();` (around line 200)
3. Replace it with: `loadGitHubProjects('YOUR_GITHUB_USERNAME');`

Example:
```javascript
// Replace this line
showPlaceholderProjects();

// With this
loadGitHubProjects('walidsiddig');
```

#### Add Your Professional Photo
1. Add your photo to the project folder
2. In `index.html`, find the `.image-placeholder` div in the hero section
3. Replace it with:
```html
<img src="your-photo.jpg" alt="Walid Siddig" class="hero-photo">
```
4. Add this CSS to `styles.css`:
```css
.hero-photo {
    width: 300px;
    height: 300px;
    border-radius: 20px;
    object-fit: cover;
    border: 2px solid rgba(0, 212, 255, 0.3);
}
```

#### Add Your Resume
1. Add your resume PDF to the project folder
2. In `index.html`, find the resume download link
3. Update the href: `href="your-resume.pdf"`

### 3. Deploy Your Website

#### Option 1: GitHub Pages (Free)
1. Create a new repository on GitHub
2. Upload all files to the repository
3. Go to repository Settings > Pages
4. Select "Deploy from a branch" and choose "main"
5. Your site will be available at `https://yourusername.github.io/repository-name`

#### Option 2: Netlify (Free)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your project folder
3. Your site will be deployed instantly

#### Option 3: Vercel (Free)
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Deploy with one click

## File Structure

```
portfolio-website/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md          # This file
```

## Customization Options

### Colors
The website uses a blue accent color (`#00d4ff`). To change it:
1. Open `styles.css`
2. Find and replace all instances of `#00d4ff` with your preferred color
3. Also update `#0099cc` (darker shade) accordingly

### Fonts
The website uses Inter font from Google Fonts. To change:
1. Update the Google Fonts link in `index.html`
2. Update the font-family in `styles.css`

### Layout
- Modify grid layouts in CSS for different arrangements
- Adjust spacing and padding as needed
- Add or remove sections by editing the HTML

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Features

- Optimized images and assets
- Smooth scrolling and animations
- Lazy loading for better performance
- Responsive images
- Minimal external dependencies

## Contact

For questions or support, email: Siddig.walid@gmail.com

## License

This project is open source and available under the MIT License.

---

**Note**: Remember to update the GitHub username in the JavaScript file to see your actual repositories instead of placeholder projects!
