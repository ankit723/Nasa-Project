# NASA Website Project

A beautiful, fully responsive NASA website with animated space elements, API integration, and admin dashboard.

## Features

### 🎨 Design & UI
- **Animated Space Background**: Floating planets with glowing effects and twinkling stars
- **Modern Gradient Design**: Purple/blue gradient theme throughout
- **Fully Mobile Responsive**: Optimized for all devices (desktop, tablet, mobile, landscape)
- **Smooth Animations**: Fade-in effects, hover states, and floating animations
- **Glass-morphism Effects**: Backdrop blur on cards and navigation

### 🚀 NASA API Integration
- **Mars Rovers Data**: Live data from Curiosity, Opportunity, Spirit, and Perseverance rovers
- **NASA Image Gallery**: Astronomy Picture of the Day (APOD) images
- **Famous Missions**: Historical and current NASA mission information
- **Fallback Data**: Graceful fallback when API is unavailable

### 📱 Pages
1. **Home Page (index.html)**
   - Hero section with call-to-action
   - NASA Space Center Research sections
   - Famous Successful Missions
   - Mars Rovers showcase
   - NASA Image Gallery
   - Current Projects & Upcoming Missions

2. **Login Page (login.html)**
   - User authentication with localStorage
   - Animated background

3. **Sign Up Page (signup.html)**
   - User registration with validation
   - Password confirmation
   - Animated background

4. **Admin Dashboard (admin.html)**
   - User management (view, add, delete)
   - Export users to CSV
   - Statistics dashboard
   - Admin-only access

### 🔐 Authentication
- **localStorage-based**: No backend required
- **Auto Admin Creation**: First signup creates admin user
- **Admin Credentials**: 
  - Email: `admin@nasa.gov`
  - Password: `admin123`

### 📊 Admin Features
- View all registered users
- Add new users manually
- Delete users (admin protected)
- Export user data to CSV
- Real-time statistics (total users, active sessions, database size)

## File Structure

```
wt_project/
├── index.html          # Main landing page
├── login.html          # Login page
├── signup.html         # Sign up page
├── admin.html          # Admin dashboard
├── css/
│   └── style.css       # All styles and animations
├── js/
│   ├── auth.js         # Authentication logic
│   ├── api.js          # NASA API integration
│   ├── main.js         # Main page functionality
│   └── admin.js        # Admin dashboard logic
└── README.md           # This file
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS with animations, gradients, and responsive design
- **JavaScript (ES6+)**: Vanilla JS, no frameworks
- **NASA Open APIs**: Mars Rover Photos API, APOD API
- **localStorage**: Client-side data persistence

## Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px
- **Landscape Mobile**: Special optimizations for landscape orientation

## CSS Features

### Animations
- `float`: Floating planets
- `twinkle`: Twinkling stars
- `fadeInUp`: Hero content entrance
- `pulse`: Status badges

### Responsive Techniques
- CSS Grid with `minmax()` and `min()`
- `clamp()` for responsive typography
- Flexbox for navigation
- Media queries for multiple breakpoints
- Mobile-first approach

### Visual Effects
- Backdrop filter blur
- Box shadows with gradients
- Transform transitions
- Gradient borders
- Hover scale effects

## NASA API

The website uses NASA's public APIs:
- **API Key**: `DEMO_KEY` (rate-limited)
- **Mars Rover Photos API**: `https://api.nasa.gov/mars-photos/api/v1/`
- **APOD API**: `https://api.nasa.gov/planetary/apod`

For production, register for a free API key at [api.nasa.gov](https://api.nasa.gov)

## Usage

1. **Open the Website**: 
   ```bash
   # Open index.html in a web browser
   open index.html
   ```

2. **Sign Up**: Create a new account
   - Navigate to Sign Up page
   - Fill in your details
   - Submit the form

3. **Login**: Access your account
   - Use your credentials
   - Or use admin credentials for admin access

4. **Admin Access**: 
   - Login with admin credentials
   - Click "Admin" in navigation
   - Manage users and view statistics

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Lazy loading for images
- Reduced planets on mobile
- Fewer stars on small screens
- Hardware-accelerated animations (transform, opacity)
- Efficient API error handling with fallbacks

## Team Members

1. **Umang Kumar Sahu** - 2301020404
2. **Ankit Biswas** - 2301020411
3. **Ashish Kandi** - 2301020413
4. **Anil Kumar Senapati** - 2301020409
5. **Sudhanshu Kumar** - 2301020403
6. **Sanskriti Kumari** - 2301020399

## License

© 2024 NASA - National Aeronautics and Space Administration

## Future Enhancements

- Real backend integration
- Database persistence
- More NASA APIs (Earth Imagery, NEO Feed, etc.)
- User profiles
- Favorite missions/images
- Dark/Light mode toggle
- Search functionality
- Comments system

