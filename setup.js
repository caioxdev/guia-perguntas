const fs = require('fs');

if (!fs.existsSync('.env')) {
  fs.copyFileSync('.env.example', '.env');
  console.log('.env criado com sucesso!');
} else {
  console.log('.env já existe.');
}