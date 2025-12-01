import { useEffect } from "react";

export const useScreenshotProtectionOverlay = () => {
    useEffect(() => {
      const overlay = document.createElement('div');
      overlay.style.position = 'fixed';
      overlay.style.top = '0';
      overlay.style.left = '0';
      overlay.style.width = '100%';
      overlay.style.height = '100%';
      overlay.style.zIndex = '9998';
      overlay.style.pointerEvents = 'none';
      overlay.style.background = 'transparent';
      
      // Add subtle pattern that's hard to screenshot cleanly
      overlay.style.backgroundImage = `
        repeating-linear-gradient(
          45deg,
          rgba(255,255,255,0.05),
          rgba(255,255,255,0.05) 1px,
          transparent 1px,
          transparent 10px
        )
      `;
      
      document.body.appendChild(overlay);
      
      return () => {
        document.body.removeChild(overlay);
      };
    }, []);
  };

  export const useDynamicContentProtection = () => {
    useEffect(() => {
      let timeout;
      const blurContent = () => {
        document.body.style.filter = 'blur(3px)';
        document.body.style.transition = 'filter 0.3s';
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          document.body.style.filter = 'none';
        }, 3000);
      };
  
      // Detect potential screenshot attempts
      window.addEventListener('blur', blurContent);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
          blurContent();
        }
      });
  
      return () => {
        clearTimeout(timeout);
        window.removeEventListener('blur', blurContent);
        document.removeEventListener('visibilitychange', blurContent);
        document.body.style.filter = 'none';
      };
    }, []);
  };