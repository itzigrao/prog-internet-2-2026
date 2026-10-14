const STORAGE_KEY = 'garopaba_vitrine_servicos';

export const DADOS_INICIAIS = [ 
    {
        id: '1',
        nome: 'Clube do Gelo',
        categoria: 'Turismo',
        bairro: 'Centro de Ibiraquera',
        precoBase: 150.00,
        telefone: '48999992333',
        descricao:  'Uma experiência de imersão no gelo que restaura a vida'

    }
];


export function carregarDadosIniciais(){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DADOS_INICIAIS))
    return DADOS_INICIAIS;
}

export function obterServicos() {
    const dados = localStorage.getItem(STORAGE_KEY);
    if (!dados) {
        return carregarDadosIniciais();
    }
    try {
        return JSON.parse(dados)

    } catch (e) {
        console.error('Erro ao processar dados da vitrine:', e);
        return[];
    }
    
}   

export function salvarServico(novoServico) {
    const servicos = obterServicos();
    const servicoCompleto = {
        id: Date.now().toString(),
        dataCadastro: new Date().toISOString(),
    ...novoServico
};
    servicos.unshift(servicoCompleto);
    localStorage.setItem(STORAGE_KEY,
        JSON.stringify(servicos));
    return servicoCompleto;
}

export function atualizarServico(id, dados) {
    const servicos = obterServicos();
    const index = servicos.findIndex(s => s.id === id);
    if (index !== -1) {
        servicos[index] = {
        ...servicos[index],
        ...dados,
        dataEdicao: new Date().toISOString()
    };
        localStorage.setItem(STORAGE_KEY,
            JSON.stringify(servicos));
        return servicos[index];
    }
    return null;
}
export function removerServico(id) {
    const servicos = obterServicos();
    const filtrados = servicos.filter(s => s.id !== id);
    localStorage.setItem(STORAGE_KEY,
        JSON.stringify(filtrados));
    return filtrados;
}



