
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useCreateCategory, useUpdateCategory } from "@/hooks/useCategories";
import { Loader2 } from "lucide-react";

interface CategoryFormProps {
  category?: any;
  onSave?: (category: any) => void;
  onClose?: () => void;
}

const CategoryForm = ({ category, onSave, onClose }: CategoryFormProps) => {
  const { toast } = useToast();
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  
  const [formData, setFormData] = useState({
    name: category?.name || '',
    icon: category?.icon || '📱'
  });

  const availableIcons = [
    '🍽️', '🏥', '📚', '💻', '💄', '🔧', '🛒', '🎮', 
    '🏠', '🚗', '✈️', '🎵', '⚽', '📱', '🌟', '💰'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast({
        title: "Erro",
        description: "Nome da categoria é obrigatório",
        variant: "destructive"
      });
      return;
    }

    try {
      if (category) {
        await updateCategory.mutateAsync({ id: category.id, ...formData });
        toast({
          title: "Sucesso!",
          description: "Categoria atualizada com sucesso",
        });
      } else {
        await createCategory.mutateAsync(formData);
        toast({
          title: "Sucesso!",
          description: "Categoria criada com sucesso",
        });
      }
      
      if (onSave) {
        onSave(formData);
      }
      if (onClose) {
        onClose();
      }
    } catch (error) {
      console.error('Erro ao salvar categoria:', error);
      toast({
        title: "Erro",
        description: "Erro ao salvar categoria. Tente novamente.",
        variant: "destructive"
      });
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isLoading = createCategory.isPending || updateCategory.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="name">Nome da Categoria</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="Digite o nome da categoria"
          required
        />
      </div>

      <div>
        <Label htmlFor="icon">Ícone</Label>
        <div className="grid grid-cols-8 gap-2 mt-2">
          {availableIcons.map((icon) => (
            <button
              key={icon}
              type="button"
              onClick={() => handleChange('icon', icon)}
              className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center text-lg hover:bg-gray-50 ${
                formData.icon === icon ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
              }`}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>

      {/* Preview da categoria */}
      <div className="p-4 bg-gray-50 rounded-lg">
        <Label className="text-sm text-gray-600 mb-2 block">Preview</Label>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-500 flex items-center justify-center">
            <span className="text-2xl">{formData.icon}</span>
          </div>
          <div>
            <h4 className="font-semibold">{formData.name || 'Nome da categoria'}</h4>
            <p className="text-sm text-gray-500">0 serviços</p>
          </div>
        </div>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Salvando...
            </>
          ) : (
            category ? 'Atualizar' : 'Salvar'
          )} Categoria
        </Button>
        {onClose && (
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
};

export default CategoryForm;
