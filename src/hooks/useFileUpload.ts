
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const useFileUpload = () => {
  const [uploading, setUploading] = useState(false);

  const uploadFile = async (file: File, path: string) => {
    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `${path}/${fileName}`;

      // Uploading file to: ${filePath}

      const { error: uploadError } = await supabase.storage
        .from('business-files')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) {
        console.error('Upload error:', uploadError);
        throw uploadError;
      }

      const { data } = supabase.storage
        .from('business-files')
        .getPublicUrl(filePath);

              // Generated public URL: ${data.publicUrl}

      return data.publicUrl;
    } catch (error) {
      console.error('File upload failed:', error);
      throw error;
    } finally {
      setUploading(false);
    }
  };

  return { uploadFile, uploading };
};
