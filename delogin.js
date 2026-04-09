document.addEventListener('DOMContentLoaded', function() {
            const loginButton = document.getElementById('botao');
            loginButton.addEventListener('click', function() {
                const email = document.querySelector('input[type="email"]').value;
                const password = document.querySelector('input[type="password"]').value;

                if (!email || !password) {
                alert('Por favor, preencha todos os campos.');
                return false;
                }

                if (email === "alan@gmail.com" && password === "1234567") {
                window.location.href = "delicias_fake.html"
                } else {
                alert('Usuário ou senha incorretos.');
                }
            });
            });
            
            
                
           