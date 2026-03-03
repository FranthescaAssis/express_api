
require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();

app.use(express.json());

// Criar usuário com perfil
app.post('/usuarios', async (req, res) => {
  try {
    const { nome, email, senha, perfil_nome } = req.body;

    const emailExistente = await prisma.usuario.findUnique({
      where: { email }
    });

    if (emailExistente) {
      return res.status(400).json({ mensagem: "Email já cadastrado" });
    }

    const usuario = await prisma.usuario.create({
      data: {
        nome,
        email,
        senha,
        perfil: {
          create: {
            perfil_nome
          }
        }
      },
      include: {
        perfil: true
      }
    });

    res.status(201).json(usuario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Listar usuários com perfil
app.get('/usuarios', async (req, res) => {
  const usuarios = await prisma.usuario.findMany({
    include: { perfil: true }
  });
  res.json(usuarios);
});

// Buscar usuário por ID
app.get('/usuarios/:id', async (req, res) => {
  const { id } = req.params;

  const usuario = await prisma.usuario.findUnique({
    where: { id: Number(id) },
    include: { perfil: true }
  });

  if (!usuario) {
    return res.status(404).json({ mensagem: "Usuário não encontrado" });
  }

  res.json(usuario);
});

// Atualizar usuário
app.put('/usuarios/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, email, senha, perfil_nome } = req.body;

  try {
    const usuario = await prisma.usuario.update({
      where: { id: Number(id) },
      data: {
        nome,
        email,
        senha,
        perfil: {
          update: {
            perfil_nome
          }
        }
      },
      include: { perfil: true }
    });

    res.json(usuario);
  } catch (error) {
    res.status(400).json({ error: "Erro ao atualizar usuário" });
  }
});

// Deletar usuário
app.delete('/usuarios/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.usuario.delete({
      where: { id: Number(id) }
    });

    res.json({ mensagem: "Usuário deletado com sucesso" });
  } catch (error) {
    res.status(400).json({ error: "Erro ao deletar usuário" });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
