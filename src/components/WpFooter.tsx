import React from "react";

const WpFooter: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      data-elementor-type="footer"
      data-elementor-id="1731"
      className="elementor elementor-1731 elementor-location-footer"
      data-elementor-post-type="elementor_library"
      style={{ backgroundColor: "#21366B", color: "#fff", paddingTop: "2rem", paddingBottom: "0.1rem"}}
    >
      <div className="elementor-element e-flex e-con-boxed e-con e-parent">
        <div className="e-con-inner" style={{ display: "flex", flexWrap: "wrap", gap: "10rem", justifyContent: "center" }}>
          {/* Institucional */}
          <div className="e-con e-child" style={{ minWidth: 200, }}>
            <h1 className="elementor-heading-title" style={{ fontSize: "1.4rem", marginBottom: "1rem"}}>Institucional</h1>
            <p>
              <a href="https://portalbarcarena.com.br/" style={{ color: "#fff" }}>Home</a><br />
              <a href="https://portalbarcarena.com.br/quem-somos/" style={{ color: "#fff" }}>Quem Somos</a><br />
              <a href="https://portalbarcarena.com.br/contatos/" style={{ color: "#fff" }}>Contatos</a><br />
              <a href="https://portalbarcarena.com.br/nossa-marca/" style={{ color: "#fff" }}>Nossa Marca</a><br />
              <a href="https://murucupiagencia.com.br/" style={{ color: "#fff" }}>Gestão</a><br />
              <a href="https://portalbarcarena.com.br/parceiros/" style={{ color: "#fff" }}>Nossos Parceiros</a><br />
              <a href="https://portalbarcarena.com.br/publicidade" style={{ color: "#fff" }}>Conteúdo Publicitário</a>
            </p>
          </div>

          {/* Nossa Cidade */}
          <div className="e-con e-child" style={{ minWidth: 200 }}>
            <h1 className="elementor-heading-title" style={{ fontSize: "1.4rem", marginBottom: "1rem"}}>Nossa Cidade</h1>
            <p>
              <a href="https://portalbarcarena.com.br/horario-das-lanchas-em-barcarena-html/" style={{ color: "#fff" }}>Lanchas</a><br />
              <a href="https://portalbarcarena.com.br/horario-da-balsa-em-barcarena-html/" style={{ color: "#fff" }}>Balsas</a><br />
              <a href="https://portalbarcarena.com.br/editoriais/" style={{ color: "#fff" }}>Editoriais</a><br />
              <a href="https://portalbarcarena.com.br/noticias" style={{ color: "#fff" }}>Notícias</a><br />
              <a href="https://portalbarcarena.com.br/telefones-uteis/" style={{ color: "#fff" }}>Telefones Úteis</a><br />
              <a href="https://portalbarcarena.com.br/mes-da-mulher" style={{ color: "#fff" }}>Mês das Mulheres</a><br />
              <a href="https://portalbarcarena.com.br/cabanos-tv/" style={{ color: "#fff" }}>Cabanos TV</a>
            </p>
          </div>

          {/* + Portal Barcarena */}
          <div className="e-con e-child" style={{ minWidth: 200 }}>
            <h1 className="elementor-heading-title" style={{ fontSize: "1.4rem", marginBottom: "1rem"}} >+ Portal Barcarena</h1>
            <p>
              <a href="https://portalbarcarena.com.br/empregos/" style={{ color: "#fff" }}>Empregos</a><br />
              <a href="https://portalbarcarena.com.br/guia-comercial/" style={{ color: "#fff" }}>Guia Comercial</a><br />
              <a href="https://portalbarcarena.com.br/premio/" style={{ color: "#fff" }}>Prêmio</a><br />
              <a href="https://portalbarcarena.com.br/achados-e-perdidos/" style={{ color: "#fff" }}>Perdidos e Achados</a><br />
              <a href="https://portalbarcarena.com.br/camarabarcarena/" style={{ color: "#fff" }}>Câmara Municipal de Barcarena</a><br />
              <a href="https://portalbarcarena.com.br/turismo/" style={{ color: "#fff" }}>Turismo</a><br />
              <a href="https://portalbarcarena.com.br/portos-e-industrias/" style={{ color: "#fff" }}>Portos e Indústrias</a><br />
              <a href="https://portalbarcarena.com.br/pontodevista/" style={{ color: "#fff" }}>Ponto de Vista</a>
            </p>
          </div>
        </div>
      </div>

      {/* Logos */}
      <div className="elementor-element e-flex e-con-boxed e-con e-parent" style={{ marginTop: "2rem", justifyContent: "center", display: "flex", flexWrap: "wrap", gap: "2rem", marginLeft: "120px" }}>
        <div>
          <a href="https://portalbarcarena.com.br">
            <img
              src="https://portalbarcarena.com.br/wp-content/uploads/2025/02/Portal_Barcarena_h_branco_1.svg"
              alt="Portal Barcarena"
              width={180}
              style={{ maxWidth: "80.5%", height: "auto" }}
            />
          </a>
        </div>
        <div>
          <a href="https://www.murucupiagencia.com.br">
            <img
              src="https://portalbarcarena.com.br/wp-content/uploads/2023/09/Murucupi_1-1024x379.png"
              alt="Murucupi Agência"
              width={240}
              style={{ maxWidth: "47.8%", height: "auto", marginLeft: "-1px", marginTop: "9px" }}
            />
          </a>
        </div>
      </div>

      {/* Direitos */}
      <div className="elementor-element elementor-widget elementor-widget-heading" style={{ marginTop: "2rem", textAlign: "center", color: "#fff", fontSize: "0.7rem"}}>
        <h1 className="elementor-heading-title text mb-2" >
          © Todos os direitos reservados - 2020-{year} - Portal Barcarena
        </h1>
      </div>
    </footer>
  );
};

export default WpFooter;
