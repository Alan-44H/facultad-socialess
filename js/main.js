
const form = document.getElementById('form-contacto');

if (form) {

    const estado = document.getElementById('estado');

    form.addEventListener('submit', (e) => {

        e.preventDefault();

        estado.innerHTML = '';

        if (!form.checkValidity()) {

            form.classList.add('was-validated');

            const primero = form.querySelector(':invalid');

            primero.focus();

            estado.innerHTML = '<div class="alert alert-danger">Revisa los campos marcados en rojo y vuelve a enviar.</div>';

            return;

        }

        estado.innerHTML = '<div class="alert alert-success">Consulta enviada. Te responderemos en 2 días hábiles.</div>';

        form.reset();

        form.classList.remove('was-validated');

    });

}
