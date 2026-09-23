$(document).ready(function() {

    function formatarMoeda(valor) {
        return 'R$ ' + valor.toFixed(2).replace('.', ',');
    }
    
    

    function calcularTotal() {
        const precoLanche = parseFloat($('#select-lanche').val()) || 0;

        let somaAdicionais = 0;

        $('.check-adicional:checked').each(function() { // checked percorre os multiplos que o usuario clicou
            somaAdicionais += parseFloat($(this).val()) || 0; 
        });

        // PArse float conversão de string para float


        let qtd = parseInt($('#input-qtd').val()) || 1;
        const subtotal = (precoLanche + somaAdicionais) * qtd;
        const taxaEntrega = parseFloat($('#select-entrega').val()) || 0;

        let desconto = 0;

        if (subtotal >= 50) {
            desconto = subtotal * 0.10;
        }

        const totalGeral = subtotal + taxaEntrega - desconto;

        $('#resumo-subtotal').text(formatarMoeda(subtotal));
        $('#resumo-entrega').text(formatarMoeda(taxaEntrega));
        $('#resumo-desconto').text('- ' + formatarMoeda(desconto));
        $('#total-geral').text(formatarMoeda(totalGeral));

        $('#select-lanche, #select-entrega, .check-adicional')
            .on('change', calcularTotal);

        $('#input-qtd').on('input change', calcularTotal);

        calcularTotal();
    }

    

    


        // Escutadores em tempo real
        $('#select-lanche, #select-entrega, .check-adicional').on('change', calcularTotal);
        $('#input-qtd').on('input change', calcularTotal);
});

$('#btn-finalizar').on('click',function(){
    const pedido = {
        lanche: $('#select-lanche').val(),
        qtd: $('#input-qtd').val(),
        entrega: $('#select-entrega').val()
    };
    localStorage.setItem('rascunho_pedido', JSON.stringify(pedido));
    alert('Pedido salvo no navegador!');

});

