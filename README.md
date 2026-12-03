# Kodion Softwares - Modern IT Company Website

A modern, responsive website built with Next.js, TypeScript, and Tailwind CSS featuring smooth animations and an intuitive user experience.

## Features

- **Modern Tech Stack**: Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4
- **Responsive Design**: Fully responsive layout that works seamlessly on all devices
- **Smooth Animations**: Beautiful animations powered by Framer Motion
- **Interactive Components**:
  - Hero section with animated background elements
  - Services showcase with hover effects
  - Portfolio section with category filtering
  - Testimonial slider with navigation
  - Contact form with validation
  - Responsive mobile navigation

## Project Structure

```
kodion-softwares/
├── app/
│   ├── layout.tsx         # Root layout with Header and Footer
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles and Tailwind config
├── components/
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Footer with contact info
│   ├── Hero.tsx           # Hero section
│   ├── Services.tsx       # Services showcase
│   ├── WhyChooseUs.tsx    # Company values section
│   ├── Portfolio.tsx      # Portfolio with filtering
│   ├── Testimonials.tsx   # Client testimonials slider
│   └── Contact.tsx        # Contact form
└── public/                # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd kodion-softwares
```

2. Install dependencies (already done):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [https://www.kodionsoftwares.com/](https://www.kodionsoftwares.com/) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Colors

The color scheme is defined in `app/globals.css` using Tailwind CSS v4's `@theme` directive:

- **Primary**: Blue (#0367bf) - Main brand color
- **Accent**: Orange (#ff8c00) - Call-to-action elements

To customize colors, edit the CSS custom properties in the `@theme` block.

### Content

Update the content in each component file:

- **Services**: Edit the `services` array in `components/Services.tsx`
- **Portfolio**: Update `portfolioItems` in `components/Portfolio.tsx`
- **Testimonials**: Modify `testimonials` in `components/Testimonials.tsx`
- **Contact Info**: Update contact details in `components/Footer.tsx` and `components/Contact.tsx`

### Images

Replace placeholder images in the `public/` directory:

- Add portfolio project images to `public/portfolio/`
- Update image paths in the Portfolio component

## Form Handling

The contact form currently logs data to the console. To integrate with a backend:

1. Create an API route in `app/api/contact/route.ts`
2. Update the `handleSubmit` function in `components/Contact.tsx`
3. Add your email service integration (e.g., SendGrid, Nodemailer)

Example API route:

```typescript
// app/api/contact/route.ts
export async function POST(request: Request) {
  const data = await request.json();
  // Add your email sending logic here
  return Response.json({ success: true });
}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

Build the production bundle:

```bash
npm run build
```

The build output will be in the `.next` directory.

## Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Font**: Geist Sans & Geist Mono

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

The website is optimized for performance with:

- Server-side rendering (SSR)
- Automatic code splitting
- Image optimization with Next.js Image component
- Lazy loading for animations
- Minimized CSS and JavaScript bundles

## SEO

Basic SEO setup is included:

- Meta tags in `app/layout.tsx`
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images (add your own)

To enhance SEO:

1. Add `robots.txt` and `sitemap.xml`
2. Implement structured data (JSON-LD)
3. Add Open Graph tags for social sharing
4. Set up Google Analytics

## Future Enhancements

Consider adding:

- [ ] Blog section with MDX
- [ ] Case studies page
- [ ] Team members section
- [ ] Dark mode toggle
- [ ] Multi-language support (i18n)
- [ ] CMS integration (Sanity, Contentful)
- [ ] Google Analytics/Tag Manager
- [ ] Loading states and skeleton screens
- [ ] 404 and error pages
- [ ] Sitemap generation

## License

This project is private and proprietary to Kodion Softwares.

## Support

For support, email info@kodionsoftwares.com or call 0172-4190614.

---

Built with ❤️ by Kodion Softwares
