function Footer({ nome, email, whatsapp }) {
  return (
    <footer className="rodape">
      <div className="container rodape__linha">
        <span>
          © 2026 {nome} · {email} ·
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            {' '}WhatsApp
          </a>
        </span>
        <span>feito com React · Juventude Dev</span>
      </div>
    </footer>
  )
}
 
export default Footer