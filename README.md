# Daniel Mag Obontuaren Ltd — website

Plain HTML, CSS and JavaScript. No build step. Open index.html, or use VS Code's Live Server extension.

## Files
- index.html: all home page sections.
- css/styles.css: shared styles, colours in :root (charcoal sections, DMO logo blue accent), buttons and animations.
- css/home.css: home page section styles.
- css/mobile.css: phone and tablet layout for every page, loaded last. Change tablet sizes (768 to 991px) and phone sizes (up to 767px) here.
- _backup-original/: the site before the redesign. Kept on the original computer only, not in git.
- products.html + css/products.css + js/products.js: product catalogue (edit CATALOGUE), filters, search and quote list. Header and footer are copies of the ones in index.html, so change both.
- services.html + css/services.css: services page. Its cards use the same SERVICES list as the homepage. The "How we work" section is a copy of the homepage one.
- about.html + css/about.css: about page. Counters (years, services, product types) are typed in the HTML, so update them if the services or product lists change. "Core values" and the logos are copies of the homepage ones.
- contact.html + css/contact.css: contact page. The form opens the visitor's email app, like the quote form.
- service-*.html + css/service-detail.css: one page per service (nine), opened from the service cards. Their links are in SERVICES in js/main.js.
- blog.html + css/blog.css: one featured article at the top, then the list. To feature another article, swap it with one in the list. Each article is its own page, blog-*.html. The homepage shows three of the four article cards; the list page and each "Related articles" row have copies. Header and footer are copies too.
- js/main.js: services list (edit SERVICES), hero slider, scroll animations, process panels, sliders and the quote form. Set EMAIL at the top.
- img/: logo.png included; see img/README.md for the photo names.

## Before launch
1. Test both phone numbers (they are in every footer and on the contact page card).
2. Confirm with the client that every company in the homepage logo row is a customer and that its logo may be shown (img/client-*).
3. Swap stock photos for the client's own where possible (img/README.md).
   Have the client read all nine service pages and confirm each one describes work they really do.
4. Confirm the "15+ years" figure and the six industries on the About page.
5. Confirm the product list with the client, and have someone technical read the blog posts.
6. Point the quote form and the contact form at a real inbox (Formspree or Netlify Forms) once hosted.
7. A business email on their own domain (e.g. sales@danielmag.com) looks more credible than Gmail.
