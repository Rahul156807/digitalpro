
# DigitalPro Static Website

## Project Overview

This is a modular static website project. It includes multiple HTML pages, reusable components, and JavaScript for interactivity.

## Structure

- Main pages: `index.html`, `about.html`, `contact.html`, `portfolio.html`, `services.html`
- Shared components: `components/navbar.html`, `components/footer.html`
- Scripts: `scripts/animations.js`, `scripts/contact.js`, `scripts/components/loader.js`

## Editing the Project

You can edit the code using any text editor or IDE. Simply open the files you wish to modify and save your changes.

## Technologies Used

- HTML
- CSS
- JavaScript

## Deployment

To deploy, upload the contents of the `digitalpro` folder to any static web hosting service (such as GitHub Pages, Netlify, Vercel, or your own web server).

## Customization

Feel free to modify the pages, components, and scripts to suit your needs. No build tools or frameworks are required.

## How to Run the Project Locally

You can run this static website on your computer in two ways:

### 1. Open Directly in Browser

- Navigate to the `digitalpro` folder.
- Double-click `index.html` (or right-click and choose "Open with" your browser).
- The website will open in your default browser.

### 2. Use a Local Web Server (Recommended for Development)

Running a local server allows you to navigate between pages and use JavaScript features that require HTTP.

#### Using Python (if installed):

Open a terminal in the `digitalpro` folder and run:

```
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000) in your browser.

#### Using Node.js (if installed):

Install the `serve` package globally:

```
npm install -g serve
```

Then run:

```
serve .
```

Visit the provided local URL in your browser.

**Important:**
For full functionality (loading navbar/footer and all scripts), you must use a local web server. Opening the HTML file directly (double-clicking) will not work for dynamic features due to browser security restrictions.

**Quick Start (Recommended):**
1. Open PowerShell in your `digitalpro` folder.
2. Run:
	```
	python -m http.server 8000
	```
3. Open your browser and go to:
	[http://localhost:8000/digitalpro/index.html](http://localhost:8000/digitalpro/index.html)

Your site will now load correctly with all components and scripts working.

#### Using VS Code Extensions:

You can use extensions like "Live Server" to run and preview your site directly from VS Code.

## Project Instructions

- All main pages are in the root of the `digitalpro` folder.
- Shared components (navbar, footer) are in the `components` folder and can be included in your HTML files.
- JavaScript files for animations and contact form logic are in the `scripts` folder.
- You can customize styles by editing the CSS in your HTML files or adding new CSS files.

## Troubleshooting

- If you do not see expected behavior, make sure you are running the site via a local server (see above).
- For any issues with JavaScript, check your browser console for errors.

## License

This project is open for personal and educational use. You may modify and distribute it as needed.
