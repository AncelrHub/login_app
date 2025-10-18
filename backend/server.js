const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Datos simulados (hardcoded) — en vez de DB
const USER = {
  email: 'usuario@correo.com',
  password: '123456'
};

// Ruta de login
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (email === USER.email && password === USER.password) {
    // Login correcto
    return res.status(200).json({
      success: true,
      message: 'Inicio de sesión exitoso',
      token: 'abc123xyz' // token ficticio o podrías generar un JWT
    });
  } else {
    // Error de credenciales
    return res.status(401).json({
      success: false,
      message: 'Credenciales incorrectas'
    });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
