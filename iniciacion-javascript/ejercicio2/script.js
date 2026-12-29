//Se pide el Radio
const radio = Number(prompt("Introduce el radio de la esfera: "));

//Calculamos el volumen
const resultado = (4/3) * Math.PI * radio ** 3;
const formula = "4/3 * PI * radio³";

//Mostramos el mensaje
document.write(`El volumen de la esfera se calcula con la fórmula ${formula}, por tanto una esfera de radio ${radio} tiene un volumen de ${resultado}.`)
