import React, { useState, useRef, useEffect } from "react";
import { X, Upload, RefreshCw, ZoomIn, ZoomOut, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProfileUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (base64Image: string) => void;
  onReset: () => void;
}

export const ProfileUploadModal: React.FC<ProfileUploadModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onReset,
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [error, setError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // Reset modal state when closed or opened
  useEffect(() => {
    if (!isOpen) {
      setImageSrc(null);
      setZoom(1);
      setDragOffset({ x: 0, y: 0 });
      setError(null);
    }
  }, [isOpen]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (PNG/JPEG/WebP).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size should be less than 5MB.");
      return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result as string);
      setZoom(1);
      setDragOffset({ x: 0, y: 0 });
    };
    reader.readAsDataURL(file);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageSrc) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - dragOffset.x, y: e.clientY - dragOffset.y });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !imageSrc) return;
    setDragOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile devices
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!imageSrc || e.touches.length !== 1) return;
    setIsDragging(true);
    const touch = e.touches[0];
    setDragStart({ x: touch.clientX - dragOffset.x, y: touch.clientY - dragOffset.y });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging || !imageSrc || e.touches.length !== 1) return;
    const touch = e.touches[0];
    setDragOffset({
      x: touch.clientX - dragStart.x,
      y: touch.clientY - dragStart.y,
    });
  };

  const handleCropSave = () => {
    if (!imageSrc || !imageRef.current || !containerRef.current) return;

    const canvas = document.createElement("canvas");
    const size = 300; // Output avatar resolution (300x300 is standard and crisp)
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const img = imageRef.current;
    const viewport = containerRef.current.getBoundingClientRect();
    
    // Draw circular mask clip
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.clip();

    // Calculate dimensions to render
    // Viewport is a 200px square
    const viewSize = 200; 
    const scale = size / viewSize;

    const imgRect = img.getBoundingClientRect();

    // Source coordinates relative to viewport
    const dx = (imgRect.left - viewport.left) * scale;
    const dy = (imgRect.top - viewport.top) * scale;
    const dw = imgRect.width * scale;
    const dh = imgRect.height * scale;

    ctx.drawImage(img, dx, dy, dw, dh);

    try {
      const croppedBase64 = canvas.toDataURL("image/png");
      onSave(croppedBase64);
      onClose();
    } catch (err) {
      setError("Failed to crop image. Try another file.");
      console.error(err);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-md"
          />

          {/* Modal box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md glass-card overflow-hidden p-6 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold font-heading text-gradient-cyan-violet">
                Update Profile Photo
              </h3>
              <button
                onClick={onClose}
                className="text-brand-gray hover:text-brand-black transition-colors duration-200"
              >
                <X size={20} />
              </button>
            </div>

            {error && (
              <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                {error}
              </div>
            )}

            {!imageSrc ? (
              /* Dropzone / Upload view */
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-brand-black/[0.08] hover:border-brand-gold rounded-xl p-8 transition-colors duration-300 bg-cream-100/50">
                <Upload className="text-brand-gray mb-4 animate-bounce" size={40} />
                <p className="text-sm text-brand-gray text-center mb-4">
                  Drag and drop your image, or click to browse
                </p>
                <label className="cursor-pointer bg-brand-black hover:bg-brand-charcoal text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-shadow select-none">
                  Select Image
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </label>
                <button
                  onClick={() => {
                    onReset();
                    onClose();
                  }}
                  className="mt-4 text-xs text-brand-gray hover:text-brand-gold flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw size={12} /> Use Default Avatar
                </button>
              </div>
            ) : (
              /* Cropper viewport */
              <div className="flex flex-col items-center">
                <div
                  ref={containerRef}
                  className="relative w-[200px] h-[200px] rounded-full overflow-hidden border-2 border-brand-gold/50 shadow-sm bg-cream-100 cursor-move select-none"
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUpOrLeave}
                  onMouseLeave={handleMouseUpOrLeave}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleMouseUpOrLeave}
                >
                  <img
                    ref={imageRef}
                    src={imageSrc}
                    alt="Preview"
                    className="absolute max-w-none pointer-events-none origin-center"
                    style={{
                      transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) scale(${zoom})`,
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>

                <p className="text-xs text-brand-gray mt-3">
                  Drag to reposition, use slider to zoom
                </p>

                {/* Zoom sliders */}
                <div className="w-full flex items-center gap-3 mt-6">
                  <ZoomOut size={16} className="text-brand-gray" />
                  <input
                    type="range"
                    min="1"
                    max="4"
                    step="0.05"
                    value={zoom}
                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                    className="w-full accent-brand-gold bg-brand-light-gray rounded-lg h-1 appearance-none cursor-pointer"
                  />
                  <ZoomIn size={16} className="text-brand-gray" />
                </div>

                {/* Control buttons */}
                <div className="flex gap-3 w-full mt-8">
                  <button
                    onClick={() => setImageSrc(null)}
                    className="flex-1 bg-brand-soft-gray hover:bg-brand-light-gray/65 text-brand-charcoal py-2.5 rounded-xl border border-brand-light-gray/40 transition-colors font-medium text-sm flex items-center justify-center gap-1.5"
                  >
                    Change Image
                  </button>
                  <button
                    onClick={handleCropSave}
                    className="flex-1 bg-brand-black hover:bg-brand-charcoal text-white py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-1.5 shadow-sm hover:shadow"
                  >
                    <Check size={16} /> Save Avatar
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProfileUploadModal;
