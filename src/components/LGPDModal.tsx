
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

interface LGPDModalProps {
  isOpen: boolean;
  onAccept: () => void;
  onClose: () => void;
}

const LGPDModal = ({ isOpen, onAccept, onClose }: LGPDModalProps) => {
  const [accepted, setAccepted] = useState(false);

  const handleAccept = () => {
    if (accepted) {
      onAccept();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Termos de Uso e Política de Privacidade</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 max-h-96 overflow-y-auto">
          <h3 className="font-semibold">Consentimento LGPD</h3>
          
          <div className="space-y-3 text-sm text-gray-600">
            <p>
              Ao cadastrar sua empresa no Guia Comercial de Barcarena, você concorda com os seguintes termos:
            </p>
            
            <div className="space-y-2">
              <p><strong>1. Coleta de Dados:</strong> Coletamos apenas as informações necessárias para a exibição da sua empresa no guia comercial.</p>
              
              <p><strong>2. Uso dos Dados:</strong> As informações fornecidas serão utilizadas exclusivamente para:</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Exibir sua empresa no guia comercial</li>
                <li>Permitir que clientes entrem em contato com você</li>
                <li>Melhorar nossos serviços</li>
              </ul>
              
              <p><strong>3. Responsabilidade:</strong> A empresa <strong>Guia Comercial de Barcarena</strong> não se responsabiliza pelo conteúdo publicado pelos usuários cadastrados.</p>
              
              <p><strong>4. Veracidade:</strong> Você declara que todas as informações fornecidas são verdadeiras e de sua responsabilidade.</p>
              
              <p><strong>5. Direitos:</strong> Você tem o direito de acessar, corrigir, excluir ou solicitar a portabilidade dos seus dados a qualquer momento.</p>
              
              <p><strong>6. Contato:</strong> Para exercer seus direitos ou tirar dúvidas, entre em contato conosco através dos canais disponibilizados no site.</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 pt-4">
          <Checkbox 
            id="lgpd" 
            checked={accepted}
            onCheckedChange={(checked) => setAccepted(checked as boolean)}
          />
          <label htmlFor="lgpd" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Li e aceito os termos de uso e política de privacidade
          </label>
        </div>

        <div className="flex gap-3 pt-4">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancelar
          </Button>
          <Button 
            onClick={handleAccept} 
            disabled={!accepted}
            className="flex-1"
          >
            Aceitar e Continuar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LGPDModal;
