function buscarUsuarios() {

  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => {
      if (!response.ok) {
        throw new Error(`Erro na requisição: ${response.status}`);
      }
      return response.json();
    })
    .then(usuarios => {
      console.log('Lista de usuários:');
      usuarios.forEach(usuario => {
        console.log(usuario.name);
      });
    })
    .catch(error => {
      console.error('Ocorreu um erro:', error);
    });
}
buscarUsuarios();
