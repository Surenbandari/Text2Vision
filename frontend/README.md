# Text-Video Frontend

[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](../LICENSE)

A modern, responsive React frontend application for AI-powered text-to-video and text-to-image generation. Built with React 18 and featuring a beautiful, intuitive user interface with dark/light mode support.

## 🚀 Features

- **AI Content Generation**: Generate videos and images from text prompts
- **Modern UI/UX**: Clean, professional interface with smooth animations
- **Dark/Light Mode**: Toggle between themes for user preference
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Real-time Generation**: Live progress indicators and status updates
- **Full-screen Preview**: Modal view for generated content
- **Download Support**: Direct download of generated videos and images
- **Error Handling**: User-friendly error messages and retry options
- **Type Toggle**: Switch between video and image generation modes

## 📋 Prerequisites

- **Node.js** (v18.0.0 or higher)
- **npm** (v8.0.0 or higher)
- **Backend API** running on port 3001 (see [Backend README](../backend-express/README.md))

## 🛠️ Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

The application will open in your browser at `http://localhost:3000`.

## 🏃‍♂️ Available Scripts

### Development
```bash
npm start
```
Runs the app in development mode with hot reloading.

### Production Build
```bash
npm run build
```
Builds the app for production to the `build` folder.

### Testing
```bash
npm test
```
Launches the test runner in interactive watch mode.

### Eject (Advanced)
```bash
npm run eject
```
**Note: This is a one-way operation. Once you eject, you can't go back!**

## 🎨 User Interface

### Main Features

#### Header Navigation
- **Logo**: VideoCreator branding with animated icon
- **Navigation Links**: Features, Pricing, Support
- **Upgrade Button**: Premium features access
- **Theme Toggle**: Switch between dark and light modes

#### Content Generation Section
- **Type Toggle**: Switch between video and image generation
- **Prompt Input**: Large textarea for detailed descriptions
- **Character Counter**: Real-time character count
- **Generate Button**: AI-powered content creation
- **Progress Indicators**: Loading states and generation progress

#### Results Display
- **Preview Cards**: Generated content preview
- **Full-screen Modal**: Detailed view with controls
- **Download Options**: Direct file download
- **Error Messages**: Clear error reporting

### Design System

#### Color Scheme
- **Light Mode**: Clean whites and subtle grays
- **Dark Mode**: Deep blues and modern dark tones
- **Accent Colors**: Vibrant gradients for CTAs
- **Status Colors**: Green (success), Red (error), Blue (info)

#### Typography
- **Headings**: Bold, modern sans-serif
- **Body Text**: Clean, readable font stack
- **Code**: Monospace for technical content

#### Components
- **Buttons**: Rounded corners with hover effects
- **Inputs**: Clean borders with focus states
- **Modals**: Overlay with backdrop blur
- **Cards**: Subtle shadows and rounded corners

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the frontend directory for custom configuration:

```bash
# Backend API URL
REACT_APP_API_URL=http://localhost:3001

# Application settings
REACT_APP_APP_NAME=VideoCreator
REACT_APP_VERSION=1.0.0
```

### API Integration

The frontend communicates with the backend API through the following endpoints:

- **Video Generation**: `POST /api/generate-ai-video`
- **Image Generation**: `POST /api/generate-ai-image`
- **Health Check**: `GET /health`

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Optimizations
- Touch-friendly button sizes
- Optimized input fields
- Swipe gestures for navigation
- Reduced animation complexity

## 🎯 User Experience

### Generation Flow
1. **Select Type**: Choose between video or image generation
2. **Enter Prompt**: Describe the desired content
3. **Generate**: Click the generate button
4. **Wait**: Monitor progress with loading indicators
5. **Preview**: View generated content
6. **Download**: Save content to device

### Error Handling
- **Network Errors**: Clear messages for connection issues
- **API Errors**: Detailed error descriptions
- **Validation**: Real-time input validation
- **Retry Options**: Easy retry for failed generations

## 🔄 State Management

The application uses React's built-in state management:

- **useState**: Local component state
- **useEffect**: Side effects and API calls
- **Custom Hooks**: Reusable logic (if needed)

### State Structure
```javascript
{
  // UI State
  isDarkMode: boolean,
  showModal: boolean,
  modalContent: object,
  
  // Generation State
  generationType: 'video' | 'image',
  aiPrompt: string,
  isAiGenerating: boolean,
  aiError: string,
  
  // Results
  aiVideoUrl: string,
  aiImageUrl: string
}
```

## 🎨 Styling

### CSS Architecture
- **Component-scoped styles**: Each component has its own CSS
- **CSS Variables**: Consistent theming system
- **Responsive Design**: Mobile-first approach
- **Animation**: Smooth transitions and micro-interactions

### Theme System
```css
:root {
  /* Light theme variables */
  --primary-color: #007bff;
  --background-color: #ffffff;
  --text-color: #333333;
}

[data-theme="dark"] {
  /* Dark theme variables */
  --primary-color: #0d6efd;
  --background-color: #1a1a1a;
  --text-color: #ffffff;
}
```

## 🧪 Testing

### Test Structure
```
src/
├── App.test.js          # Main app tests
├── setupTests.js        # Test configuration
└── __tests__/           # Additional test files
```

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Deployment Options

#### Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `build`

#### Vercel
1. Import your project
2. Set framework preset: Create React App
3. Deploy automatically

#### Traditional Hosting
1. Run `npm run build`
2. Upload `build` folder contents
3. Configure server for SPA routing

## 🔧 Development Guidelines

### Code Style
- **ESLint**: Configured with React best practices
- **Prettier**: Code formatting (if configured)
- **Component Structure**: Functional components with hooks
- **File Naming**: PascalCase for components, camelCase for utilities

### Component Guidelines
```javascript
// Component structure
import React, { useState, useEffect } from 'react';
import './Component.css';

const Component = ({ prop1, prop2 }) => {
  // State declarations
  const [state, setState] = useState(initialValue);
  
  // Effects
  useEffect(() => {
    // Side effects
  }, [dependencies]);
  
  // Event handlers
  const handleEvent = () => {
    // Event logic
  };
  
  // Render
  return (
    <div className="component">
      {/* JSX content */}
    </div>
  );
};

export default Component;
```

## 🐛 Troubleshooting

### Common Issues

#### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### API Connection Issues
- Verify backend is running on port 3001
- Check CORS configuration
- Verify API endpoints are accessible

#### Performance Issues
- Use React DevTools Profiler
- Check for unnecessary re-renders
- Optimize large components

## 📊 Performance

### Optimization Strategies
- **Code Splitting**: Lazy load components
- **Memoization**: Use React.memo for expensive components
- **Bundle Analysis**: Analyze bundle size with webpack-bundle-analyzer
- **Image Optimization**: Compress and optimize assets

### Performance Metrics
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Contribution Guidelines
- Follow existing code style
- Add tests for new features
- Update documentation
- Ensure responsive design
- Test across browsers

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

## 🆘 Support

For support and questions:

1. Check the [Issues](../../issues) page
2. Review the component documentation
3. Test with the backend API
4. Verify browser compatibility

## 🔗 Related Projects

- [Backend API](../backend-express/README.md) - Express.js backend
- [Main Project](../README.md) - Complete project documentation
