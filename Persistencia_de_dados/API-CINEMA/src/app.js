const express = require('express')
const pool = require('./config/database')

const app = express()
app.use(express.json())

const queryAsync = (sql, values = []) => {
    return new Promise((resolve, reject) => {
        pool.query(sql, values, (err, results) => {
            if (err) reject(err)
            else resolve(results)
        })
    })
}

// ROTA INICIAL
app.get('/', (req, res) => {
    res.send("API CINEMA")
})

/* ================= FILMES ================= */

// LISTAR FILMES
app.get('/filmes', async (req, res) => {
    try {
        const filmes = await queryAsync('SELECT * FROM filme')

        res.json({
            sucesso: true,
            dados: filmes,
            total: filmes.length
        })
    } catch (erro) {
        console.error('Erro ao listar filmes:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao listar filmes',
            erro: erro.message
        })
    }
})

// BUSCAR FILME POR ID
app.get('/filmes/:id', async (req, res) => {
    try {
        const { id } = req.params

        if (!id || isNaN(id)) {
            return res.status(400).json({
                sucesso: false,
                mensagem: "ID de filme inválido"
            })
        }

        const filme = await queryAsync(
            "SELECT * FROM filme WHERE id = ?",
            [id]
        )

        res.json({
            sucesso: true,
            dados: filme[0] || null
        })

    } catch (erro) {
        console.error("Erro ao buscar filme:", erro)
        res.status(500).json({
            sucesso: false,
            mensagem: "Erro ao buscar filme",
            erro: erro.message
        })
    }
})

// CRIAR FILME
app.post('/filmes', async (req, res) => {
    try {
        let { titulo, genero, duracao, classificacao, data_lancamento } = req.body

        if (!titulo || !genero || duracao === undefined) {
            return res.status(400).json({
                sucesso: false,
                mensagem: "Título, gênero e duração são obrigatórios"
            })
        }

        duracao = Number(duracao)

        if (isNaN(duracao) || duracao <= 0) {
            return res.status(400).json({
                sucesso: false,
                mensagem: "Duração deve ser um número positivo."
            })
        }

        const novoFilme = {
            titulo: titulo.trim(),
            genero: genero.trim(),
            duracao,
            classificacao: classificacao || null,
            data_lancamento: data_lancamento || null
        }

        const resultado = await queryAsync(
            'INSERT INTO filme SET ?',
            [novoFilme]
        )

        res.status(201).json({
            sucesso: true,
            mensagem: "Filme cadastrado com sucesso.",
            id: resultado.insertId
        })

    } catch (erro) {
        console.error('Erro ao salvar filme:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao salvar filme.',
            erro: erro.message
        })
    }
})

// ATUALIZAR FILME
app.put('/filmes/:id', async (req, res) => {
    try {
        const { id } = req.params
        const { titulo, genero, duracao, classificacao, data_lancamento } = req.body

        if (!id || isNaN(id)) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'ID do filme inválido.'
            })
        }

        const filmeExiste = await queryAsync(
            'SELECT * FROM filme WHERE id = ?',
            [id]
        )

        if (filmeExiste.length === 0) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Filme não encontrado.'
            })
        }

        const filmeAtualizado = {}

        if (titulo !== undefined) filmeAtualizado.titulo = titulo.trim()
        if (genero !== undefined) filmeAtualizado.genero = genero.trim()

        if (duracao !== undefined) {
            const duracaoNum = Number(duracao)

            if (isNaN(duracaoNum) || duracaoNum <= 0) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: 'Duração deve ser um número positivo.'
                })
            }

            filmeAtualizado.duracao = duracaoNum
        }

        if (classificacao !== undefined) filmeAtualizado.classificacao = classificacao
        if (data_lancamento !== undefined) filmeAtualizado.data_lancamento = data_lancamento

        if (Object.keys(filmeAtualizado).length === 0) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Nenhum campo para atualizar.'
            })
        }

        await queryAsync(
            'UPDATE filme SET ? WHERE id = ?',
            [filmeAtualizado, id]
        )

        res.json({
            sucesso: true,
            mensagem: 'Filme atualizado com sucesso.'
        })

    } catch (erro) {
        console.error('Erro ao atualizar filme:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao atualizar filme.',
            erro: erro.message
        })
    }
})

