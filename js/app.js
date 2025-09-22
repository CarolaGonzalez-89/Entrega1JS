// Arrays
const medicamentos = ["Ibuprofeno", "Optamox duo", "Novalgina"];
const frecuenciaDeToma = [8, 12, 6]; // frecuencia de horas de toma
const ultimaToma = [6, 9, 7]; // hace cuántas horas se tomó
const stockDeMedicamento = [2, 15, 10]; //Pastillas disponibles

// Función 1: Verificar estado de toma
function toma() {
  let mensaje = "Estado de toma:\n";
  let i = 0;
  for (let medicamento of medicamentos) {
    if (ultimaToma[i] >= frecuenciaDeToma[i]) {
      mensaje = mensaje + medicamento + " Tomar medicamento a la brevedad\n";
    } else {
      let faltan = frecuenciaDeToma[i] - ultimaToma[i];
      mensaje =
        mensaje +
        medicamento +
        " No tomar medicación, faltan " +
        faltan +
        " horas\n";
    }
    i++;
  }
  alert(mensaje);
}

// Función 2:

function disponibilidad() {
  let mensaje = "Disponibilidad de medicación:\n";
  let i = 0;
  for (let medicamento of medicamentos) {
    if (stockDeMedicamento[i] <= 2) {
      mensaje = mensaje + medicamento + " poco stock, debe comprar\n";
    } else {
      mensaje =
        mensaje +
        medicamento +
        " stock disponible, quedan " +
        stockDeMedicamento[i] +
        "\n";
    }
    i++;
  }
  alert(mensaje);
}

// Función 3: Agregar medicamento
function agregarMedicamento() {
  let nombre = prompt("Ingrese nombre de medicamento:");
  let frecuencia = parseInt(prompt("Cada cuántas horas se realiza la toma"));
  let ultima = parseInt(prompt("Hace cuántas horas se tomó por última vez"));
  let stock = parseInt(prompt("Qué cantidad de pastillas quedan"));

  medicamentos.push(nombre);
  frecuenciaDeToma.push(frecuencia);
  ultimaToma.push(ultima);
  stockDeMedicamento.push(stock);

  alert(
    "Se agregó medicamento: " +
      nombre +
      " (Se debe tomar cada " +
      frecuencia +
      " horas, última toma hace " +
      ultima +
      " horas. Con un stock disponible de " +
      stock +
      " pastillas)"
  );
}

// Menú
let menu = parseInt(
  prompt(
    "Elegir opción: \n 1- Verificar estado de toma \n 2- Controlar medicación disponible \n 3- Ingresar nuevo medicamento \n 4- Salir"
  )
);

while (menu !== 4) {
  switch (menu) {
    case 1:
      toma();
      break;
    case 2:
      disponibilidad();
      break;
    case 3:
      agregarMedicamento();
      break;
    default:
      alert("Opcion incorrecta");
  }

  menu = parseInt(
    prompt(
      "Elegir opción: \n 1- Verificar estado de toma \n 2- Controlar medicación disponible \n 3- Ingresar nuevo medicamento \n 4- Salir"
    )
  );
}

alert("Gracias por usar el asistente de medicacion!");
