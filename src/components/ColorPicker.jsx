import React, { useState, useRef, useEffect } from 'react';
import { hsvToRgb, rgbToHex } from '../utils/colorUtils';
import './ColorPicker.css';

const ColorPicker = () => {
  // State for HSV values
  const [hue, setHue] = useState(0.75); // Initial purple hue
  const [saturation, setSaturation] = useState(0.67);
  const [value, setValue] = useState(0.95);
  
  // State for tracking drag
  const [isDraggingSaturation, setIsDraggingSaturation] = useState(false);
  const [isDraggingHue, setIsDraggingHue] = useState(false);
  
  // Refs
  const saturationBoxRef = useRef(null);
  const hueSliderRef = useRef(null);
  
  // Preset colors
  const presetColors = [
    '#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF', '#E0BBE4', '#FEC8D8'
  ];
  
  // Calculate RGB from HSV
  const rgb = hsvToRgb(hue, saturation, value);
  const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
  
  // Get current hue color for the saturation box background
  const hueColor = rgbToHex(...Object.values(hsvToRgb(hue, 1, 1)));
  
  // Handle saturation box interactions
  const handleSaturationMouseDown = (e) => {
    setIsDraggingSaturation(true);
    updateSaturationValue(e);
  };
  
  const handleSaturationMove = (e) => {
    if (isDraggingSaturation) {
      updateSaturationValue(e);
    }
  };
  
  const updateSaturationValue = (e) => {
    if (!saturationBoxRef.current) return;
    
    const rect = saturationBoxRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const y = Math.max(0, Math.min(e.clientY - rect.top, rect.height));
    
    const newSaturation = x / rect.width;
    const newValue = 1 - (y / rect.height);
    
    setSaturation(newSaturation);
    setValue(newValue);
  };
  
  // Handle hue slider interactions
  const handleHueMouseDown = (e) => {
    setIsDraggingHue(true);
    updateHueValue(e);
  };
  
  const handleHueMove = (e) => {
    if (isDraggingHue) {
      updateHueValue(e);
    }
  };
  
  const updateHueValue = (e) => {
    if (!hueSliderRef.current) return;
    
    const rect = hueSliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const newHue = x / rect.width;
    
    setHue(newHue);
  };
  
  // Handle mouse up globally
  useEffect(() => {
    const handleMouseUp = () => {
      setIsDraggingSaturation(false);
      setIsDraggingHue(false);
    };
    
    const handleMouseMove = (e) => {
      if (isDraggingSaturation) {
        handleSaturationMove(e);
      }
      if (isDraggingHue) {
        handleHueMove(e);
      }
    };
    
    if (isDraggingSaturation || isDraggingHue) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingSaturation, isDraggingHue]);
  
  // Handle preset color click
  const handlePresetClick = (color) => {
    // Simple approximation - in a real app you'd convert hex to HSV properly
    const rgb = {
      r: parseInt(color.slice(1, 3), 16),
      g: parseInt(color.slice(3, 5), 16),
      b: parseInt(color.slice(5, 7), 16)
    };
    
    // Convert to HSV (simplified)
    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;
    
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const diff = max - min;
    
    let h = 0;
    if (diff !== 0) {
      if (max === r) h = ((g - b) / diff + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / diff + 2) / 6;
      else h = ((r - g) / diff + 4) / 6;
    }
    
    const s = max === 0 ? 0 : diff / max;
    const v = max;
    
    setHue(h);
    setSaturation(s);
    setValue(v);
  };
  
  // Eyedropper functionality (if supported)
  const handleEyedropper = async () => {
    if ('EyeDropper' in window) {
      try {
        const eyeDropper = new window.EyeDropper();
        const result = await eyeDropper.open();
        const color = result.sRGBHex;
        handlePresetClick(color);
      } catch (e) {
        console.log('Eyedropper cancelled or not supported');
      }
    } else {
      alert('EyeDropper API is not supported in this browser. Try Chrome/Edge 95+');
    }
  };
  
  return (
    <div className="color-picker">
      {/* Saturation/Value Box */}
      <div 
        className="saturation-box"
        ref={saturationBoxRef}
        style={{ backgroundColor: hueColor }}
        onMouseDown={handleSaturationMouseDown}
      >
        <div className="saturation-overlay"></div>
        <div className="value-overlay"></div>
        <div 
          className="saturation-cursor"
          style={{
            left: `${saturation * 100}%`,
            top: `${(1 - value) * 100}%`,
            backgroundColor: hex
          }}
        />
      </div>
      
      {/* Controls */}
      <div className="controls">
        {/* Eyedropper Button */}
        <button className="eyedropper-btn" onClick={handleEyedropper} title="Pick color from screen">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2.25 18.75L9 12l1.5 1.5-6.75 6.75-1.5-1.5z"/>
            <path d="M9 12l3.75-3.75a3 3 0 014.242 0L18 9.257 14.257 13 13 11.743"/>
            <path d="M18 9.257L19.5 7.757a2 2 0 012.828 0v0a2 2 0 010 2.828L20.828 12.086"/>
          </svg>
        </button>
        
        {/* Hue Slider */}
        <div 
          className="hue-slider"
          ref={hueSliderRef}
          onMouseDown={handleHueMouseDown}
        >
          <div 
            className="hue-cursor"
            style={{ 
              left: `${hue * 100}%`,
              backgroundColor: hueColor
            }}
          />
        </div>
      </div>
      
      {/* Preset Colors */}
      <div className="preset-colors">
        {presetColors.map((color, index) => (
          <button
            key={index}
            className="preset-color"
            style={{ backgroundColor: color }}
            onClick={() => handlePresetClick(color)}
            title={color}
          />
        ))}
      </div>
      
      {/* Color Values Display */}
      <div className="color-values">
        <div className="value-group">
          <div className="value-label">HEX</div>
          <div className="value-display">{hex}</div>
        </div>
        <div className="value-group">
          <div className="value-label">R</div>
          <div className="value-display">{rgb.r}</div>
        </div>
        <div className="value-group">
          <div className="value-label">G</div>
          <div className="value-display">{rgb.g}</div>
        </div>
        <div className="value-group">
          <div className="value-label">B</div>
          <div className="value-display">{rgb.b}</div>
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;

