   function validarCadastro(event) {
            const email = document.getElementById('email').value.trim();
            const senha = document.getElementById('senha').value;
            const numero = document.getElementById('numero').value.trim();
            const dataNascimento = document.getElementById('data_nascimento').value;

            if (!email.includes('@') || !email.includes('.')) {
                alert('Por favor, insira um e-mail válido.');
                return false;
            }

            if (senha.length < 6) {
                alert('A senha deve ter pelo menos 6 caracteres.');
                return false;
            }

            const telefoneRegex = /^[0-9]{9,15}$/;
            if (!telefoneRegex.test(numero)) {
                alert('O telefone deve conter apenas números (9 a 15 dígitos).');
                return false;
            }

            if (!dataNascimento) {
                alert('Por favor, preencha a data de nascimento.');
                return false;
            }

            const hoje = new Date();
            const nascimento = new Date(dataNascimento);
            if (nascimento >= hoje) {
                alert('A data de nascimento deve ser no passado.');
                return false;
            } 
            window.location.href = "delogin.html";
            return true;
           
        }