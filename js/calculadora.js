// inicializamos con window.onload para que se espere toda la pagina para empezar a operar
window.onload = iniciar;

function iniciar(){ // llamamos al boton calcular y le añadimos el evento click
let btnCalcular =document.getElementById("btnCalcular");
btnCalcular.addEventListener("click",clickBtnCalcular)
}

function clickBtnCalcular(){ //esta funcion se ejecuta cuando click en el boton 
    let txtAltura=document.getElementById("txtAltura");
    let altura = parseFloat(txtAltura.value);

    let txtPeso=document.getElementById("txtPeso");
    let peso=parseFloat(txtPeso.value);

     let imc = peso/(altura *altura)
     let redondeo= Math.round(imc);
    
     

    console.log(peso);
    console.log(altura);
    let resultadoIMC=document.getElementById("resultadoIMC");

if(redondeo){
    let consejos_container = document.getElementsByClassName("consejos");
  document.getElementById("bajo-peso").style.display = "none";
    document.getElementById("normal-peso").style.display = "none";
    document.getElementById("alto-peso").style.display = "none";
;
    if(redondeo<18.5){
        resultadoIMC.style.color="green";
        resultadoIMC.innerHTML=`El resultado de tu IMC es ${redondeo} estás bajo de peso`
        let consejos=document.getElementById("bajo-peso");
    
        consejos.style.display="block";

    }
    else if(18<=redondeo && redondeo<=25){
        resultadoIMC.style.color="orange";
        resultadoIMC.innerHTML=`El resultado de tu IMC es ${redondeo} estás bien pero deberias cuidarte`;
        let consejos=document.getElementById("normal-peso");
       
        consejos.style.display="block";
    }
    else if(redondeo>25) {
        resultadoIMC.style.color="red";
        resultadoIMC.innerHTML=`El resultado de tu IMC es ${redondeo} deberias ir al médico`;
        let consejos=document.getElementById("alto-peso");
        consejos.style.display="block";
    }
    


}
}

