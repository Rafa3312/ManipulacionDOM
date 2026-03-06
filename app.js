let noticias = JSON.parse(localStorage.getItem("noticias")) || [];
const titulo = document.querySelector("#titulo");
const nota = document.querySelector("#nota");
const texto = document.querySelector(".nota__texto");
const idInterno = document.querySelector("#idInterno");
const imgNota = document.querySelector("#imgNota");

const btnCambiarTitulo = document.querySelector("#btnCambiarTitulo");
const btnToggleDestacado = document.querySelector("#btnToggleDestacado");
const btnCambiarImagen = document.querySelector("#btnCambiarImagen");

function guardarNoticias() {
localStorage.setItem("noticias", JSON.stringify(noticias));
}

// 2) Leer contenido y atributos
idInterno.textContent = nota.dataset.id; // lee data-id

console.log("Título actual:", titulo.textContent);
console.log("Clase actual nota:", nota.className);

// 3) Actualizar contenido
btnCambiarTitulo.addEventListener("click", () => {
  titulo.textContent = "Panel de Noticias (Actualizado)";
});

// 4) Actualizar características (clases/atributos/estilos)
btnToggleDestacado.addEventListener("click", () => {
  nota.classList.toggle("destacada");
});

// 5) Cambiar atributo src (ejemplo real)
btnCambiarImagen.addEventListener("click", () => {
  const nueva = "https://upload.wikimedia.org/wikipedia/commons/4/43/The_Earth_seen_from_Apollo_17_with_transparent_background.png";

  imgNota.setAttribute("src", nueva);
  texto.textContent = "La imagen y el texto fueron actualizados desde el DOM.";
});

const formAdd = document.querySelector("#formAdd");
const inpTitulo = document.querySelector("#inpTitulo");
const inpTag = document.querySelector("#inpTag");
const lista = document.querySelector("#lista");

// Crear elemento de lista (agregar nodos)
function crearItem(titulo, tag) {
  const li = document.createElement("li");
  li.className = "item";

  li.innerHTML = `
    <div>
      <strong class="item__title"></strong>
      <div class="item__meta">
        <span class="pill"></span>
        <span class="muted"></span>
      </div>
    </div>
    <div class="actions">
      <button data-action="toggle">Destacar</button>
      <button data-action="delete">Eliminar</button>
    </div>
  `;

  li.querySelector(".item__title").textContent = titulo;
  li.querySelector(".pill").textContent = tag;
  li.querySelector(".muted").textContent = `Creado: ${new Date().toLocaleString()}`;

  return li;
}

// Evento submit (agregar)
formAdd.addEventListener("submit", (e) => {
  e.preventDefault();

  const tituloVal = inpTitulo.value.trim();
  const tagVal = inpTag.value.trim();

  if (!tituloVal || !tagVal) return;

  const item = crearItem(tituloVal, tagVal);
  lista.prepend(item); // agrega al inicio
  noticias.unshift({
  titulo: tituloVal,
  tag: tagVal,
  fecha: new Date().toLocaleString(),
  destacada:false
  });

  guardarNoticias();
  formAdd.reset();
  inpTitulo.focus();
});

// Delegación de eventos (eliminar y toggle sin agregar listeners por item)
lista.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const li = e.target.closest(".item");
  const action = btn.dataset.action;

  if(action === "delete"){

  const index = [...lista.children].indexOf(li);

  noticias.splice(index,1);

  guardarNoticias();

  li.remove();

  }

  if(action === "toggle"){

  li.classList.toggle("destacada");

  const index = [...lista.children].indexOf(li);

  noticias[index].destacada = li.classList.contains("destacada");

  guardarNoticias();

  }
});

function cargarNoticias(){

noticias.forEach(n => {

const li = crearItem(n.titulo,n.tag);

if(n.destacada){
li.classList.add("destacada");
}

lista.appendChild(li);

});

}

cargarNoticias();