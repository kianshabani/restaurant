# Élégance - Fine Dining Restaurant Website

A sophisticated, modern restaurant website built with React, featuring elegant design, interactive menu, and a functional shopping cart system. Perfect for showcasing a high-end dining establishment.

## 🌟 Features

- **Sophisticated Design**: Clean, modern interface with elegant typography and refined color scheme
- **Interactive Menu**: Browse dishes by category with beautiful food images
- **Shopping Cart**: Add items, adjust quantities, and view totals
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Subtle transitions and hover effects for enhanced user experience
- **Contact Form**: Functional contact form for customer inquiries
- **Professional Branding**: Elegant "Élégance" branding with fine dining aesthetic

## 🎨 Design Features

### Color Scheme
- **Primary**: Deep red (#e74c3c) for accents and call-to-action buttons
- **Secondary**: Dark blue-gray (#2c3e50) for text and headings
- **Neutral**: Light grays (#f8f9fa, #ecf0f1) for backgrounds
- **Typography**: Playfair Display for headings, Montserrat for body text

### Typography
- **Headings**: Playfair Display (serif) for elegant, sophisticated look
- **Body Text**: Montserrat (sans-serif) for excellent readability
- **Icons**: Font Awesome for consistent, professional iconography

### Animations
- Smooth hover effects on buttons and cards
- Subtle transitions for enhanced user experience
- Elegant loading states and micro-interactions

## 🛠️ Technology Stack

- **Frontend**: React 19.1.1
- **Styling**: CSS3 with modern features (Grid, Flexbox, Custom Properties)
- **Icons**: Font Awesome 6.0.0
- **Fonts**: Google Fonts (Playfair Display, Montserrat)
- **Build Tool**: Create React App

## 📁 Project Structure

```
restaurant/
├── public/
│   ├── images/          # Food images (SVG placeholders)
│   ├── index.html
│   └── ...
├── src/
│   ├── components/      # React components
│   │   ├── Header.js    # Navigation header
│   │   ├── Hero.js      # Hero section
│   │   ├── Menu.js      # Menu with categories
│   │   ├── Cart.js      # Shopping cart modal
│   │   ├── About.js     # About section
│   │   ├── Contact.js   # Contact form
│   │   └── *.css        # Component styles
│   ├── App.js           # Main application component
│   ├── App.css          # Global styles
│   └── index.js         # Application entry point
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd restaurant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the website

## 🎯 Key Components

### Header Component
- Fixed navigation with elegant logo
- Smooth scrolling navigation links
- Shopping cart icon with item count badge
- Responsive design for mobile devices

### Hero Section
- Sophisticated hero with elegant typography
- Call-to-action buttons for menu and reservations
- Animated background pattern
- Professional restaurant messaging

### Menu Component
- Category-based filtering (All, Appetizers, Main Course, Desserts)
- Beautiful food images with descriptions
- Add to cart functionality
- Responsive grid layout

### Shopping Cart
- Modal overlay with elegant design
- Item quantity controls
- Real-time total calculation
- Continue shopping and checkout options

### About Section
- Restaurant story and features
- Statistics with elegant styling
- Professional presentation of restaurant highlights

### Contact Section
- Contact information with icons
- Functional contact form
- Professional business hours and details

## 🎨 Customization

### Colors
Update the color scheme in `src/App.css`:
```css
:root {
  --primary-color: #e74c3c;
  --secondary-color: #2c3e50;
  --accent-color: #c0392b;
  --background-light: #f8f9fa;
  --text-muted: #7f8c8d;
}
```

### Typography
Modify fonts in `src/App.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap');
```

### Menu Items
Update menu items in `src/components/Menu.js`:
```javascript
const menuItems = [
  {
    id: 1,
    name: "Your Dish Name",
    description: "Your dish description",
    price: 24.99,
    category: "main",
    image: "/images/your-image.svg",
    spicy: false
  }
  // Add more items...
];
```

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy automatically on push to main branch

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts to deploy

## 🔧 Development

### Available Scripts
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

### Code Style
- Use consistent indentation (2 spaces)
- Follow React best practices
- Use semantic HTML elements
- Implement responsive design principles

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support, please contact:
- Email: info@elegance-restaurant.com
- Phone: +1 (555) 123-4567

---

**Élégance** - Where Culinary Art Meets Sophistication
