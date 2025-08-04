import React, { useState } from "react";
import { Menu, X, Search } from "lucide-react";

const WpHeader: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header style={{
      backgroundColor: '#21366B',
      color: '#fff',
      position: 'fixed',  
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      width: '100%',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    }}>
      {/* Container principal */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 20px'
      }}>
        {/* Header Mobile */}
        <div className="md:hidden">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '25px 0',
            minHeight: '70px'
          }}>
            {/* Menu Hambúrguer */}
            <button
              onClick={toggleMobileMenu}
              style={{
                background: 'none',
                border: 'none',
                color: '#fff',
                fontSize: '24px',
                cursor: 'pointer',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo Mobile */}
            <div style={{
              flex: 1,
              textAlign: 'center',
              display: 'flex',
              justifyContent: 'center'
            }}>
              <a href="https://portalbarcarena.com.br" style={{textDecoration: 'none'}}>
                <img
                  src="https://portalbarcarena.com.br/wp-content/uploads/2025/02/Portal_Barcarena_h_branco_1.svg"
                  alt="Portal Barcarena"
                  style={{
                    height: '70px',
                    width: 'auto',
                    maxWidth: '170px'
                  }}
                />
              </a>
            </div>

            {/* Ícone de Busca Mobile */}
            <button
              style={{
                background: 'none',
                border: 'none',
                color: '#fff',
                fontSize: '20px',
                cursor: 'pointer',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Search size={20} />
            </button>
          </div>

          {/* Menu Mobile Dropdown */}
          {isMobileMenuOpen && (
            <div style={{
              backgroundColor: '#1a2a56',
              padding: '20px 0',
              borderTop: '1px solid rgba(255,255,255,0.1)',
              animation: 'slideDown 0.3s ease-out'
            }}>
              {/* Redes Sociais Mobile */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '20px',
                marginBottom: '20px',
                padding: '0 20px'
              }}>
                <a href="https://www.facebook.com/portalbarcarenapa" target="_blank" rel="noopener noreferrer" style={{color: '#fff', fontSize: '20px', transition: 'color 0.3s ease'}}>
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="https://www.instagram.com/portalbarcarena/" target="_blank" rel="noopener noreferrer" style={{color: '#fff', fontSize: '20px', transition: 'color 0.3s ease'}}>
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://www.tiktok.com/@portalbarcarena" target="_blank" rel="noopener noreferrer" style={{color: '#fff', fontSize: '20px', transition: 'color 0.3s ease'}}>
                  <i className="fab fa-tiktok"></i>
                </a>
                <a href="https://www.linkedin.com/company/portalbarcarena/" target="_blank" rel="noopener noreferrer" style={{color: '#fff', fontSize: '20px', transition: 'color 0.3s ease'}}>
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="https://www.youtube.com/@portalbarcarena" target="_blank" rel="noopener noreferrer" style={{color: '#fff', fontSize: '20px', transition: 'color 0.3s ease'}}>
                  <i className="fab fa-youtube"></i>
                </a>
                <a href="https://x.com/portalbarcarena" target="_blank" rel="noopener noreferrer" style={{color: '#fff', fontSize: '20px', transition: 'color 0.3s ease'}}>
                  <i className="fab fa-x-twitter"></i>
                </a>
              </div>

              {/* Menu de Navegação Mobile */}
              <nav>
                <ul style={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0'
                }}>
                  <li>
                    <a href="https://portalbarcarena.com.br/" className="mobile-menu-link" style={{
                      color: '#fff',
                      textDecoration: 'none',
                      fontSize: '16px',
                      padding: '12px 20px',
                      display: 'block',
                      transition: 'background-color 0.3s ease',
                      borderBottom: '1px solid rgba(255,255,255,0.1)'
                    }}>Início</a>
                  </li>
                  <li>
                    <a href="https://portalbarcarena.com.br/noticias-de-barcarena/" className="mobile-menu-link" style={{
                      color: '#fff',
                      textDecoration: 'none',
                      fontSize: '16px',
                      padding: '12px 20px',
                      display: 'block',
                      transition: 'background-color 0.3s ease',
                      borderBottom: '1px solid rgba(255,255,255,0.1)'
                    }}>Notícias</a>
                  </li>
                  <li>
                    <a href="https://portalbarcarena.com.br/portos-e-industrias/" className="mobile-menu-link" style={{
                      color: '#fff',
                      textDecoration: 'none',
                      fontSize: '16px',
                      padding: '12px 20px',
                      display: 'block',
                      transition: 'background-color 0.3s ease',
                      borderBottom: '1px solid rgba(255,255,255,0.1)'
                    }}>Portos e Indústrias</a>
                  </li>
                  <li>
                    <a href="https://portalbarcarena.com.br/guia-comercial/" className="mobile-menu-link" style={{
                      color: '#47B354',
                      textDecoration: 'none',
                      fontSize: '16px',
                      padding: '12px 20px',
                      display: 'block',
                      transition: 'background-color 0.3s ease',
                      borderBottom: '1px solid rgba(255,255,255,0.1)',
                      fontWeight: 'bold'
                    }}>Guia Comercial</a>
                  </li>
                  <li>
                    <a href="https://portalbarcarena.com.br/empregos/" className="mobile-menu-link" style={{
                      color: '#fff',
                      textDecoration: 'none',
                      fontSize: '16px',
                      padding: '12px 20px',
                      display: 'block',
                      transition: 'background-color 0.3s ease',
                      borderBottom: '1px solid rgba(255,255,255,0.1)'
                    }}>Empregos</a>
                  </li>
                  <li>
                    <a href="https://portalbarcarena.com.br/premio/" className="mobile-menu-link" style={{
                      color: '#fff',
                      textDecoration: 'none',
                      fontSize: '16px',
                      padding: '12px 20px',
                      display: 'block',
                      transition: 'background-color 0.3s ease',
                      borderBottom: '1px solid rgba(255,255,255,0.1)'
                    }}>Prêmio</a>
                  </li>
                  <li>
                    <a href="https://portalbarcarena.com.br/camarabarcarena/" className="mobile-menu-link" style={{
                      color: '#fff',
                      textDecoration: 'none',
                      fontSize: '16px',
                      padding: '12px 20px',
                      display: 'block',
                      transition: 'background-color 0.3s ease',
                      borderBottom: '1px solid rgba(255,255,255,0.1)'
                    }}>CMB</a>
                  </li>
                  <li>
                    <a href="https://portalbarcarena.com.br/travessias/" className="mobile-menu-link" style={{
                      color: '#fff',
                      textDecoration: 'none',
                      fontSize: '16px',
                      padding: '12px 20px',
                      display: 'block',
                      transition: 'background-color 0.3s ease',
                      borderBottom: '1px solid rgba(255,255,255,0.1)'
                    }}>Travessias</a>
                  </li>
                  <li>
                    <a href="https://portalbarcarena.com.br/parceiros/" className="mobile-menu-link" style={{
                      color: '#fff',
                      textDecoration: 'none',
                      fontSize: '16px',
                      padding: '12px 20px',
                      display: 'block',
                      transition: 'background-color 0.3s ease',
                      borderBottom: '1px solid rgba(255,255,255,0.1)'
                    }}>Parceiros</a>
                  </li>
                  <li>
                    <a href="https://portalbarcarena.com.br/esportes/" className="mobile-menu-link" style={{
                      color: '#fff',
                      textDecoration: 'none',
                      fontSize: '16px',
                      padding: '12px 20px',
                      display: 'block',
                      transition: 'background-color 0.3s ease'
                    }}>Esportes</a>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>

        {/* Header Desktop */}
        <div className="hidden md:block">
          {/* Linha superior - redes sociais, logo, pesquisa */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1px 0',
            minHeight: '80px'
          }}>
            {/* Redes sociais à esquerda */}
            <div style={{
              display: 'flex',
              gap: '20px',
              alignItems: 'center',
              flex: '0 0 auto',
              paddingLeft: '25px',
            }}>
              <a href="https://www.facebook.com/portalbarcarenapa" target="_blank" rel="noopener noreferrer" style={{color: '#fff', fontSize: '20px', transition: 'color 0.3s ease'}}>
                <i className="fab fa-facebook"></i>
              </a>
              <a href="https://www.instagram.com/portalbarcarena/" target="_blank" rel="noopener noreferrer" style={{color: '#fff', fontSize: '20px', transition: 'color 0.3s ease'}}>
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.tiktok.com/@portalbarcarena" target="_blank" rel="noopener noreferrer" style={{color: '#fff', fontSize: '20px', transition: 'color 0.3s ease'}}>
                <i className="fab fa-tiktok"></i>
              </a>
              <a href="https://www.linkedin.com/company/portalbarcarena/" target="_blank" rel="noopener noreferrer" style={{color: '#fff', fontSize: '20px', transition: 'color 0.3s ease'}}>
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://www.youtube.com/@portalbarcarena" target="_blank" rel="noopener noreferrer" style={{color: '#fff', fontSize: '20px', transition: 'color 0.3s ease'}}>
                <i className="fab fa-youtube"></i>
              </a>
              <a href="https://x.com/portalbarcarena" target="_blank" rel="noopener noreferrer" style={{color: '#fff', fontSize: '20px', transition: 'color 0.3s ease'}}>
                <i className="fab fa-x-twitter"></i>
              </a>
            </div>

            {/* Logo no centro */}
            <div style={{
              flex: 1,
              textAlign: 'center',
              display: 'flex',
              justifyContent: 'center'
            }}>
              <a href="https://portalbarcarena.com.br" style={{textDecoration: 'none'}}>
                <img
                  src="https://portalbarcarena.com.br/wp-content/uploads/2025/02/Portal_Barcarena_h_branco_1.svg"
                  alt="Portal Barcarena"
                  style={{
                    height: '60px',
                    width: 'auto',
                    maxWidth: '250px'
                  }}
                />
              </a>
            </div>

            {/* Barra de pesquisa à direita */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#fff',
              borderRadius: '3px',
              padding: '5px 15px',
              minWidth: '230px',
              flex: '0 0 auto'
            }}>
              <i className="fas fa-search" style={{color: '#666', marginRight: '10px', fontSize: '16px'}}></i>
              <input
                type="search"
                placeholder=""
                aria-label="Pesquisar no site"
                style={{
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  color: '#333',
                  width: '100%',
                  fontSize: '14px'
                }}
              />
            </div>
          </div>

          {/* Menu de navegação */}
          <nav style={{
            padding: '15px 0',
            minHeight: '60px'
          }}>
            <ul style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              justifyContent: 'center',
              gap: '30px',
              flexWrap: 'wrap'
            }}>
              <li>
                <a href="https://portalbarcarena.com.br/" style={{
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px',
                  transition: 'color 0.3s ease'
                }}>Início</a>
              </li>
              <li>
                <a href="https://portalbarcarena.com.br/noticias-de-barcarena/" style={{
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px',
                  transition: 'color 0.3s ease'
                }}>Notícias</a>
              </li>
              <li>
                <a href="https://portalbarcarena.com.br/portos-e-industrias/" style={{
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px',
                  transition: 'color 0.3s ease'
                }}>Portos e Indústrias</a>
              </li>
              <li>
                <a href="https://portalbarcarena.com.br/guia-comercial/" style={{
                  color: '#47B354',
                  textDecoration: 'none',
                  fontSize: '16px',
                  transition: 'color 0.3s ease'
                }}>Guia Comercial</a>
              </li>
              <li>
                <a href="https://portalbarcarena.com.br/empregos/" style={{
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px',
                  transition: 'color 0.3s ease'
                }}>Empregos</a>
              </li>
              <li>
                <a href="https://portalbarcarena.com.br/premio/" style={{
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px',
                  transition: 'color 0.3s ease'
                }}>Prêmio</a>
              </li>
              <li>
                <a href="https://portalbarcarena.com.br/camarabarcarena/" style={{
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px',
                  transition: 'color 0.3s ease'
                }}>CMB</a>
              </li>
              <li>
                <a href="https://portalbarcarena.com.br/travessias/" style={{
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px',
                  transition: 'color 0.3s ease'
                }}>Travessias</a>
              </li>
              <li>
                <a href="https://portalbarcarena.com.br/parceiros/" style={{
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px',
                  transition: 'color 0.3s ease'
                }}>Parceiros</a>
              </li>
              <li>
                <a href="https://portalbarcarena.com.br/esportes/" style={{
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px',
                  transition: 'color 0.3s ease'
                }}>Esportes</a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default WpHeader; 