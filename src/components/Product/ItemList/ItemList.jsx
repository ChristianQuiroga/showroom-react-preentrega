import Item from "../Item/Item";
import styles from "./ItemList.module.css";
import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";

function ItemList({ products }) {
  const [tallesSeleccionados, setTallesSeleccionados] = useState({});

  const SeleccionarTalle = (productId, talle) => {
    setTallesSeleccionados({
      ...tallesSeleccionados,
      [productId]: talle,
    });
  };

  return (
    <>
      <Container fluid className={styles.container}>
        <Row className="g-4 justify-content-center">
          {products.map((product) => {
            const talleSeleccionado = tallesSeleccionados[product.id];

            const talleActual = product.talles.find(
              (item) => item.talle === talleSeleccionado,
            );

            const stockTalle = talleActual ? talleActual.cantidad : null;

            return (
              <Col key={product.id} xs={12} sm={6} lg={4}>
                <Item
                  {...product}
                  talleSeleccionado={talleSeleccionado}
                  stockTalle={stockTalle}
                  onSeleccionarTalle={(talle) =>
                    SeleccionarTalle(product.id, talle)
                  }
                />
              </Col>
            );
          })}
        </Row>
      </Container>
    </>
  );
}

export default ItemList;
