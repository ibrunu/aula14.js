  const btn = document.getElementById("btn");
    const resultado = document.getElementById("resultado");

    btn.addEventListener("click", function() {
      const cep = document.getElementById("cep").value;

      fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(data => {
          resultado.innerHTML = `
            <p>CEP: ${data.cep}</p>
            <p>Logradouro: ${data.logradouro}</p>
            <p>Bairro: ${data.bairro}</p>
            <p>Cidade: ${data.localidade}</p>
            <p>Estado: ${data.uf}</p>
          `;
        })
        .catch(error => console.error(error));
    });
    