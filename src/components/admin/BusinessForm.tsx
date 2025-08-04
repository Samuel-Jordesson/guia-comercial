
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useCategories } from "@/hooks/useCategories";
import { useBusinesses } from "@/hooks/useBusinesses";
import { Upload, Crown, MapPin, Clock, Phone, Globe } from "lucide-react";
import { useFileUpload } from "@/hooks/useFileUpload";
import BusinessPhotos from "./BusinessPhotos";

interface BusinessFormProps {
  business?: any;
  onClose?: () => void;
  onSave?: (data: any) => void;
  showSocialMedia?: boolean;
  showWebsite?: boolean;
  submitButtonText?: string;
  disabled?: boolean;
}

const BusinessForm = ({ 
  business, 
  onClose, 
  onSave,
  showSocialMedia = false,
  showWebsite = false,
  submitButtonText = "Salvar",
  disabled = false
}: BusinessFormProps) => {
  const { toast } = useToast();
  const { data: categories = [] } = useCategories();
  const { refetch: refetchBusinesses } = useBusinesses();
  const { uploadFile, uploading } = useFileUpload();
  const [photos, setPhotos] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    name: business?.name || '',
    phone: business?.phone || '',
    description: business?.description || '',
    address: business?.address || '',
    hours: business?.hours || '',
    logo_url: business?.logo_url || '',
    image_url: business?.image_url || '',
    category_id: business?.category_id || '',
    facebook_url: business?.facebook_url || '',
    instagram_url: business?.instagram_url || '',
    linkedin_url: business?.linkedin_url || '',
    website_url: business?.website_url || ''
  });

  const fetchPhotos = async () => {
    if (!business?.id) return;
    
    try {
      const { data, error } = await supabase
        .from('business_photos')
        .select('*')
        .eq('business_id', business.id)
        .order('order_index');

      if (error) throw error;
      setPhotos(data || []);
    } catch (error) {
      console.error('Erro ao buscar fotos:', error);
    }
  };

  useEffect(() => {
    if (business?.id) {
      fetchPhotos();
    }
  }, [business?.id]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = async (file: File, field: 'logo_url' | 'image_url') => {
    try {
      const url = await uploadFile(file, 'business-images');
      handleInputChange(field, url);
      toast({
        title: "Sucesso!",
        description: "Imagem enviada com sucesso"
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Erro",
        description: "Erro ao enviar imagem",
        variant: "destructive"
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.category_id) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos obrigatórios",
        variant: "destructive"
      });
      return;
    }

    if (onSave) {
      onSave(formData);
    } else {
      // Lógica de salvamento padrão
      try {
        const businessData = {
          ...formData,
          user_id: business?.user_id
        };

        let result;
        if (business?.id) {
          // Atualizar
          const { data, error } = await supabase
            .from('businesses')
            .update(businessData)
            .eq('id', business.id)
            .select()
            .single();
          
          if (error) throw error;
          result = data;
        } else {
          // Criar novo
          const { data, error } = await supabase
            .from('businesses')
            .insert([businessData])
            .select()
            .single();
          
          if (error) throw error;
          result = data;
        }

        toast({
          title: "Sucesso!",
          description: "Empresa salva com sucesso"
        });

        refetchBusinesses();
        if (onClose) onClose();
      } catch (error: any) {
        console.error('Erro ao salvar:', error);
        toast({
          title: "Erro",
          description: error.message,
          variant: "destructive"
        });
      }
    }
  };

  const isPremium = business?.plan === 'premium' || showSocialMedia;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Informações Básicas */}
      <div className="space-y-6">
        <div>
          <Label htmlFor="name" className="text-sm font-medium text-gray-700">Nome da Empresa *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="Nome da sua empresa"
            className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="phone" className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Telefone *
            </Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="(91) 99999-9999"
              className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]"
              required
            />
          </div>

          <div>
            <Label htmlFor="category_id" className="text-sm font-medium text-gray-700">Categoria *</Label>
            <Select value={formData.category_id} onValueChange={(value) => handleInputChange('category_id', value)}>
              <SelectTrigger className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]">
                <SelectValue placeholder="Selecione uma categoria" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="description" className="text-sm font-medium text-gray-700">Descrição</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            placeholder="Descreva sua empresa, produtos ou serviços..."
            className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]"
            rows={4}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="address" className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Endereço
            </Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              placeholder="Endereço da empresa"
              className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]"
            />
          </div>

          <div>
            <Label htmlFor="hours" className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Horário de Funcionamento
            </Label>
            <Input
              id="hours"
              value={formData.hours}
              onChange={(e) => handleInputChange('hours', e.target.value)}
              placeholder="Ex: Seg-Sex 8h-18h"
              className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]"
            />
          </div>
        </div>
      </div>

      {/* Redes Sociais - apenas para premium */}
      {showSocialMedia && (
        <div className="space-y-6">
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Globe className="h-5 w-5 text-[#21366B]" />
              Redes Sociais e Website
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="facebook_url" className="text-sm font-medium text-gray-700">Facebook</Label>
                <Input
                  id="facebook_url"
                  value={formData.facebook_url}
                  onChange={(e) => handleInputChange('facebook_url', e.target.value)}
                  placeholder="https://facebook.com/suaempresa"
                  className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]"
                />
              </div>
              <div>
                <Label htmlFor="instagram_url" className="text-sm font-medium text-gray-700">Instagram</Label>
                <Input
                  id="instagram_url"
                  value={formData.instagram_url}
                  onChange={(e) => handleInputChange('instagram_url', e.target.value)}
                  placeholder="https://instagram.com/suaempresa"
                  className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]"
                />
              </div>
              <div>
                <Label htmlFor="linkedin_url" className="text-sm font-medium text-gray-700">LinkedIn</Label>
                <Input
                  id="linkedin_url"
                  value={formData.linkedin_url}
                  onChange={(e) => handleInputChange('linkedin_url', e.target.value)}
                  placeholder="https://linkedin.com/company/suaempresa"
                  className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]"
                />
              </div>
              <div>
                <Label htmlFor="website_url" className="text-sm font-medium text-gray-700">Website</Label>
                <Input
                  id="website_url"
                  value={formData.website_url}
                  onChange={(e) => handleInputChange('website_url', e.target.value)}
                  placeholder="https://suaempresa.com.br"
                  className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload de imagens - apenas para premium */}
      {isPremium && (
        <div className="space-y-6">
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Upload className="h-5 w-5 text-[#21366B]" />
              Imagens da Empresa
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  Logo da Empresa
                  <Crown className="h-4 w-4 text-yellow-500" />
                </Label>
                <div className="mt-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUpload(file, 'logo_url');
                    }}
                    className="hidden"
                    id="logo-upload"
                    disabled={disabled || uploading}
                  />
                  <label 
                    htmlFor="logo-upload" 
                    className="flex items-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#21366B] hover:bg-[#21366B]/5 transition-colors disabled:opacity-50"
                  >
                    <Upload className="h-4 w-4" />
                    {uploading ? 'Enviando...' : 'Upload Logo'}
                  </label>
                  {formData.logo_url && (
                    <div className="mt-3">
                      <img src={formData.logo_url} alt="Logo preview" className="w-20 h-20 object-cover rounded-lg border" />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Foto Principal | Largura - 1600px, Altura - 600px</Label>
                <div className="mt-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUpload(file, 'image_url');
                    }}
                    className="hidden"
                    id="image-upload"
                    disabled={disabled || uploading}
                  />
                  <label 
                    htmlFor="image-upload" 
                    className="flex items-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#21366B] hover:bg-[#21366B]/5 transition-colors"
                  >
                    <Upload className="h-4 w-4" />
                    {uploading ? 'Enviando...' : 'Upload Foto'}
                  </label>
                  {formData.image_url && (
                    <div className="mt-3">
                      <div className="w-32 aspect-[16/9] rounded-lg border overflow-hidden bg-gray-100">
                        <img src={formData.image_url} alt="Foto preview" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Múltiplas fotos - apenas para plano premium e se for edição */}
      {business && isPremium && (
        <div className="border-t border-gray-200 pt-6">
          <div className="flex items-center gap-2 mb-4">
            <Label className="text-lg font-semibold text-gray-900">Galeria de Fotos Premium</Label>
            <Crown className="h-4 w-4 text-yellow-500" />
          </div>
          <BusinessPhotos 
            businessId={business.id} 
            photos={photos} 
            onPhotosChange={fetchPhotos}
            maxPhotos={3}
          />
        </div>
      )}

      {/* Aviso para plano free */}
      {business && !isPremium && (
        <div className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
          <div className="flex items-center gap-3 mb-3">
            <Crown className="h-6 w-6 text-yellow-600" />
            <p className="text-yellow-800 font-semibold text-lg">
              Upgrade para Premium
            </p>
          </div>
          <p className="text-yellow-700 text-base leading-relaxed">
            Adicione galeria de fotos (até 3 fotos), redes sociais e website para destacar sua empresa e aumentar sua visibilidade.
          </p>
        </div>
      )}

      {/* Botões de ação */}
      <div className="flex gap-4 pt-6 border-t border-gray-200">
        <Button 
          type="submit" 
          disabled={disabled}
          className="bg-[#21366B] hover:bg-[#1a2a56] text-white font-semibold px-8 py-3"
        >
          {submitButtonText}
        </Button>
        {onClose && (
          <Button 
            type="button" 
            variant="outline" 
            onClick={onClose} 
            disabled={disabled}
            className="border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
};

export default BusinessForm;
