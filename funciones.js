// Configuración de ETÉREO
const numeroWhatsapp = "5359144173";
const tasaCambio = 980;
let monedaActual = "CUP";

function formatoPrecio(valor, moneda) {
  return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 }).format(valor) + " " + moneda;
}

function actualizarPrecios() {
  document.querySelectorAll(".producto").forEach((tarjeta) => {
    const precioCUP = Number(tarjeta.dataset.precioCup);
    const elemento = tarjeta.querySelector("[data-precio]");
    if (!elemento || !Number.isFinite(precioCUP)) return;
    elemento.textContent = monedaActual === "CUP"
      ? formatoPrecio(precioCUP, "CUP")
      : formatoPrecio(precioCUP / tasaCambio, "USD");
  });
  const boton = document.getElementById("cambiar-moneda");
  if (boton) boton.textContent = monedaActual === "CUP" ? "Mostrar precios en USD" : "Mostrar precios en CUP";
}

const botonMoneda = document.getElementById("cambiar-moneda");
if (botonMoneda) botonMoneda.addEventListener("click", () => {
  monedaActual = monedaActual === "CUP" ? "USD" : "CUP";
  actualizarPrecios();
});
actualizarPrecios();

// Búsqueda y filtros del catálogo
const campoBusqueda = document.getElementById("busqueda");
const botonesFiltro = document.querySelectorAll(".filtro");
let categoriaActual = "Todos";
function filtrarProductos() {
  const texto = (campoBusqueda?.value || "").trim().toLocaleLowerCase("es");
  document.querySelectorAll(".producto").forEach((producto) => {
    const coincideCategoria = categoriaActual === "Todos" || producto.dataset.categoria === categoriaActual;
    const coincideTexto = producto.textContent.toLocaleLowerCase("es").includes(texto);
    producto.hidden = !(coincideCategoria && coincideTexto);
  });
}
if (campoBusqueda) campoBusqueda.addEventListener("input", filtrarProductos);
botonesFiltro.forEach((boton) => boton.addEventListener("click", () => {
  categoriaActual = boton.dataset.categoria;
  botonesFiltro.forEach((b) => b.classList.toggle("activo", b === boton));
  filtrarProductos();
}));

// Contacto general y consultas de productos por WhatsApp
const botonGeneral = document.getElementById("whatsapp-general");
if (botonGeneral) {
  const mensaje = encodeURIComponent("Hola, quisiera información sobre sus detalles y productos.");
  botonGeneral.href = `https://wa.me/${numeroWhatsapp}?text=${mensaje}`;
  botonGeneral.target = "_blank";
}
document.querySelectorAll(".comprar").forEach((boton) => {
  boton.addEventListener("click", (evento) => {
    evento.preventDefault();
    const producto = boton.dataset.producto || "un producto del catálogo";
    const mensaje = encodeURIComponent(`Hola, estoy interesado/a en: ${producto}. ¿Podrían darme más información y confirmar disponibilidad?`);
    window.open(`https://wa.me/${numeroWhatsapp}?text=${mensaje}`, "_blank", "noopener");
  });
});

// Menú adaptable a móviles
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");
if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    const abierto = navbar.classList.toggle("abierto");
    menuToggle.setAttribute("aria-expanded", String(abierto));
  });
  navbar.querySelectorAll("a").forEach((enlace) => enlace.addEventListener("click", () => {
    navbar.classList.remove("abierto");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}
