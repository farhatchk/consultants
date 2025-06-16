"use client";

import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { Message, UserType } from "@generatedTypes";
import { forwardRef, useState } from "react";
import { File, Download } from "lucide-react";
import { ImageModal } from "./imageModal";

interface MessageItemProps {
  message: Message;
  currentUserId: string;
  sender?: UserType;
}

// Helper function to check if a file is an image
const isImageFile = (url: string): boolean => {
  const imageExtensions = [
    ".jpg",
    ".jpeg",
    ".png",
    ".gif",
    ".webp",
    ".bmp",
    ".svg",
  ];
  return imageExtensions.some((ext) => url.toLowerCase().includes(ext));
};

// Helper function to get file name from URL
const getFileName = (url: string): string => {
  try {
    const urlObj = new URL(url);
    const pathname = urlObj.pathname;
    return pathname.split("/").pop() || "Unknown file";
  } catch {
    return "Unknown file";
  }
};

// Helper function to get file extension
const getFileExtension = (url: string): string => {
  const fileName = getFileName(url);
  const lastDot = fileName.lastIndexOf(".");
  return lastDot !== -1
    ? fileName.substring(lastDot + 1).toUpperCase()
    : "FILE";
};

// Component for displaying images in fan layout
const ImageDisplay = ({
  images,
  isOwnMessage,
}: {
  images: string[];
  isOwnMessage: boolean;
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (images.length === 1) {
    return (
      <>
        <div className="mt-2">
          <img
            src={images[0] || "/placeholder.svg"}
            alt="Shared image"
            className="max-w-[200px] max-h-[200px] rounded-lg object-cover cursor-pointer hover:opacity-90 transition-opacity"
            onClick={() => window.open(images[0], "_blank")}
          />
        </div>
      </>
    );
  }

  // Fan layout for multiple images
  return (
    <>
      <div
        className="mt-2 relative cursor-pointer group"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="relative w-[160px] h-[120px]">
          {images.slice(0, 4).map((image, index) => {
            const rotation = (index - 1.5) * 8; // Spread images in fan
            const zIndex = images.length - index;
            const translateY = index * 3;
            const translateX = index * 2;

            return (
              <img
                key={index}
                src={image || "/placeholder.svg"}
                alt={`Image ${index + 1}`}
                className="absolute w-[140px] h-[100px] object-cover rounded-lg border-2 border-white shadow-md transition-transform group-hover:scale-105"
                style={{
                  transform: `rotate(${rotation}deg) translateY(${translateY}px) translateX(${translateX}px)`,
                  zIndex: zIndex,
                  transformOrigin: "center bottom",
                }}
              />
            );
          })}

          {/* Counter for additional images */}
          {images.length > 4 && (
            <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full z-10">
              +{images.length - 4}
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all rounded-lg flex items-center justify-center z-20">
            <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
              View all ({images.length})
            </span>
          </div>
        </div>
      </div>

      <ImageModal
        images={images}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

// Component for displaying files
const FileDisplay = ({
  files,
  isOwnMessage,
}: {
  files: string[];
  isOwnMessage: boolean;
}) => {
  return (
    <div className="mt-2 flex flex-col gap-1">
      {files.map((file, index) => {
        const fileName = getFileName(file);
        const fileExt = getFileExtension(file);

        return (
          <a
            key={index}
            href={file}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-2 p-2 rounded-lg border transition-colors max-w-[250px]",
              isOwnMessage
                ? "border-white border-opacity-30 hover:bg-white hover:bg-opacity-10"
                : "border-gray-300 hover:bg-gray-50"
            )}
          >
            <div
              className={cn(
                "flex-shrink-0 w-8 h-8 rounded flex items-center justify-center text-xs font-medium",
                isOwnMessage
                  ? "bg-white bg-opacity-20 text-white"
                  : "bg-gray-100 text-gray-600"
              )}
            >
              {fileExt.length > 4 ? <File size={16} /> : fileExt}
            </div>
            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  "text-sm truncate",
                  isOwnMessage ? "text-white" : "text-gray-900"
                )}
              >
                {fileName}
              </p>
            </div>
            <Download
              size={14}
              className={cn(
                "flex-shrink-0",
                isOwnMessage ? "text-white text-opacity-70" : "text-gray-400"
              )}
            />
          </a>
        );
      })}
    </div>
  );
};

export const MessageItem = forwardRef<HTMLDivElement, MessageItemProps>(
  ({ message, currentUserId, sender }, ref) => {
    const isOwnMessage = message.senderId === currentUserId;

    // Separate images from other files
    const images = message.files?.filter(isImageFile) || [];
    const otherFiles =
      message.files?.filter((file) => !isImageFile(file)) || [];

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-start gap-2 max-w-[80%]",
          isOwnMessage ? "ml-auto flex-row-reverse" : "mr-auto"
        )}
      >
        <Avatar
          className="h-8 w-8 flex-shrink-0"
          src={sender?.picture}
          firstName={sender?.firstname}
          lastName={sender?.lastname}
        />

        <div className="flex flex-col gap-1">
          {/* Text content */}
          {message.content && (
            <div
              className={cn(
                "rounded-lg p-3",
                isOwnMessage
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 text-gray-900"
              )}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              <div
                className={cn(
                  "text-xs mt-1",
                  isOwnMessage ? "text-blue-100" : "text-gray-500"
                )}
              >
                {new Date(message.createdAt).toLocaleTimeString()}
              </div>
            </div>
          )}

          {/* Images */}
          {images.length > 0 && (
            <div
              className={cn(
                "rounded-lg overflow-visible",
                !message.content ? "p-2" : "",
                isOwnMessage ? "bg-blue-500" : "bg-gray-100"
              )}
            >
              <ImageDisplay images={images} isOwnMessage={isOwnMessage} />
              {!message.content && (
                <div
                  className={cn(
                    "text-xs mt-2",
                    isOwnMessage ? "text-blue-100" : "text-gray-500"
                  )}
                >
                  {new Date(message.createdAt).toLocaleTimeString()}
                </div>
              )}
            </div>
          )}

          {/* Other files */}
          {otherFiles.length > 0 && (
            <div
              className={cn(
                "rounded-lg p-2",
                isOwnMessage ? "bg-blue-500" : "bg-gray-100"
              )}
            >
              <FileDisplay files={otherFiles} isOwnMessage={isOwnMessage} />
              {!message.content && images.length === 0 && (
                <div
                  className={cn(
                    "text-xs mt-2",
                    isOwnMessage ? "text-blue-100" : "text-gray-500"
                  )}
                >
                  {new Date(message.createdAt).toLocaleTimeString()}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }
);

MessageItem.displayName = "MessageItem";
