import { useCallback, useRef } from 'react';

export const useResize = ({ onResize }) => {
  const isResizing = useRef(false);
  const startX = useRef(0);

  const startResize = useCallback((e) => {
    isResizing.current = true;
    startX.current = e.clientX;
    
    const handleMouseMove = (e) => {
      if (!isResizing.current) return;
      
      const delta = e.clientX - startX.current;
      onResize(delta);
      startX.current = e.clientX;
    };

    const handleMouseUp = () => {
      isResizing.current = false;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [onResize]);

  return { startResize };
};
