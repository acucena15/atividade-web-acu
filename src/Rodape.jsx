function Rodape() {
  return (
    <footer id="contato" className="page-footer pink darken-1" style={{ marginTop: "60px" }}>
      <div className="container">
        <div className="row">
          <div className="col l6 s12">
            <h5 className="white-text">Açúcena Alves Soares 🌷</h5>
            <p className="pink-text text-lighten-5">
              Estudante do CTBJ — Atividade Prática 01 de Desenvolvimento Web
              desenvolvida com React JS e Materialize CSS. 🩷✨
            </p>
          </div>
          <div className="col l5 offset-l1 s12">
            <h5 className="white-text">Contato &amp; Links 🌟</h5>
            <ul>
              <li>
                <a
                  className="pink-text text-lighten-5"
                  href="mailto:acucena.soares@ufpi.edu.br"
                >
                  ✉️ acucena.soares@ufpi.edu.br
                </a>
              </li>
              <li style={{ marginTop: "8px" }}>
                <a
                  className="pink-text text-lighten-5"
                  href="https://github.com/acucena15"
                  target="_blank"
                  rel="noreferrer"
                >
                  💻 GitHub: @acucena15
                </a>
              </li>
              <li style={{ marginTop: "8px" }}>
                <a
                  className="pink-text text-lighten-5"
                  href="https://github.com/acucena15/Desenvolvimento-Web"
                  target="_blank"
                  rel="noreferrer"
                >
                  📂 Repositório Desenvolvimento Web
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-copyright pink darken-2">
        <div className="container">
          © 2026 Açúcena Alves Soares • CTBJ • Feito com 🤍 e React JS
        </div>
      </div>
    </footer>
  );
}

export default Rodape;