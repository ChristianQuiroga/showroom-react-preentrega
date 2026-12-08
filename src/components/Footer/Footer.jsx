import style from "./Footer.module.css";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className={style.footer}>
      <section className={style.company} aria-labelledby="company-title">
        <h2 id="company-title">Casa Cuero</h2>
        <p>Diseño y confección de prendas de cuero.</p>
        <address>
          <p>
            <FaMapMarkerAlt className={style.contactIcon} aria-hidden="true" />
            <span>Visítanos</span>
            Thames 1450, Palermo, Ciudad Autónoma de Buenos Aires
          </p>

          <p>
            <FaEnvelope className={style.contactIcon} aria-hidden="true" />
            <span>Escríbenos</span>
            <a href="mailto:hola@casacuero.com">hola@casacuero.com</a>
          </p>

          <p>
            <FaPhoneAlt className={style.contactIcon} aria-hidden="true" />
            <span>Llámanos</span>
            <a href="tel:+541147821450">+54 11 4782-1450</a>
            <a
              href="https://wa.me/5491147821450"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className={style.contactIcon} aria-hidden="true" />
              WhatsApp
            </a>
          </p>
        </address>
        <p className={style.text}>
          &copy; 2026 Casa Cuero. Derechos reservados.
        </p>
      </section>
    </footer>
  );
}

export default Footer;
