#!/usr/bin/env python3
"""
CUDA Test Script
This script tests if CUDA is properly configured for PyTorch
"""

import sys

def test_cuda():
    try:
        import torch
        print("✅ PyTorch imported successfully")
        print(f"📦 PyTorch version: {torch.__version__}")
        
        if torch.cuda.is_available():
            print("🚀 CUDA is available!")
            print(f"🔧 CUDA version: {torch.version.cuda}")
            print(f"🎮 GPU count: {torch.cuda.device_count()}")
            
            for i in range(torch.cuda.device_count()):
                gpu_name = torch.cuda.get_device_name(i)
                gpu_memory = torch.cuda.get_device_properties(i).total_memory / 1e9
                print(f"   GPU {i}: {gpu_name} ({gpu_memory:.1f}GB)")
            
            # Test tensor operations on GPU
            print("\n🧪 Testing GPU operations...")
            x = torch.randn(1000, 1000).cuda()
            y = torch.randn(1000, 1000).cuda()
            z = torch.mm(x, y)
            print("✅ GPU tensor operations working!")
            
        else:
            print("❌ CUDA is not available")
            print("💡 This means image generation will be slower (CPU only)")
            
    except ImportError as e:
        print(f"❌ Failed to import PyTorch: {e}")
        print("💡 Please install PyTorch with CUDA support")
    except Exception as e:
        print(f"❌ Error testing CUDA: {e}")

if __name__ == "__main__":
    test_cuda()