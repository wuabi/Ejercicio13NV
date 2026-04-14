const txtVendedor = document.getElementById('txtVendedor');
const txtVenta = document.getElementById('txtVenta');
const txtComision = document.getElementById('txtComision');
const btnAgregar = document.getElementById('btnAgregar');
const detalleVenta = document.getElementById('detalleVenta');
const lblTotalV = document.getElementById('lblTotalV');
const lblTotalC = document.getElementById('lblTotalC');
const lblMayor = document.getElementById('lblMayor');
const lblMenor = document.getElementById('lblMenor');
const mensaje = document.getElementById('mensaje');

let contador = 0;
let totalV = 0;
let totalC = 0;
let mayorVenta = 0;
let menorVenta = 0;
let nombreMayor = "";
let nombreMenor = "";

btnAgregar.addEventListener('click', agregarVenta);

function agregarVenta(){

    const vendedor = txtVendedor.value.trim();
    const ventaA = txtVenta.value.trim();
    const comisionA = txtComision.value.trim();

    if(vendedor === '' || ventaA === '' || comisionA === ''){
        mensaje.textContent = "Por favor, complete todos los campos.";
        return;
    }

    const venta = parseFloat(ventaA);
    const comision = parseFloat(comisionA);

    if(isNaN(venta) || isNaN(comision) || venta <= 0 || comision <= 0){
        mensaje.textContent = "Datos no validos.";
        return;
    }

    mensaje.textContent = "";

    let gananciaComision = (venta * comision) / 100;
    let totalRecibido = venta + gananciaComision;

    contador++;
    totalV += venta;
    totalC += gananciaComision;

    if(contador === 1){
        mayorVenta = venta;
        menorVenta = venta;
        nombreMayor = vendedor;
        nombreMenor = vendedor;
    } else{
        if(venta > mayorVenta){
            mayorVenta = venta;
            nombreMayor = vendedor;
        }

        if(venta < menorVenta){
            menorVenta = venta;
            nombreMenor = vendedor;
        }
    }

    const fila = document.createElement('tr');

    fila.innerHTML = `
        <td>${contador}</td>
        <td>${vendedor}</td>
        <td>${venta.toFixed(2)}</td>
        <td>${comision}%</td>
        <td>${gananciaComision.toFixed(2)}</td>
        <td>${totalRecibido.toFixed(2)}</td>
    `;

    detalleVenta.appendChild(fila);

    lblTotalV.textContent = totalV.toFixed(2);
    lblTotalC.textContent = totalC.toFixed(2);
    lblMayor.textContent = `${nombreMayor} - ${mayorVenta.toFixed(2)}`;
    lblMenor.textContent = `${nombreMenor} - ${menorVenta.toFixed(2)}`;

    limpiar();
}

function limpiar(){
    txtVendedor.value = "";
    txtVenta.value = "";
    txtComision.value = "";
    txtVendedor.focus();
}