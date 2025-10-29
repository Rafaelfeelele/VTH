# Bot de Gerenciamento de Inscrições para Sorteios

## Visão Geral
Bot do Discord desenvolvido para gerenciar inscrições em sorteios. O bot valida nomes reais, controla hashtags, distribui fichas extras baseadas em cargos e tags do servidor, e fornece ferramentas completas de administração.

## Estado Atual do Projeto
- ✅ Estrutura base do bot configurada
- ✅ 16 comandos slash implementados
- ✅ Sistema de banco de dados JSON
- ✅ Validação de nomes e hashtags
- ✅ Sistema de fichas por cargos e tags
- ✅ Sistema de blacklist
- ✅ Comandos de moderação e administração

## Estrutura do Projeto

```
/
├── index.js              # Bot principal
├── database.js           # Sistema de persistência de dados
├── utils.js              # Funções auxiliares
├── deploy-commands.js    # Script de registro de comandos
├── commands/             # Comandos slash (16 arquivos)
│   ├── inscrever.js     # Inscrição pública
│   ├── verificar.js     # Verificar status
│   ├── ajuda.js         # Lista de comandos
│   ├── hashtag.js       # Configurar hashtag
│   ├── tag.js           # Configurar tag do servidor
│   ├── fichas.js        # Adicionar fichas por cargo
│   ├── tirar.js         # Remover fichas por cargo
│   ├── atualizar.js     # Atualizar fichas
│   ├── lista.js         # Listar participantes
│   ├── exportar.js      # Exportar em arquivo
│   ├── estatisticas.js  # Estatísticas do sorteio
│   ├── limpar.js        # Limpar inscrições
│   ├── remover.js       # Remover participante
│   ├── bloquear.js      # Bloquear usuário
│   ├── blacklist.js     # Gerenciar blacklist
│   └── anunciar.js      # Enviar anúncios
└── data/                # Dados persistentes (auto-gerado)
    ├── participants.json
    ├── config.json
    └── blacklist.json
```

## Comandos Implementados

### Públicos (3)
- `/inscrever` - Inscrição com validação de nome e hashtag
- `/verificar` - Verificar status e fichas
- `/ajuda` - Ajuda contextual por permissão

### Administrativos (13)
- Configuração: `/hashtag`, `/tag`, `/fichas`, `/tirar`
- Gerenciamento: `/lista`, `/exportar`, `/atualizar`, `/estatisticas`
- Moderação: `/limpar`, `/remover`, `/bloquear`, `/blacklist`, `/anunciar`

## Funcionalidades Principais

### Sistema de Fichas
- **Ficha Base:** 1 para todos
- **Fichas por Cargo:** +1 por cargo configurado
- **Ficha de TAG:** +1 se tiver tag do servidor no nome

### Validações
- ✅ Nomes reais (sem números)
- ✅ Hashtag obrigatória (case-insensitive)
- ✅ Uma inscrição por conta
- ✅ Bloqueio de nomes duplicados
- ✅ Sistema de blacklist

### Recursos de Moderação
- Limpeza seletiva (manter ou apagar configurações)
- Remoção de participantes específicos
- Blacklist com banir/desbanir
- Atualização automática de fichas

## Configuração Necessária

### Variáveis de Ambiente (Secrets)
O bot requer 3 variáveis de ambiente:

1. **BOT_TOKEN** - Token do bot do Discord
2. **CLIENT_ID** - Application ID do bot
3. **GUILD_ID** - ID do servidor Discord (opcional, para comandos locais)

### Passos de Configuração

1. **Criar Bot no Discord Developer Portal:**
   - https://discord.com/developers/applications
   - Criar nova aplicação
   - Ativar intents: Server Members e Message Content
   - Copiar token e application ID

2. **Adicionar Secrets no Replit:**
   - Clicar no ícone de cadeado (🔒)
   - Adicionar BOT_TOKEN, CLIENT_ID e GUILD_ID

3. **Registrar Comandos:**
   ```bash
   npm run deploy
   ```

4. **Iniciar Bot:**
   ```bash
   npm start
   ```

## Permissões Necessárias do Bot

- Send Messages
- Manage Messages  
- Add Reactions
- Embed Links
- Attach Files
- Read Message History
- Use Slash Commands

## Fluxo de Uso Típico

1. Admin configura hashtag: `/hashtag hashtag:#Sorteio2025`
2. Admin configura cargos bonus: `/fichas cargo:@Membro`
3. Admin ativa tag (opcional): `/tag ativar:True texto:VTH`
4. Participantes se inscrevem: `/inscrever nome:João sobrenome:Silva hashtag:#Sorteio2025`
5. Bot reage com ✅ ou ❌
6. Participantes verificam: `/verificar`
7. Admin exporta lista: `/exportar tipo:detalhada`

## Arquitetura Técnica

- **Framework:** Discord.js v14
- **Banco de Dados:** JSON files (participants, config, blacklist)
- **Comandos:** Slash Commands (registrados via REST API)
- **Mensagens:** Ephemeral para admin/erros, públicas para inscrições
- **Reações:** Automáticas (✅/❌)

## Mudanças Recentes
- 2025-10-29: Projeto criado com todos os 16 comandos
- Implementado sistema completo de validação
- Sistema de fichas por cargos e tags
- Comandos de moderação e exportação

## Preferências do Usuário
- Idioma: Português (Brasil)
- Todas as mensagens e respostas em português
