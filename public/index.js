const mysqlForm = document.getElementById('mysqlForm');
const mysqlResult = document.getElementById('mysqlResult');
const firebaseSection = document.getElementById('firebaseSection');
const firebaseForm = document.getElementById('firebaseForm');
const firebaseResult = document.getElementById('firebaseResult');
const userIdField = document.getElementById('userIdField');

// ------------------ SUBIR A MYSQL ------------------
mysqlForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(mysqlForm);

  try {
    const res = await fetch('/mysql/upload', {
      method: 'POST',
      body: formData
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    mysqlResult.innerHTML = `
      <p><strong>${data.message}</strong></p>
      <p>Imagen guardada: <code>${data.filePath}</code></p>
      <img src="${data.filePath}" width="250">
    `;

    // Mostrar automáticamente el formulario de Firebase
    firebaseSection.style.display = 'block';
    userIdField.value = formData.get('email'); // email se usará como userId
    window.scrollTo(0, document.body.scrollHeight);

  } catch (err) {
    mysqlResult.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
});

// ------------------ SUBIR DATOS A FIREBASE (SIN IMAGEN) ------------------
firebaseForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Convertir los campos del formulario a un objeto normal
  const formData = new FormData(firebaseForm);
  const dataObj = Object.fromEntries(formData.entries());

  try {
    const res = await fetch('/firebase/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataObj)
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    firebaseResult.innerHTML = `
      <p><strong>${data.message}</strong></p>
      <p>Juego guardado con ID: ${data.gameId}</p>
    `;
  } catch (err) {
    firebaseResult.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
});
