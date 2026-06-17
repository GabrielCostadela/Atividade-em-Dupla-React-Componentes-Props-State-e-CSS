# Painel do Aluno

Aplicação web desenvolvida com React + Vite que simula um painel de acompanhamento de atividades acadêmicas. O aluno visualiza seu perfil e pode marcar a atividade como concluída com um clique.

## Autores

- **Gabriel Costadela**
- **Gilvan Guimarães**

Projeto desenvolvido para a disciplina de Sistemas de Informação.

## Funcionalidades

- Exibe o perfil do aluno com nome, curso e status atual
- Status inicial: **Estudando React**
- Ao clicar em **Concluir atividade**, o status é atualizado para **Atividade concluída** e uma mensagem de parabéns é exibida

## Tecnologias

- [React](https://react.dev/) 19
- [Vite](https://vitejs.dev/) 8
- JavaScript (JSX)
- CSS puro

## Estrutura do Projeto

```
src/
├── App.jsx              # Componente raiz — gerencia estado e layout
├── components/
│   ├── Perfil.jsx       # Card com informações do aluno
│   └── Acao.jsx         # Botão de conclusão da atividade
└── assets/              # Imagens e ícones
```

## Como Rodar

**Pré-requisitos:** Node.js instalado.

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:5173` no navegador.

### Outros Comandos

```bash
npm run build    # Gerar build de produção
npm run preview  # Visualizar build de produção localmente
npm run lint     # Verificar qualidade do código com ESLint
```
