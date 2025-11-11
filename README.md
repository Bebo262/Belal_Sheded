# Belal Sheded - Portfolio Website

A modern, responsive portfolio website showcasing my work as a Web Developer and Business Information Systems undergraduate.

## 🚀 Live Site

[View Portfolio](https://bebo262.github.io/portfolio/)

## 📋 About

This is a static portfolio website built with:
- **HTML5** - Semantic markup
- **CSS3** - Custom styling with CSS variables and animations
- **Bootstrap 5.3** - Responsive framework (CDN)
- **Vanilla JavaScript** - No build tools required
- **EmailJS** - Contact form integration

## 🏗️ Project Structure

```
/
├── index.html              # Main HTML file
├── favicon.ico            # Site favicon
├── main.css               # All styles
├── main.js                # All JavaScript
├── projects.json          # Projects data
├── Belal-cv.pdf           # Resume/CV
├── README.md              # Project documentation
│
└── *.png                  # All project images (in root)
    # Images prefixed by project: cairo-code-*, technews-*, 
    # pulse-*, kitchenware-*, frenzy-*
```

## 🛠️ Local Development

### Prerequisites

- A modern web browser
- A local web server (optional, for testing)

### Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/bebo262/portfolio.git
   cd portfolio
   ```

2. **Serve the files:**
   
   **Option A: Using Python (if installed):**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   
   **Option B: Using Node.js (if installed):**
   ```bash
   npx http-server
   ```
   
   **Option C: Using VS Code Live Server:**
   - Install the "Live Server" extension
   - Right-click on `index.html` and select "Open with Live Server"

3. **Open in browser:**
   Navigate to `http://localhost:8000` (or the port shown by your server)

## 📦 Deployment to GitHub Pages

This site is configured to deploy automatically from the `main` branch:

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Update portfolio"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Navigate to **Settings** → **Pages**
   - Under **Source**, select **Deploy from a branch**
   - Choose **main** branch and **/ (root)** folder
   - Click **Save**

3. **Access your site:**
   Your site will be available at: `https://bebo262.github.io/portfolio/`

## ✨ Features

- ✅ Fully responsive design (mobile-first)
- ✅ Dark/Light theme toggle
- ✅ Smooth scrolling and animations
- ✅ Contact form with EmailJS integration
- ✅ SEO optimized (meta tags)
- ✅ Accessible (ARIA labels, semantic HTML)
- ✅ Fast loading (optimized images, lazy loading)

## 📝 Content

### Contact Information
- **Email:** belal.sheded111@gmail.com
- **Phone:** +20 122 665 5987
- **GitHub:** [@Bebo262](https://github.com/Bebo262)
- **LinkedIn:** [belalshedeed](https://www.linkedin.com/in/belalshedeed/)

### Featured Projects
- [Cairo Code](https://bebo262.github.io/CairoCode/) - Marketing agency for medical field
- [TechNews](https://bebo262.github.io/TechNews/) - Online newspaper startup
- [Pulse](https://bebo262.github.io/marketing/) - Marketing agency website
- [Luxury Kitchenware](https://bebo262.github.io/Kitchenware/) - B2B wooden kitchenware company
- [Frenzy](https://bebo262.github.io/Frenzy/) - Gaming center platform

## 🔧 Configuration

### EmailJS Setup
The contact form uses EmailJS for email delivery. Configuration is in `main.js`:
- Service ID: `service_slt29ym`
- Template ID: `template_h3wzwvr`
- Public Key: `2XEwcLB8xAe4ZB6zK`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Belal Sheded**
- 4th-year Business Information Systems undergraduate
- Web Developer
- IT Maintenance & Helpdesk specialist (1 year at Raneen Company)

---

Made with ❤️ using HTML, CSS, and JavaScript
