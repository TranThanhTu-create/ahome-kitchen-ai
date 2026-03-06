import React from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  value: string | null;
  onChange: (value: string | null) => void;
  className?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  value,
  onChange,
  className,
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  if (value) {
    return (
      <div className={cn("relative aspect-video w-full overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900", className)}>
        <img
          src={value}
          alt="Uploaded kitchen"
          className="h-full w-full object-cover"
        />
        <button
          onClick={() => onChange(null)}
          className="absolute right-4 top-4 rounded-full bg-black/50 p-2 text-white backdrop-blur-md hover:bg-black/70 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    );
  }

  return (
    <div
      onClick={() => fileInputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className={cn(
        "group relative flex aspect-video cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-800 bg-neutral-900/50 transition-all hover:border-orange-500/50 hover:bg-neutral-900",
        className
      )}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      <div className="flex flex-col items-center justify-center gap-4 p-4 text-center">
        <div className="rounded-full bg-neutral-800 p-4 shadow-sm transition-transform group-hover:scale-110 group-hover:bg-orange-500/10">
          <Upload className="h-6 w-6 text-neutral-400 group-hover:text-orange-500" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium text-neutral-300 group-hover:text-orange-500 transition-colors">
            Click to upload or drag and drop
          </p>
          <p className="text-xs text-neutral-500">
            SVG, PNG, JPG or GIF (max. 800x400px)
          </p>
        </div>
      </div>
    </div>
  );
};
