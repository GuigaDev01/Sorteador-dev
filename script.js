const buttonSorter = document.querySelectot('.button')

function sort() {
    const valueMin = Math.ceil(document.querySelector('.input-1').value)
    const valueMax = Math.floor(document.querySelector('.input-2').value)
    const result = Math.floor(Math.random() * (valueMax - valueMin + 1)) + valueMin;

    if (valueMin === '' || valueMax === '') {
        alert('Preencha os campos corretamente!')
    }
    if (valueMin > valueMax) {
        alert('O valor mínimo não pode ser maior que o valor máximo!')
    }
    if (valueMin === valueMax) {
        alert('Os valores não podem ser iguais!')
    }

    console.log(result)
    document.querySelector('.result-number').innerHTML = result;


}
