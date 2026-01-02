#!/usr/bin/env python3
import sys
import base64
import io
from PIL import Image
import os

# Add the current directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

try:
    from diffusers import DiffusionPipeline
    import torch
except ImportError as e:
    print(f"Error importing required packages: {e}", file=sys.stderr)
    print("Please install required packages: pip install diffusers torch pillow", file=sys.stderr)
    sys.exit(1)

def generate_image(prompt):
    try:
        # Load the local Stable Diffusion model
        model_path = os.path.join(os.path.dirname(__file__), "models", "stable-diffusion-v1-4")
        
        if not os.path.exists(model_path):
            print(f"Model path not found: {model_path}", file=sys.stderr)
            print("Please ensure the model is downloaded to the correct location", file=sys.stderr)
            sys.exit(1)
        
        print(f"Loading model from: {model_path}", file=sys.stderr)
        
        # Check CUDA availability
        device = "cpu"
        if torch.cuda.is_available():
            device = "cuda"
            print(f"CUDA is available! Using GPU: {torch.cuda.get_device_name(0)}", file=sys.stderr)
            print(f"CUDA version: {torch.version.cuda}", file=sys.stderr)
            print(f"PyTorch version: {torch.__version__}", file=sys.stderr)
        else:
            print("CUDA not available, falling back to CPU", file=sys.stderr)
            print(f"PyTorch version: {torch.__version__}", file=sys.stderr)
        
        # Load the pipeline with device specification
        print("Loading Stable Diffusion pipeline...", file=sys.stderr)
        pipe = DiffusionPipeline.from_pretrained(
            model_path,
            torch_dtype=torch.float16 if device == "cuda" else torch.float32,
            safety_checker=None,
            requires_safety_checker=False
        )
        
        # Move to appropriate device
        pipe = pipe.to(device)
        print(f"Pipeline loaded and moved to: {device}", file=sys.stderr)
        
        # Enable memory efficient attention if using CUDA
        if device == "cuda":
            try:
                pipe.enable_attention_slicing()
                print("Memory efficient attention enabled", file=sys.stderr)
            except Exception as e:
                print(f"Could not enable attention slicing: {e}", file=sys.stderr)
        
        print(f"Generating image with prompt: {prompt}", file=sys.stderr)
        
        # Generate the image with appropriate settings
        with torch.no_grad():
            result = pipe(
                prompt, 
                num_inference_steps=40, 
                guidance_scale=7.5,
                height=512,
                width=512
            )
            image = result.images[0]
        
        print("Image generation completed successfully!", file=sys.stderr)
        
        # Create generated-images directory if it doesn't exist
        from datetime import datetime
        output_dir = os.path.join(os.path.dirname(__file__), "generated-images")
        if not os.path.exists(output_dir):
            os.makedirs(output_dir)
        
        # Generate filename with timestamp and sanitized prompt
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        safe_prompt = "".join(c for c in prompt[:50] if c.isalnum() or c in (' ', '-', '_')).rstrip()
        safe_prompt = safe_prompt.replace(' ', '_')
        filename = f"{timestamp}_{safe_prompt}.png"
        filepath = os.path.join(output_dir, filename)
        
        # Save image to file
        image.save(filepath, format='PNG')
        print(f"💾 Image saved to: {filepath}", file=sys.stderr)
        
        # Clean up old images (keep only latest 10)
        try:
            png_files = [f for f in os.listdir(output_dir) if f.endswith('.png')]
            if len(png_files) > 10:
                # Sort by modification time (newest first)
                png_files.sort(key=lambda x: os.path.getmtime(os.path.join(output_dir, x)), reverse=True)
                
                # Remove oldest files (keep only 10)
                files_to_remove = png_files[10:]
                for file_to_remove in files_to_remove:
                    old_filepath = os.path.join(output_dir, file_to_remove)
                    os.remove(old_filepath)
                    print(f"🗑️ Removed old image: {file_to_remove}", file=sys.stderr)
                
                print(f"📁 Storage cleaned: {len(png_files) - len(files_to_remove)} images remaining", file=sys.stderr)
        except Exception as cleanup_error:
            print(f"⚠️ Storage cleanup failed: {cleanup_error}", file=sys.stderr)
        
        # Convert PIL Image to base64
        buffer = io.BytesIO()
        image.save(buffer, format='PNG')
        image_bytes = buffer.getvalue()
        
        # Encode to base64
        base64_string = base64.b64encode(image_bytes).decode('utf-8')
        
        # Output the base64 string to stdout
        print(base64_string)
        
    except Exception as e:
        print(f"Error generating image: {e}", file=sys.stderr)
        import traceback
        print(f"Full error traceback: {traceback.format_exc()}", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python generate_image.py <prompt>", file=sys.stderr)
        sys.exit(1)
    
    prompt = sys.argv[1]
    generate_image(prompt)