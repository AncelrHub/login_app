localStorage.clear();
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const resultado = document.getElementById('resultado');
  const bienvenido = document.getElementById('bienvenido');
  resultado.textContent = 'Verificando...';
  bienvenido.textContent = '';

  try {
    const response = await fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (data.success) {
      resultado.style.color = 'green';
      resultado.textContent = data.message;
      bienvenido.textContent = `✅ Bienvenido, ${email}`;
    } else {
      resultado.style.color = 'red';
      resultado.textContent = data.message;
    }
  } catch (error) {
    resultado.style.color = 'red';
    resultado.textContent = 'Error al conectar con el servidor';
  }

  // 🔹 Limpia los campos después del intento de login
  document.getElementById('email').value = '';
  document.getElementById('password').value = '';
});
