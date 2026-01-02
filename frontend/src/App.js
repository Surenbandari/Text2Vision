import React, { useState } from "react";
import "./App.css";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // AI generation state
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiVideoUrl, setAiVideoUrl] = useState("");
  const [aiImageUrl, setAiImageUrl] = useState("");
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiError, setAiError] = useState("");
  const [generationType, setGenerationType] = useState("video"); // "video" or "image"
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState(null);

  // Function for AI generation (video or image)
  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) return;
    
    setIsAiGenerating(true);
    setAiError("");
    
    try {
      const endpoint = generationType === "video" 
        ? 'http://localhost:3001/api/generate-ai-video'
        : 'http://localhost:3001/api/generate-ai-image';
        
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: aiPrompt }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Failed to generate ${generationType}`);
      }

      if (generationType === "video") {
        // Create blob URL from the video data
        const videoBlob = await response.blob();
        const videoUrl = URL.createObjectURL(videoBlob);
        setAiVideoUrl(videoUrl);
        setAiImageUrl(""); // Clear any previous image
      } else {
        // Create blob URL from the image data
        const imageBlob = await response.blob();
        const imageUrl = URL.createObjectURL(imageBlob);
        setAiImageUrl(imageUrl);
        setAiVideoUrl(""); // Clear any previous video
      }
      
      // Reset the textbox after successful generation
      setAiPrompt('');
    } catch (error) {
      console.error(`AI ${generationType} generation error:`, error);
      setAiError(error.message);
    } finally {
      setIsAiGenerating(false);
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleTypeChange = (type) => {
    setGenerationType(type);
    setAiVideoUrl("");
    setAiImageUrl("");
    setAiError("");
    setAiPrompt(""); // Reset textbox when switching types
  };

  const showResultModal = (content, type) => {
    setModalContent({ content, type });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalContent(null);
  };



  return (
    <div className={`App ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon-wrapper">
              <svg className="logo-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6Z" fill="currentColor"/>
                <path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H8V4H20V16Z" fill="currentColor"/>
                <path d="M12 6L9 9H11V14H13V9H15L12 6Z" fill="currentColor"/>
              </svg>
            </div>
            <h1>VideoCreator</h1>
          </div>
          <nav className="nav">
            <a href="#features" className="nav-link">Features</a>
            <a href="#pricing" className="nav-link">Pricing</a>
            <a href="#support" className="nav-link">Support</a>
            <button className="upgrade-btn">
              <svg className="crown-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
              </svg>
              Upgrade
            </button>
            <button className="theme-toggle" onClick={toggleTheme}>
              {isDarkMode ? (
                <svg className="sun-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="5" fill="currentColor"/>
                  <path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg className="moon-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" fill="currentColor"/>
                </svg>
              )}
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <div className="content-wrapper">
          <section className="hero">
            <div className="hero-content">
              <h2 className="hero-title">
                Create Videos & Images
                <span className="gradient-text"> in Minutes</span>
              </h2>
              <p className="hero-subtitle">
                Transform your ideas into professional videos and stunning images with AI-powered creation
              </p>
            </div>
          </section>

          {/* New AI Video Generation Section */}
          <section className="ai-creation-section">

            
            <div className="ai-input-section">
              <div className="type-toggle-section">
                <label className="section-label">Generation Type</label>
                <div className="toggle-switch">
                  <button
                    className={`toggle-btn ${generationType === "video" ? "active" : ""}`}
                    onClick={() => handleTypeChange("video")}
                  >
                    <svg className="toggle-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6Z" fill="currentColor"/>
                      <path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H8V4H20V16Z" fill="currentColor"/>
                    </svg>
                    Video
                  </button>
                  <button
                    className={`toggle-btn ${generationType === "image" ? "active" : ""}`}
                    onClick={() => handleTypeChange("image")}
                  >
                    <svg className="toggle-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 19V5C21 3.9 20.1 3 19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19ZM8.5 13.5L11 16.51L14.5 12L19 18H5L8.5 13.5Z" fill="currentColor"/>
                    </svg>
                    Image
                  </button>
                </div>
              </div>
              <label htmlFor="aiPrompt" className="section-label">
                {generationType === "video" ? "Video" : "Image"} Prompt
              </label>
              <textarea
                id="aiPrompt"
                className="main-input"
                placeholder={`Describe the ${generationType} you want to create... (e.g., 'A cat playing in a garden with butterflies')`}
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                rows={8}
              />
              <div className="input-footer">
                <div className="character-count">
                  {aiPrompt.length} characters
                </div>
                <button 
                  className={`generate-btn ${isAiGenerating ? 'generating' : ''} ${!aiPrompt.trim() ? 'disabled' : ''}`}
                  onClick={handleAiGenerate}
                  disabled={!aiPrompt.trim() || isAiGenerating}
                >
                  {isAiGenerating ? (
                    <>
                      <span className="spinner"></span>
                      Generating {generationType === "video" ? "Video" : "Image"}...
                    </>
                  ) : (
                    <>
                      <svg className="btn-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="currentColor"/>
                      </svg>
                      Generate AI {generationType === "video" ? "Video" : "Image"}
                    </>
                  )}
                </button>
              </div>
            </div>

            {aiError && (
              <div className="error-message">
                <svg className="error-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" strokeWidth="2"/>
                  <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" strokeWidth="2"/>
                </svg>
                {aiError}
              </div>
            )}

            {aiVideoUrl && (
              <div className="ai-result-section">
                <div className="result-header">
                  <h3>AI Generated Video</h3>
                  <p>Your video has been created successfully!</p>
                  <button 
                    className="view-result-btn"
                    onClick={() => showResultModal(aiVideoUrl, 'video')}
                  >
                    View Full Screen
                  </button>
                </div>
              </div>
            )}

            {aiImageUrl && (
              <div className="ai-result-section">
                <div className="result-header">
                  <h3>AI Generated Image</h3>
                  <p>Your image has been created successfully!</p>
                  <button 
                    className="view-result-btn"
                    onClick={() => showResultModal(aiImageUrl, 'image')}
                  >
                    View Full Screen
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Result Modal */}
          {showModal && modalContent && (
            <div className="modal-overlay" onClick={closeModal}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                {/* Close Button */}
                <button className="modal-close-btn" onClick={closeModal}>
                  <svg className="close-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {/* Content */}
                <div className="modal-body">
                  {modalContent.type === 'video' ? (
                    <div className="video-modal">
                      <video controls className="modal-video">
                        <source src={modalContent.content} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                      <div className="modal-actions">
                        <button 
                          className="modal-download-btn"
                          onClick={() => {
                            const link = document.createElement('a');
                            link.href = modalContent.content;
                            link.download = 'ai-generated-video.mp4';
                            link.click();
                          }}
                        >
                          <svg className="download-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          Download
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="image-modal">
                      <img src={modalContent.content} alt="AI Generated" className="modal-image" />
                      <div className="modal-actions">
                        <button 
                          className="modal-download-btn"
                          onClick={() => {
                            const link = document.createElement('a');
                            link.href = modalContent.content;
                            link.download = 'ai-generated-image.png';
                            link.click();
                          }}
                        >
                          <svg className="download-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          Download
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;
