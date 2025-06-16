import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Paperclip, Send, X, ImageIcon, FileText } from "lucide-react";
import { useState, ChangeEvent } from "react";
import { useInbox } from "@/contexts/InboxContext";

export function MessageInput() {
  const { sendMessage } = useInbox();
  const [newMessage, setNewMessage] = useState("");
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [isSending, setIsSending] = useState(false);

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setAttachedFiles((prev) => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSend = async (e?: React.MouseEvent | React.FormEvent) => {
    // Prevent any default form behavior
    e?.preventDefault();
    e?.stopPropagation();

    if (!newMessage.trim() && attachedFiles.length === 0) return;
    if (isSending) return; // Prevent double sends

    setIsSending(true);

    try {
      await sendMessage(newMessage, attachedFiles);
      // Only clear the form if the message was sent successfully
      setNewMessage("");
      setAttachedFiles([]);
    } catch (error) {
      console.error("Failed to send message:", error);
      // Don't clear the form if there was an error
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = async (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      await handleSend();
    }
  };

  return (
    <div className="p-4 bg-white border-t border-gray-200">
      {/* File Previews */}
      {attachedFiles.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {attachedFiles.map((file, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-gray-100 rounded-lg p-2"
            >
              {file.type.startsWith("image/") ? (
                <ImageIcon className="h-4 w-4" />
              ) : (
                <FileText className="h-4 w-4" />
              )}
              <span className="text-sm truncate max-w-32">{file.name}</span>
              <Button
                size="sm"
                variant="ghost"
                className="h-4 w-4 p-0"
                onClick={() => removeFile(index)}
                disabled={isSending}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <div className="flex-1">
          <Textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="min-h-[40px] max-h-32 resize-none"
            onKeyDown={handleKeyDown}
            disabled={isSending}
          />
        </div>

        <div className="flex gap-1">
          <input
            type="file"
            multiple
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
            disabled={isSending}
          />
          <Button
            size="sm"
            variant="outline"
            onClick={() => document.getElementById("file-upload")?.click()}
            disabled={isSending}
          >
            <Paperclip className="h-4 w-4" />
          </Button>

          <Button
            size="sm"
            type="button"
            onClick={(e) => handleSend(e)}
            disabled={
              isSending || (!newMessage.trim() && attachedFiles.length === 0)
            }
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
