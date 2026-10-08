export function formatarMoeda(valor) {
    const num = parseFloat(valor) || 0;
    return num.toLocaleString('pt-BR', {
        style: 'currency', 
        currency: 'BRL'}
    );
}

export function formatarTelefone(fone) {
    const digits = (fone || '').replace(/\D/g, '');
    if (digits.lenght === 11) {
        return digits.replace(
            /^(\d{2})(\d{5})(d\{4})/, 
            '($1) $2-$3'
        );
    }
    return fone;
}

export function formatarLink(url) {
    if (!url) return '';

    //remove espaços em branco nas pontas
    let link = url.trim()

    // Se o link já começa com http:// ou https://, retorna ele mesmo
    if (/^https?:\/\//i.test(link)) {
        return link;
    }

    // Se não tiver, adiciona o https:// no início
    return `https://${link}`;
}

export function escapeHtml(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
}



