# Text-Video Backend API

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.18+-blue.svg)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](../LICENSE)

A robust Express.js backend API for AI-powered text-to-video and text-to-image generation. This service integrates with Hugging Face's inference API and local Stable Diffusion models to provide seamless content generation capabilities.

## 🚀 Features

- **AI Video Generation**: Text-to-video using Hugging Face's text-to-video models
- **AI Image Generation**: Text-to-image using local Stable Diffusion v1.4
- **RESTful API**: Clean, well-documented endpoints
- **Error Handling**: Comprehensive error handling with detailed messages
- **Health Monitoring**: Built-in health checks and API testing endpoints
- **CORS Support**: Cross-origin resource sharing for frontend integration
- **Environment Configuration**: Secure environment variable management

## 📋 Prerequisites

- **Node.js** (v18.0.0 or higher)
- **npm** (v8.0.0 or higher)
- **Python** (v3.8 or higher) - for local image generation
- **CUDA-compatible GPU** (optional, for faster image generation)
- **Hugging Face API Token** - for video generation

## 🛠️ Installation

1. **Clone the repository and navigate to backend directory:**
   ```bash
   cd backend-express
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Set up Python environment (for image generation):**
   ```bash
   # Navigate to project root
   cd ..
   
   # Create virtual environment
   python -m venv venv
   
   # Activate virtual environment
   # Windows:
   venv\Scripts\activate
   # macOS/Linux:
   source venv/bin/activate
   
   # Install Python dependencies
   pip install -r backend-express/requirements.txt
   
   # Install PyTorch with CUDA support (recommended)
   pip install torch==2.1.0+cu121 torchvision==0.16.0+cu121 --index-url https://download.pytorch.org/whl/cu121
   ```

4. **Configure environment variables:**
   ```bash
   # Create .env file in backend-express directory
   touch .env
   
   # Add your Hugging Face token
   echo "HF_TOKEN=your_hugging_face_token_here" >> .env
   ```

## 🏃‍♂️ Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Manual Start
```bash
node index.js
```

## 🌐 Server Information

- **Port**: 3001
- **Base URL**: http://localhost:3001
- **Frontend URL**: http://localhost:3000 (React)

## 📚 API Endpoints

### Core Endpoints

#### Health Check
```http
GET /health
```
Returns server status and capabilities.

**Response:**
```json
{
  "status": "healthy",
  "service": "text-video-backend",
  "capabilities": ["video-generation", "image-generation"],
  "timestamp": "2025-01-27T10:30:00.000Z"
}
```

#### AI Video Generation
```http
POST /api/generate-ai-video
Content-Type: application/json

{
  "prompt": "A cat playing in a garden with butterflies"
}
```

**Response:** Video file (MP4 format)

#### AI Image Generation
```http
POST /api/generate-ai-image
Content-Type: application/json

{
  "prompt": "A serene mountain landscape at sunset"
}
```

**Response:** Image file (PNG format)

### Testing Endpoints

#### Test Hugging Face Token
```http
GET /api/test-hf-token
```
Verifies if the Hugging Face API token is properly configured.

#### Test Hugging Face API
```http
GET /api/test-hf-api
```
Tests direct communication with Hugging Face API.

#### Test Image Generation
```http
GET /api/test-image-gen
```
Generates a test image to verify the image generation pipeline.

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `HF_TOKEN` | Hugging Face API token for video generation | Yes | - |
| `PORT` | Server port | No | 3001 |

### Model Configuration

The backend uses the following models:

- **Video Generation**: `ali-vilab/text-to-video-ms-1.7b`
- **Image Generation**: Local Stable Diffusion v1.4

## 📝 Usage Examples

### Generate a Video
```bash
curl -X POST http://localhost:3001/api/generate-ai-video \
  -H "Content-Type: application/json" \
  -d '{"prompt": "A dog running through a field of flowers"}' \
  --output generated_video.mp4
```

### Generate an Image
```bash
curl -X POST http://localhost:3001/api/generate-ai-image \
  -H "Content-Type: application/json" \
  -d '{"prompt": "A futuristic city skyline at night"}' \
  --output generated_image.png
```

### Check Health
```bash
curl http://localhost:3001/health
```

## 🛡️ Error Handling

The API provides detailed error messages for various scenarios:

- **400 Bad Request**: Missing or invalid prompt
- **401 Unauthorized**: Invalid Hugging Face API token
- **429 Too Many Requests**: API rate limit exceeded
- **500 Internal Server Error**: Server-side errors with detailed messages

### Error Response Format
```json
{
  "error": "Detailed error message",
  "details": "Additional error information (optional)"
}
```

## 🔄 Development

### Project Structure
```
backend-express/
├── index.js                 # Main server file
├── generate_image.py        # Python script for image generation
├── models/                  # Local AI models
│   └── stable-diffusion-v1-4/
├── generated-images/        # Generated image storage
├── package.json            # Node.js dependencies
├── requirements.txt        # Python dependencies
└── README.md              # This file
```

### Adding New Features

1. **New API Endpoints**: Add routes in `index.js`
2. **New AI Models**: Update model paths and configurations
3. **New Dependencies**: Update `package.json` or `requirements.txt`

### Debugging

Enable debug logging by setting environment variables:
```bash
DEBUG=* npm run dev
```

## 🚀 Performance Optimization

### For Image Generation
- **GPU Acceleration**: Ensure CUDA is properly installed
- **Memory Management**: The pipeline uses attention slicing for memory efficiency
- **Model Caching**: Models are loaded once and reused

### For Video Generation
- **Timeout Configuration**: 2-minute timeout for video generation
- **Error Retry**: Built-in retry logic for API failures

## 🔒 Security Considerations

- **API Token Security**: Store Hugging Face tokens in environment variables
- **Input Validation**: All prompts are validated before processing
- **CORS Configuration**: Properly configured for frontend integration
- **Error Information**: Sensitive information is not exposed in error messages

## 📊 Monitoring

The backend includes several monitoring endpoints:

- `/health` - Basic health check
- `/api/test-hf-token` - Token validation
- `/api/test-hf-api` - API connectivity test
- `/api/test-image-gen` - Image generation test

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

## 🆘 Support

For support and questions:

1. Check the [Issues](../../issues) page
2. Review the API documentation above
3. Test endpoints using the provided examples
4. Verify environment configuration

## 🔗 Related Projects

- [Frontend Application](../frontend/README.md) - React frontend for this API
- [Main Project](../README.md) - Complete project documentation