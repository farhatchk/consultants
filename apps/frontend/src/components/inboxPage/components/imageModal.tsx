"use client";

import { X } from "lucide-react";
import { useEffect } from "react";

interface ImageModalProps {
  images: string[];
  isOpen: boolean;
  onClose: () => void;
}

export const ImageModal = ({ images, isOpen, onClose }: ImageModalProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="relative max-w-4xl max-h-full w-full h-full flex items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[80vh] ">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative group cursor-pointer h-fit"
              onClick={(e) => {
                e.stopPropagation();
                window.open(image, "_blank");
              }}
            >
              <img
                src={image || "/placeholder.svg"}
                alt={`Image ${index + 1}`}
                className="w-full h-auto max-h-[300px] object-cover rounded-lg transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all rounded-lg flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
                  Click to open
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
