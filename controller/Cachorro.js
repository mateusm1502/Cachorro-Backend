import cachorro from "../repository/cachorro.js"
import ServiceCachorro from "../service/cachorro.js"

class ControllerCachorro {

    Buscar (_, res) {
        try {
            const cachorro = ServiceCachorro.Buscar()
            res.send({ mensagem: cachorro })
        } catch (error) {
            res.status(500).send({
                mensagem: error.menssage
            })
        }
    }

    Detalhe (req, res)  {
        try {
            const id = req.params.id
            const cachorro = ServiceCachorro.Detalhe(id)
            res.status(500).send({
                mensagem: error.menssage
            })
        } catch (error) {
            res.status(500).send({
                mensagem: error.menssage
            })
        }
    }

    Criar (req, res) {
        try {
            const { id, marca, ano } = req.body
            ServiceCachorro.Criar(id, marca, ano)
        } catch (error) {
            res.status(500).send({
                mensagem: error.menssage
            })
        }
        res.send({ mensagem: "Cadastro com sucesso"})
    }

    Alterar (req, res) {
        try {

        } catch (error) {
            res.status(500).send({
                mensagem: error.menssage
            })
        }
    }

    Deletar (req, res) {
        try {
            const id = req.body.id 

            ServiceCachorro.Deletar(id)
            res.send({ mensagem: "Deletado" })
        } catch (error) {
            res.status(500).send({
                mensagem: error.menssage
            })
        }
    }


}

export default new ControllerCachorro