let opcao;

do {
    opcao = prompt("Menu:\n1 - Inserir produto\n2 - Lista produtos\n3 - Sair");

    if (opcao == "1") {
        alert("Produto inserido!");
    } else if (opcao == "2") {
        alert("Listando produtos...");
    }
} while (opcao != "3");

alert("Sistema encerrado!");