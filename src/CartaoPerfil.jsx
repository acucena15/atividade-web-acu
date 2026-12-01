function CartaoPerfil() {
  return (
    <div className="container" style={{ marginTop: "40px" }}>
      {/* Seção Sobre Mim */}
      <div id="perfil" className="row">
        <div className="col s12 m10 offset-m1">
          <div className="card pink lighten-5 z-depth-2">
            <div className="card-content pink-text text-darken-4">
              <span className="card-title" style={{ fontWeight: "bold" }}>
                Açúcena Alves Soares 🌷✨
              </span>
              <p style={{ marginTop: "15px", fontSize: "16px" }}>
                Olá! Sou estudante do <strong>CTBJ</strong> e estou concluindo o Ensino Médio.
                Esta é a minha atividade prática de <strong>Desenvolvimento Web</strong>,
                criada em React JS e estilizada com Materialize CSS para unir aprendizado,
                criatividade e design. 🩷
              </p>
              <div style={{ marginTop: "20px" }}>
                <span className="chip pink lighten-4 pink-text text-darken-4">CTBJ 🎓</span>
                <span className="chip pink lighten-4 pink-text text-darken-4">React JS ⚛️</span>
                <span className="chip pink lighten-4 pink-text text-darken-4">Desenvolvimento Web 🌟</span>
              </div>
            </div>
            <div className="card-action pink lighten-4">
              <a
                href="https://github.com/acucena15"
                target="_blank"
                rel="noreferrer"
                className="waves-effect waves-light btn pink darken-1"
              >
                Meu Perfil no GitHub 🤍
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Seção Projetos */}
      <div id="projetos" className="row" style={{ marginTop: "30px" }}>
        <div className="col s12 m10 offset-m1">
          <h5 className="pink-text text-darken-3" style={{ fontWeight: "bold", marginBottom: "20px" }}>
            Meus Projetos no GitHub 🌷
          </h5>
          <div className="card white z-depth-1" style={{ borderLeft: "5px solid #d81b60" }}>
            <div className="card-content pink-text text-darken-4">
              <span className="card-title" style={{ fontWeight: "bold" }}>
                Desenvolvimento Web 💻
              </span>
              <p style={{ marginTop: "10px" }}>
                Repositório dedicado às minhas atividades práticas, exercícios e projetos
                desenvolvidos durante a disciplina de Desenvolvimento Web no CTBJ.
              </p>
            </div>
            <div className="card-action pink lighten-5">
              <a
                href="https://github.com/acucena15/Desenvolvimento-Web"
                target="_blank"
                rel="noreferrer"
                className="waves-effect waves-light btn-small pink darken-1"
              >
                Acessar Repositório ✨
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartaoPerfil;