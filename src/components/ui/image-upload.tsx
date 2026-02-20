"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ImagePlus, Trash } from "lucide-react";
interface ImageUploadProps {
  value: string;
  onChange: (value: string) => void;
  onRemove: (value: string) => void;
  disabled?: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  value,
  onChange,
  onRemove,
  disabled,
}) => {
  const [loading, setLoading] = useState(false);

  const onFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Image upload failed.");
      }

      const data = await response.json();
      onChange(data.url);
    } catch (error) {
      console.error("Error uploading image:", error);
      // Optionally, show an error message to the user
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-4 flex items-center gap-4">
      {value ? (
        <div className="relative w-[200px] h-[200px] rounded-md overflow-hidden">
          <div className="z-10 absolute top-2 right-2">
            <Button
              type="button"
              onClick={() => onRemove(value)}
              variant="destructive"
              size="sm"
              disabled={disabled || loading}
            >
              <Trash className="h-4 w-4" />
            </Button>
          </div>
          <Image fill className="object-cover" alt="Image" src={value} />
        </div>
      ) : (
        <div className="relative w-[200px] h-[200px] rounded-md border flex items-center justify-center">
          {loading ? (
            <p>Uploading...</p>
          ) : (
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center justify-center w-full h-full"
            >
              <ImagePlus className="h-8 w-8 text-muted-foreground" />
              <span className="text-sm text-muted-foreground mt-2">Upload Image</span>
              <input
                id="file-upload"
                type="file"
                accept="image/*"
                onChange={onFileChange}
                className="hidden"
                disabled={disabled}
              />
            </label>
          )}
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
