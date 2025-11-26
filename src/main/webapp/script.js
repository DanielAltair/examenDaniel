/**
 * 
 */
var saldo = 0;// variable que declara el saldo.
//Función que elije que función relizar dependiendo de lo que elija el usuario.
function calcular(){
	let seleccion = document.getElementById("seleccion").value;
	switch(seleccion){
		case "0":
			alert("Elija una opción válida.");
			break;
			
		case "1":
			ingresarDinero();
			break;
			
		case "2":
			retirarDinero();
			break;
			
		case "3":
			invertirDinero();
			
		default:
			break;
	}
}
//Función para cuando ingresa dinero.
function ingresarDinero(){
	let cantidad = Number(document.getElementById("cantidad").value);
	if(cantidad<=0){
		alert("Elija una cantidad válida");
	}else{
		saldo = saldo + cantidad;
		document.getElementById("dinero").innerText="Dinero en la cuenta: "+ saldo+ "€";
		document.getElementById("lista").innerHTML+="<li>"+"Has ingresado: "+ cantidad +"€"+"</li>";
		
	}
}
//Función para cuando retira dinero.
function retirarDinero(){
	let cantidad = document.getElementById("cantidad").value;
	if(cantidad<=0 || cantidad>saldo){
		alert("No tiene dinero para retirar.");
	}else{
		saldo = saldo - cantidad;
		document.getElementById("dinero").innerText="Dinero en la cuenta: "+ saldo + "€";
		document.getElementById("lista").innerHTML+="<li>"+"Has retirado"+ cantidad +"€"+"</li>";
	}
}
//Función para cuando inverte dinero. 
function invertirDinero(){
	let cantidad = document.getElementById("cantidad").value;
	if(cantidad<=0 || cantidad>saldo){
			alert("Elija una cantidad válida");
	}else if(cantidad<1000){
		invertido1 = cantidad * 1.01;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Primer Mes: "+ invertido1 +"€"+"</li>";
		invertido2 = invertido1 * 1.01;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Segundo Mes: "+ invertido2 +"€"+"</li>";
		invertido3 = invertido2 * 1.01;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Tercer Mes: "+ invertido3 +"€"+"</li>";
		invertido4 = invertido3 * 1.01;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Cuarto Mes: "+ invertido4 +"€"+"</li>";
		invertido5 = invertido4 * 1.01;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Quinto Mes: "+ invertido5 +"€"+"</li>";
		invertido6 = invertido5 * 1.01;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Sexto Mes: "+ invertido6 +"€"+"</li>";
		invertido7 = invertido6 * 1.01;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Séptimo Mes: "+ invertido7 +"€"+"</li>";
		invertido8 = invertido7 * 1.01;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Octavo Mes: "+ invertido8 +"€"+"</li>";
		invertido9 = invertido8 * 1.01;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Noveno Mes: "+ invertido9 +"€"+"</li>";
		invertido10 = invertido9 * 1.01;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Décimo Mes: "+ invertido10 +"€"+"</li>";
		invertido11 = invertido10 * 1.01;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Onceavo Mes: "+ invertido11 +"€"+"</li>";
		invertido12 = invertido11 * 1.01;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Doceavo Mes: "+ invertido12 +"€"+"</li>";
	}else if(cantidad>=1000 && cantidad<=5000){
		invertir1 = cantidad * 1.025;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Primer Mes: "+ invertir1 +"€"+"</li>";
		invertir2 = invertir1 * 1.025;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Segundo Mes: "+ invertir2 +"€"+"</li>";
		invertir3 = invertir2 * 1.025;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Tercer Mes: "+ invertir3 +"€"+"</li>";
		invertir4 = invertir3 * 1.025;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Cuarto Mes: "+ invertir4 +"€"+"</li>";
		invertir5 = invertir4 * 1.025;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Quinto Mes: "+ invertir5 +"€"+"</li>";
		invertir6 = invertir5 * 1.025;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Sexto Mes: "+ invertir6 +"€"+"</li>";
		invertir7 = invertir6 * 1.025;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Séptimo Mes: "+ invertir7 +"€"+"</li>";
		invertir8 = invertir7 * 1.025;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Octavo Mes: "+ invertir8 +"€"+"</li>";
		invertir9 = invertir8 * 1.025;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Noveno Mes: "+ invertir9 +"€"+"</li>";
		invertir10 = invertir9 * 1.025;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Décimo Mes: "+ invertir10 +"€"+"</li>";
		invertir11 = invertir10 * 1.025;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Onceavo Mes: "+ invertir11 +"€"+"</li>";
		invertir12 = invertir11 * 1.025;
		document.getElementById("listaOrdenada").innerHTML+="<li>"+"Inversión Doceavo Mes: "+ invertir12 +"€"+"</li>";
	}
	}
//Función para cambiar de divisa.
function cambiarDivisa(){
	document.getElementById("lista").innerHTML+="<li>"+"Has cambiado de divisa a $"+"</li>";
	document.getElementById("dinero").innerText="Dinero en la cuenta: "+ saldo + "$";
	
}


function validarCondiciones(){
		const estadoCheck = document.getElementById("validacion").checked;
		if(estadoCheck){//si estan aceptadas
			document.getElementById("boton").disabled=false;
		}
		else{//no estan aceptadas
			document.getElementById("boton").disabled=true;
		}
	}