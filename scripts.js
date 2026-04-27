// Cotação de moedas do dia.
let USD = 5
let EUR = 5.5
let GBP = 6.5

// Obtendo os elementos do formulário.
const form = document.querySelector("form")
const currency = document.getElementById("currency")
const amount = document.getElementById("amount")
const footer = document.querySelector("main footer")
const descrption = document.getElementById("description")
const result = document.getElementById("result")

//Manipulando o input amount para receber somente números.
amount.addEventListener("input", () => {
    const Regex = /\D+/g
    amount.value = amount.value.replace(Regex, "")
})

// Captando o evento de submit (enviar) do formulário.
form.onsubmit = (event) => {
    event.preventDefault()

    switch (currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "US$")
            break

        case "EUR":
            convertCurrency(amount.value, EUR, "₤")
            break

        case "GBP":
            convertCurrency(amount.value, GBP, "£")
            break
    }
}

// Função para converter a moeda
function convertCurrency(amount, price, symbol) {
try {
    // Exibindo a cotação da moeda selecionada
    descrption.textContent = (symbol +" 1 = R$ " + price.toFixed(2).replace(".", ","))

    // Calcula e mostra o resultado da cotação
    let total = String(amount * price)

    if (isNaN(total)) {
        return alert("Pro favor, digite o valor corretamente para converter")
    }
    result.textContent = ("R$ " + Number(total).toFixed(2).replace(".", ","))

    // Aplica a classe que exibe o footer para mostrar o resultado
    footer.classList.add("show-result")
}
catch (error)  {
    // Remove a classe do footer removendo ele da tela
    footer.classList.remove("show-result")

    console.log(error)
    alert("Não foi possivel converter. Tente novamente mais tarde")
}
}