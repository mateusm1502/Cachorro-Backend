import RepositoryCachorro from "../repository/cachorro.js"

class ServiceCachorro {
    // Core: Regra de Negocio
    Buscar() {
       return RepositoryCachorro
    }

    Detalhe(id) {
        if(!id) {
            throw new Error("Favor informar o ID")
        }
    const cachorro = cachorro.find(it => it.id === id)

    if(!cachorro) {
        throw new Error(`ID ${id} do carro nao encontrado`)
    }

    return cachorro
    }

    // Funcao(parametros, parametros, parametros)
    Criar(id, marca, ano) {
        if (!id || !marca || !ano) {
        throw new Error({ mensagem: "Favor informar todos os dados"})
    }
    RepositoryCachorro.push({ id, marca, ano })
    return{id, marca, ano}
    }

    Alterar() {}

    Deletar(id) {
        if (!id) {
            throw new Error("Favor informar o ID")
    }
        RepositoryCachorro.splice(it => it.id === id, 1)

        return id
    }
}

export default new ServiceCachorro()