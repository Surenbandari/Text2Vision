// Load environment variables from .env file
require('dotenv').config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Environment variable for Hugging Face token
const HF_TOKEN = process.env.HF_TOKEN;

// AI video generation endpoint
app.post('/api/generate-ai-video', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || !prompt.trim()) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  if (!HF_TOKEN) {
    return res.status(500).json({
      error: "Hugging Face API token not found. Please check your .env file."
    });
  }

  try {
    // Use a working Hugging Face text-to-video model
    console.log('🎬 Generating video with prompt:', prompt);
    
    const response = await axios.post(
      'https://api-inference.huggingface.co/models/ali-vilab/text-to-video-ms-1.7b',
      { inputs: prompt },
      {
        headers: {
          'Authorization': `Bearer ${HF_TOKEN}`,
          'Content-Type': 'application/json'
        },
        responseType: 'arraybuffer',
        timeout: 120000 // 2 minutes timeout for video generation
      }
    );

    res.setHeader('Content-Type', 'video/mp4');
    res.send(response.data);

  } catch (err) {
    console.error('Video generation error:', err);

    let errorMessage = 'Video generation failed';

    if (err.response) {
      const status = err.response.status;
      if (status === 401) {
        errorMessage = 'Invalid Hugging Face API token. Please check your token.';
      } else if (status === 429) {
        errorMessage = 'API rate limit exceeded. Please try again later.';
      } else if (status === 503) {
        errorMessage = 'Model is currently loading. Please try again in a few minutes.';
      } else if (err.response.data && typeof err.response.data === "object") {
        errorMessage = err.response.data.error || err.response.data.message || errorMessage;
      } else {
        errorMessage = `API Error (${status}): ${err.response.statusText}`;
      }
    } else if (err.request) {
      errorMessage = 'No response received from Hugging Face API. Please check your internet connection.';
    } else {
      errorMessage = err.message || errorMessage;
    }

    res.status(500).json({ error: errorMessage });
  }
});

// AI image generation endpoint
app.post('/api/generate-ai-image', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || !prompt.trim()) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  // Note: Using local model, no HF token required for image generation

  try {
    console.log(`🖼️ Generating image with prompt: "${prompt}"`);
    
    // Use local Stable Diffusion model
    const { spawn } = require('child_process');
    const path = require('path');
    
    // Path to the Python script that will handle image generation
    const pythonScript = path.join(__dirname, 'generate_image.py');
    
    // Spawn Python process to generate image (use venv Python)
    const pythonPath = path.join(__dirname, '..', 'venv', 'Scripts', 'python.exe');
    const pythonProcess = spawn(pythonPath, [pythonScript, prompt]);
    
    let imageData = '';
    let errorData = '';
    
    // Collect image data
    pythonProcess.stdout.on('data', (data) => {
      imageData += data;
    });
    
    // Collect error data
    pythonProcess.stderr.on('data', (data) => {
      errorData += data;
    });
    
    // Handle process completion
    pythonProcess.on('close', (code) => {
      if (code === 0 && imageData) {
        try {
          // Convert base64 string back to buffer
          const imageBuffer = Buffer.from(imageData.trim(), 'base64');
          console.log(`✅ Image generated successfully. Size: ${imageBuffer.length} bytes`);
          
          res.setHeader('Content-Type', 'image/png');
          res.send(imageBuffer);
        } catch (parseErr) {
          console.error('❌ Error parsing image data:', parseErr);
          if (!res.headersSent) {
            res.status(500).json({ error: 'Failed to parse generated image' });
          }
        }
      } else {
        console.error('❌ Python process failed with code:', code);
        console.error('❌ Error output:', errorData);
        if (!res.headersSent) {
          res.status(500).json({ 
            error: 'Image generation failed', 
            details: errorData || 'Unknown error occurred' 
          });
        }
      }
    });
    
    // Handle process errors
    pythonProcess.on('error', (err) => {
      console.error('❌ Failed to start Python process:', err);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Failed to start image generation process' });
      }
    });

  } catch (err) {
    console.error('❌ Image generation error:', err);
    
    let errorMessage = 'Image generation failed';

    if (err.response) {
      const status = err.response.status;
      if (status === 401) {
        errorMessage = 'Invalid Hugging Face API token. Please check your token.';
      } else if (status === 429) {
        errorMessage = 'API rate limit exceeded. Please try again later.';
      } else if (status === 503) {
        errorMessage = 'Model is currently loading. Please try again in a few minutes.';
      } else if (err.response.data && typeof err.response.data === "object") {
        errorMessage = err.response.data.error || err.response.data.message || errorMessage;
      } else {
        // Handle case where err.response.data might be a string or buffer
        try {
          const errorData = err.response.data.toString();
          errorMessage = `API Error (${status}): ${errorData}`;
        } catch (e) {
          errorMessage = `API Error (${status}): ${err.response.statusText}`;
        }
      }
    } else if (err.request) {
      errorMessage = 'No response received from Hugging Face API. Please check your internet connection.';
    } else {
      errorMessage = err.message || errorMessage;
    }

    res.status(500).json({ error: errorMessage });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'text-video-backend',
    capabilities: ['video-generation', 'image-generation'],
    timestamp: new Date().toISOString()
  });
});

