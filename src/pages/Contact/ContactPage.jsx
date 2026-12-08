import styles from "./ContactPage.module.css";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { Helmet } from "react-helmet-async";

const numeroContacto = "+54 11 4782-1450";
const datosContacto = [
  {
    titulo: "Escribinos",
    detalle: "hola@casacuero.com",
    href: "mailto:hola@casacuero.com",
    accion: "Enviar correo",
    icono: FaEnvelope,
  },
  {
    titulo: "Llamanos",
    detalle: numeroContacto,
    href: "tel:+541147821450",
    accion: "Llamar",
    icono: FaPhoneAlt,
  },
  {
    titulo: "WhatsApp",
    detalle: `Escribinos al ${numeroContacto}`,
    href: "https://wa.me/541147821450?text=Hola%2C%20Casa%20Cuero",
    accion: "Abrir WhatsApp",
    icono: FaWhatsapp,
    externo: true,
  },
  {
    titulo: "Visitanos",
    detalle: "Thames 1450, Palermo, Ciudad Autónoma de Buenos Aires",
    href: "https://www.google.com/maps/search/?api=1&query=Thames%201450%2C%20Palermo%2C%20Buenos%20Aires",
    accion: "Ver en Google Maps",
    icono: FaMapMarkerAlt,
    externo: true,
  },
];

export default function ContactPage() {
  return (
    <section
      className={`${styles.page} container-fluid d-flex align-items-center py-5`}
      aria-labelledby="contact-title"
    >
      <Helmet>
        <title>Contacto | Casa Cuero</title>
        <meta
          name="description"
          content="Contactate con Casa Cuero por correo, teléfono, WhatsApp o visitanos en Palermo."
        />
      </Helmet>
      
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-9">
            <section className={`card shadow-sm ${styles.card}`}>
              <div className="card-body p-4 p-md-5">
                <header className={styles.header}>
                  <span className={styles.eyebrow}>Casa Cuero</span>
                  <h1 id="contact-title" className="display-6 fw-bold mb-2">
                    Contacto
                  </h1>
                  <p className="text-secondary mb-0">
                    ¿Tenés una consulta? Estamos para ayudarte.
                  </p>
                </header>

                <div className="row row-cols-1 row-cols-md-2 g-3">
                  {datosContacto.map(
                    ({
                      titulo,
                      detalle,
                      href,
                      accion,
                      externo,
                      icono: Icono,
                    }) => (
                      <div className="col" key={titulo}>
                        <article className={`card h-100 ${styles.contactCard}`}>
                          <div className="card-body">
                            <Icono className={styles.icon} aria-hidden="true" />

                            <h2 className="h5 card-title">{titulo}</h2>
                            <p className={`card-text ${styles.detail}`}>
                              {detalle}
                            </p>
                            <a
                              className={`btn ${styles.contactLink}`}
                              href={href}
                              target={externo ? "_blank" : undefined}
                              rel={externo ? "noopener noreferrer" : undefined}
                            >
                              {accion}
                            </a>
                          </div>
                        </article>
                      </div>
                    ),
                  )}
                </div>

                <p className={styles.demoNote}>
                  Información de contacto ficticia para la demostración del
                  proyecto.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
