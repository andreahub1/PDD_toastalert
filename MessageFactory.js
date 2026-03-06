class MessageFactory {

    crear(tipo) {

        if (tipo == "alert") {
            return new AlertMensaje();
        }

        if (tipo == "toast") {
            return new ToastMensaje();
        }

    }

}

let fabrica = new MessageFactory();

function crearMensaje(tipo) {

    let mensaje = fabrica.crear(tipo);

    mensaje.mostrar();

}