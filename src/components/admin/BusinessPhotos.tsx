
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useFileUpload } from "@/hooks/useFileUpload";

interface BusinessPhotosProps {
  businessId: string;
  photos: any[];
  onPhotosChange: () => void;
  maxPhotos: number;
}

const BusinessPhotos = ({ businessId, photos, onPhotosChange, maxPhotos }: BusinessPhotosProps) => {
  const { toast } = useToast();
  const { uploadFile, uploading } = useFileUpload();
  const [deletingPhotoId, setDeletingPhotoId] = useState<string | null>(null);

  const handlePhotoUpload = async (file: File) => {
    if (photos.length >= maxPhotos) {
      toast({
        title: "Limite atingido",
        description: `Você pode adicionar no máximo ${maxPhotos} fotos`,
        variant: "destructive"
      });
      return;
    }

    try {
      const photoUrl = await uploadFile(file, 'business-images');
      
      const { error } = await supabase
        .from('business_photos')
        .insert({
          business_id: businessId,
          photo_url: photoUrl,
          order_index: photos.length
        });

      if (error) throw error;

      toast({
        title: "Sucesso!",
        description: "Foto adicionada com sucesso"
      });

      onPhotosChange();
    } catch (error) {
      console.error('Erro ao adicionar foto:', error);
      toast({
        title: "Erro",
        description: "Erro ao adicionar foto",
        variant: "destructive"
      });
    }
  };

  const handleDeletePhoto = async (photoId: string) => {
    setDeletingPhotoId(photoId);
    try {
      const { error } = await supabase
        .from('business_photos')
        .delete()
        .eq('id', photoId);

      if (error) throw error;

      toast({
        title: "Sucesso!",
        description: "Foto removida com sucesso"
      });

      onPhotosChange();
    } catch (error) {
      console.error('Erro ao remover foto:', error);
      toast({
        title: "Erro",
        description: "Erro ao remover foto",
        variant: "destructive"
      });
    } finally {
      setDeletingPhotoId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Galeria de Fotos</h3>
        <span className="text-sm text-gray-500">
          {photos.length}/{maxPhotos} fotos
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {photos.map((photo) => (
          <Card key={photo.id} className="relative overflow-hidden">
            <div className="aspect-[16/9] bg-gray-100">
              <img 
                src={photo.photo_url} 
                alt="Foto da empresa"
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error('Erro ao carregar foto:', photo.photo_url);
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
            <Button
              variant="destructive"
              size="sm"
              className="absolute top-2 right-2 w-8 h-8 p-0"
              onClick={() => handleDeletePhoto(photo.id)}
              disabled={deletingPhotoId === photo.id}
            >
              <X className="h-4 w-4" />
            </Button>
          </Card>
        ))}

        {photos.length < maxPhotos && (
          <Card className="border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors">
            <div className="aspect-[16/9] flex flex-col items-center justify-center p-4">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handlePhotoUpload(file);
                }}
                className="hidden"
                id={`photo-upload-${businessId}`}
                disabled={uploading}
              />
              <label 
                htmlFor={`photo-upload-${businessId}`}
                className="cursor-pointer flex flex-col items-center justify-center text-center"
              >
                <ImageIcon className="h-12 w-12 text-gray-400 mb-2" />
                <p className="text-sm text-gray-600 mb-1">
                  {uploading ? (
                    <span className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                      Enviando...
                    </span>
                  ) : (
                    'Adicionar Foto'
                  )}
                </p>
                <p className="text-xs text-gray-500">
                  JPG, PNG até 5MB
                </p>
              </label>
            </div>
          </Card>
        )}
      </div>

      {photos.length === 0 && (
        <div className="text-center py-8">
          <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">
            Nenhuma foto adicionada ainda
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Adicione até {maxPhotos} fotos para mostrar seu estabelecimento
          </p>
        </div>
      )}
    </div>
  );
};

export default BusinessPhotos;
