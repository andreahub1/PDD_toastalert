class ToastMensaje {

    mostrar() {

        let toast = document.getElementById("toast");

        let mensaje = new bootstrap.Toast(toast);

        mensaje.show();

    }

}