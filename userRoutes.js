import prisma from "./prismaClient.js";
import express from "express";

const router = express.Router();

// Rota para criar o usuário
router.post('/user', async (req, res) => {
    const { name, email, phone } = req.body;

    if(!name || !email || !phone){
        return res.status(400).json({error : 'Dados obrigatórios ausentes.'});
    }

    try {
        const user = await prisma.user.create({
            data: {
                name,
                email,
                phone
            }
        });

        return res.status(201).json({user});
    } catch (error) {
        console.error('Erro ao criar o usuário: ', error);

        return res.status(500).json({error: 'Erro ao criar o usuário'});
    };
});

// Rota para buscar todos os usuários
router.get("/users", async (req, res) => {
    try {
        const users = await prisma.user.findMany();

        return res.status(200).json({users});
    } catch (error) {
        console.error("Algo deu errado. ", error);

        return res.status(500).json({error: 'Erro ao buscar os usuários'});
    };
});

// Rota para buscar um usuário em específico
router.get("/user/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const user = await prisma.user.findUnique({where: {id}});

        if(user == null){
            return res.status(404).json({error: "Usuário não encontrado"});
        }

        return res.status(200).json({user});
    } catch (error) {
        console.error("Algo deu errado", error);

        return res.status(500).json({error: "Erro interno."});
    }
})

// Deletar um usuário
router.delete("/user/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const user = await prisma.user.delete({where : {id}})

        return res.status(200).json({status: "Usuário deletado com sucesso"})
    } catch (error) { 
        if (
            error instanceof prisma.PrismaClientKnownRequestError &&
            error.code === 'P2025'
        ) {
            return res.status(404).json({ error: "Usuário não encontrado." });
        }

        console.error("Erro inesperado:", error);
        return res.status(500).json({ error: "Erro interno." });
        }
})

// Rota para atualizar todos os dados de um usuário
router.put("/users/:id", async (req, res) => {
    const id = req.params.id;
    const { name, email, phone } = req.body;
    
    if (!name || !email || !phone) {
        return res.status(400).json({ error: "Dados obrigatórios ausentes." });
    }
    
    try {
        const userUpdate = await prisma.user.update({
            where: {id},
            data: {
                name,
                email,
                phone
            }
        });

        return res.status(200).json({user: userUpdate});
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Usuário não encontrado' });
    }
        res.status(500).json({ error: 'Erro ao atualizar usuário' });
    }
})

export default router;