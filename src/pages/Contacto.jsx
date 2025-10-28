import "../assets/css/Contacto.css";
export default function Contacto() {
  return (
    <section>
      <h2>Contáctanos</h2>
      <form>
        <div>
          <label>Nombres</label>
          <input type="text" name="nombres" />
        </div>
        <div>
          <label>Apellidos</label>
          <input type="text" name="apellidos" />
        </div>
        <div>
          <label>Mensaje</label>
          <textarea name="mensaje"></textarea>
        </div>
        <button type="submit">Enviar</button>
      </form>
    </section>
  );
}
