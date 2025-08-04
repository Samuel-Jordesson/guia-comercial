
import { useNavigate } from "react-router-dom";
import { CheckCircle, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const RegisterSuccessPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto px-4">
        <Card className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Cadastro Realizado com Sucesso!
          </h1>
          
          <p className="text-gray-600 mb-6">
            Sua empresa foi cadastrada e está aguardando aprovação. 
            Em breve ela aparecerá no guia comercial de Barcarena.
          </p>
          
          <p className="text-sm text-gray-500 mb-8">
            Você receberá uma confirmação por email quando a empresa for aprovada.
          </p>
          
          <Button 
            onClick={() => navigate('/')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Home className="h-4 w-4 mr-2" />
            Voltar ao Início
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default RegisterSuccessPage;