// DELETAR FILME
app.delete('/filmes/:id', async (req, res) => {
    try {
        const { id } = req.params

        if (!id || isNaN(id)) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'ID do filme inválido.'
            })
        }

        const filmeExiste = await queryAsync(
            'SELECT * FROM filme WHERE id = ?',
            [id]
        )

        if (filmeExiste.length === 0) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Filme não encontrado.'
            })
        }

        await queryAsync(
            'DELETE FROM filme WHERE id = ?',
            [id]
        )

        res.json({
            sucesso: true,
            mensagem: 'Filme excluído com sucesso.'
        })

    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao excluir filme.',
            erro: erro.message
        })
    }
})

/* ================= SALAS ================= */

// LISTAR SALAS
app.get('/salas', async (req, res) => {
    try {
        const salas = await queryAsync('SELECT * FROM sala')

        res.json({
            sucesso: true,
            dados: salas,
            total: salas.length
        })
    } catch (erro) {
        console.error('Erro ao listar salas:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao listar salas',
            erro: erro.message
        })
    }
})

// BUSCAR SALA POR ID
app.get('/salas/:id', async (req, res) => {
    try {
        const { id } = req.params

        if (!id || isNaN(id)) {
            return res.status(400).json({
                sucesso: false,
                mensagem: "ID de sala inválido"
            })
        }

        const sala = await queryAsync(
            "SELECT * FROM sala WHERE id = ?",
            [id]
        )

        res.json({
            sucesso: true,
            dados: sala[0] || null
        })

    } catch (erro) {
        console.error("Erro ao buscar sala:", erro)
        res.status(500).json({
            sucesso: false,
            mensagem: "Erro ao buscar sala",
            erro: erro.message
        })
    }
})

// CRIAR SALA
app.post('/salas', async (req, res) => {
    try {
        let { nome, capacidade } = req.body

        if (!nome || capacidade === undefined) {
            return res.status(400).json({
                sucesso: false,
                mensagem: "Nome e capacidade são obrigatórios"
            })
        }

        capacidade = Number(capacidade)

        if (isNaN(capacidade) || capacidade <= 0) {
            return res.status(400).json({
                sucesso: false,
                mensagem: "A capacidade deve ser um número positivo."
            })
        }

        const novaSala = {
            nome: nome.trim(),
            capacidade
        }

        const resultado = await queryAsync(
            'INSERT INTO sala SET ?',
            [novaSala]
        )

        res.status(201).json({
            sucesso: true,
            mensagem: "Sala cadastrada com sucesso.",
            id: resultado.insertId
        })

    } catch (erro) {
        console.error('Erro ao salvar sala:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao salvar sala.',
            erro: erro.message
        })
    }
})

// ATUALIZAR SALA
app.put('/salas/:id', async (req, res) => {
    try {
        const { id } = req.params
        const { nome, capacidade } = req.body

        if (!id || isNaN(id)) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'ID da sala inválido.'
            })
        }

        const salaExiste = await queryAsync(
            'SELECT * FROM sala WHERE id = ?',
            [id]
        )

        if (salaExiste.length === 0) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Sala não encontrada.'
            })
        }

        const salaAtualizada = {}

        if (nome !== undefined) salaAtualizada.nome = nome.trim()

        if (capacidade !== undefined) {
            const capNum = Number(capacidade)

            if (isNaN(capNum) || capNum <= 0) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: 'A capacidade deve ser um número positivo.'
                })
            }

            salaAtualizada.capacidade = capNum
        }

        if (Object.keys(salaAtualizada).length === 0) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Nenhum campo para atualizar.'
            })
        }

        await queryAsync(
            'UPDATE sala SET ? WHERE id = ?',
            [salaAtualizada, id]
        )

        res.json({
            sucesso: true,
            mensagem: 'Sala atualizada com sucesso.'
        })

    } catch (erro) {
        console.error('Erro ao atualizar sala:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao atualizar sala.',
            erro: erro.message
        })
    }
})

// DELETAR SALA
app.delete('/salas/:id', async (req, res) => {
    try {
        const { id } = req.params

        if (!id || isNaN(id)) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'ID da sala inválido.'
            })
        }

        const salaExiste = await queryAsync(
            'SELECT * FROM sala WHERE id = ?',
            [id]
        )

        if (salaExiste.length === 0) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Sala não encontrada.'
            })
        }

        await queryAsync(
            'DELETE FROM sala WHERE id = ?',
            [id]
        )

        res.json({
            sucesso: true,
            mensagem: 'Sala excluída com sucesso.'
        })

    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao excluir sala.',
            erro: erro.message
        })
    }
})

module.exports = app