// Get list of generated images
app.get('/api/generated-images', (req, res) => {
  try {
    const fs = require('fs');
    const path = require('path');
    
    const imagesDir = path.join(__dirname, 'generated-images');
    
    if (!fs.existsSync(imagesDir)) {
      return res.json({ images: [] });
    }
    
    const files = fs.readdirSync(imagesDir)
      .filter(file => file.endsWith('.png'))
      .map(file => {
        const filePath = path.join(imagesDir, file);
        const stats = fs.statSync(filePath);
        return {
          filename: file,
          url: `/api/generated-images/${file}`,
          size: stats.size,
          created: stats.birthtime
        };
      })
      .sort((a, b) => new Date(b.created) - new Date(a.created)); // Sort by newest first
    
    res.json({ images: files });
  } catch (error) {
    console.error('Error listing generated images:', error);
    res.status(500).json({ error: 'Failed to list generated images' });
  }
});

// Serve generated images
app.use('/api/generated-images', express.static(path.join(__dirname, 'generated-images')));

// Test endpoint to verify HF token
app.get('/api/test-hf-token', (req, res) => {
  if (!HF_TOKEN) {
    return res.status(500).json({
      error: "Hugging Face API token not found. Please check your .env file."
    });
  }
  
  res.json({
    status: 'success',
    message: 'HF Token is present',
    tokenLength: HF_TOKEN.length,
    tokenPreview: HF_TOKEN.substring(0, 10) + '...'
  });
});

// Test endpoint to directly test HF API
app.get('/api/test-hf-api', async (req, res) => {
  if (!HF_TOKEN) {
    return res.status(500).json({
      error: "Hugging Face API token not found. Please check your .env file."
    });
  }

  try {
    console.log('🧪 Testing HF API directly...');
    
    // Test with a simple model status check
    const response = await axios.get(
      'https://api-inference.huggingface.co/models/CompVis/stable-diffusion-v1-4',
      {
        headers: {
          'Authorization': `Bearer ${HF_TOKEN}`
        }
      }
    );

    console.log('✅ HF API test successful:', response.status);
    
    res.json({
      status: 'success',
      message: 'HF API is working',
      modelStatus: response.status,
      modelInfo: response.data
    });

  } catch (err) {
    console.error('❌ HF API test failed:', err);
    
    res.status(500).json({
      error: 'HF API test failed',
      details: {
        message: err.message,
        status: err.response?.status,
        statusText: err.response?.statusText
      }
    });
  }
});

// Simple test endpoint for image generation
app.get('/api/test-image-gen', async (req, res) => {
  if (!HF_TOKEN) {
    return res.status(500).json({
      error: "Hugging Face API token not found. Please check your .env file."
    });
  }

  try {
    console.log('🧪 Testing image generation with simple prompt...');
    
    const response = await axios.post(
      'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2-1',
      { inputs: "A simple red circle" },
      {
        headers: {
          'Authorization': `Bearer ${HF_TOKEN}`,
          'Content-Type': 'application/json'
        },
        responseType: 'arraybuffer',
        timeout: 30000
      }
    );

    console.log('✅ Test image generation successful!');
    
    res.setHeader('Content-Type', 'image/png');
    res.send(response.data);

  } catch (err) {
    console.error('❌ Test image generation failed:', err);
    
    res.status(500).json({
      error: 'Test image generation failed',
      details: {
        message: err.message,
        status: err.response?.status,
        statusText: err.response?.statusText
      }
    });
  }
});

app.listen(3001, () => {
  console.log("🚀 Backend running on port 3001");
  console.log("📱 Frontend URLs:");
  console.log("   React: http://localhost:3000");
  console.log("🔗 API Endpoints:");
  console.log("   Video Generation: POST /api/generate-ai-video");
  console.log("   Image Generation: POST /api/generate-ai-image");
  console.log("   Health Check: GET /health");
  console.log("   Test HF Token: GET /api/test-hf-token");
  console.log("   Test HF API: GET /api/test-hf-api");
  console.log("   Test Image Gen: GET /api/test-image-gen");
  console.log(`🔑 HF Token Status: ${HF_TOKEN ? '✅ Present' : '❌ Missing'}`);
});
