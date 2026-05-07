let resposta = document.getElementById('resposta')
let btn_cadastrar = document.getElementById('btn_cadastrar')

btn_cadastrar.addEventListener('click', (e)=>{
    e.preventDefault()
    let nome = document.getElementById('nome').value
    let marca = document.getElementById('marca').value
    let categoria = document.getElementById('categoria').value
    let ano = Number(document.getElementById('ano').value)
    let precoFabrica = Number(document.getElementById('precoFabrica').value)

    fetch('https://localhost:3000/veiculo',{
        method: 'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify(valores)
    })
})