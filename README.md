# Bot de Gerenciamento de Inscrições para Sorteios

Bot do Discord desenvolvido para gerenciar inscrições em sorteios, com sistema de validação de nomes, distribuição automática de fichas extras baseada em cargos e tags do servidor.

## 🎯 Funcionalidades

### Comandos Públicos
- `/inscrever` - Inscrever-se no sorteio (valida nome, sobrenome e hashtag)
- `/verificar` - Verificar status da inscrição e fichas obtidas
- `/ajuda` - Lista de comandos disponíveis

### Comandos Administrativos

#### Configuração
- `/hashtag` - Definir hashtag oficial do sorteio
- `/tag` - Ativar/desativar verificação de tag do servidor
- `/fichas` - Adicionar fichas extras para cargos específicos
- `/tirar` - Remover fichas extras de cargos

#### Gerenciamento
- `/lista` - Listar participantes (simples ou detalhada)
- `/exportar` - Exportar lista em arquivo TXT
- `/atualizar` - Atualizar fichas de todos os participantes
- `/estatisticas` - Ver estatísticas do sorteio

#### Moderação
- `/limpar` - Limpar inscrições (com confirmação)
- `/remover` - Remover participante específico
- `/bloquear` - Bloquear usuário
- `/blacklist` - Gerenciar lista de bloqueios
- `/anunciar` - Enviar anúncios (com suporte a embeds e imagens)

## 🚀 Como Configurar

### 1. Criar o Bot no Discord

1. Acesse o [Discord Developer Portal](https://discord.com/developers/applications)
2. Clique em "New Application" e dê um nome ao bot
3. Vá em "Bot" no menu lateral e clique em "Add Bot"
4. Em "Privileged Gateway Intents", ative:
   - Server Members Intent
   - Message Content Intent
5. Copie o Token do bot (você precisará dele)

### 2. Obter IDs Necessários

**Client ID:**
- Vá em "General Information" no Developer Portal
- Copie o "Application ID"

**Guild ID (ID do Servidor):**
- No Discord, ative o Modo Desenvolvedor: Configurações > Avançado > Modo Desenvolvedor
- Clique com botão direito no seu servidor e selecione "Copiar ID"

### 3. Convidar o Bot para o Servidor

1. No Developer Portal, vá em "OAuth2" > "URL Generator"
2. Selecione os escopos:
   - `bot`
   - `applications.commands`
3. Selecione as permissões:
   - Send Messages
   - Manage Messages
   - Add Reactions
   - Embed Links
   - Attach Files
   - Read Message History
   - Use Slash Commands
4. Copie a URL gerada e abra no navegador para adicionar o bot

### 4. Configurar Variáveis de Ambiente no Replit

Clique no ícone de cadeado (🔒) no painel esquerdo e adicione:

```
BOT_TOKEN=seu_token_aqui
CLIENT_ID=seu_client_id_aqui
GUILD_ID=seu_guild_id_aqui
```

### 5. Registrar Comandos Slash

Execute o comando de registro:
```bash
node deploy-commands.js
```

### 6. Iniciar o Bot

Clique no botão "Run" ou execute:
```bash
node index.js
```

## 📋 Como Usar

### Configuração Inicial (Administradores)

1. **Definir a hashtag do sorteio:**
   ```
   /hashtag hashtag:#Sorteio2025
   ```

2. **Configurar cargos com fichas extras (opcional):**
   ```
   /fichas cargo:@Membro
   /fichas cargo:@Apoiador
   ```

3. **Ativar verificação de tag (opcional):**
   ```
   /tag ativar:True texto:VTH
   ```

### Para Participantes

1. **Inscrever-se:**
   ```
   /inscrever nome:Rafael sobrenome:Felipe hashtag:#Sorteio2025
   ```

2. **Verificar inscrição:**
   ```
   /verificar
   ```

## 🎫 Sistema de Fichas

- **Ficha Base:** 1 ficha (todos os participantes)
- **Fichas por Cargo:** +1 ficha por cargo configurado
- **Ficha de TAG:** +1 ficha se tiver a tag do servidor no nome

**Exemplo:**
- Um participante com cargo "Membro" e tag "VTH" terá: 3 fichas (1 base + 1 cargo + 1 tag)

## 🔒 Validações

- ✅ Nomes devem ser reais (sem números)
- ✅ Hashtag deve corresponder à oficial (case-insensitive)
- ✅ Uma inscrição por conta
- ✅ Nomes duplicados são bloqueados
- ✅ Usuários na blacklist não podem se inscrever

## 📊 Gerenciamento

### Atualizar Fichas
Use `/atualizar` para recalcular as fichas de todos os participantes. Útil quando:
- Alguém perde um cargo
- Alguém remove a tag do servidor
- Novos cargos são adicionados

### Limpar Inscrições
O comando `/limpar` oferece duas opções:
- **Confirmar limpeza:** Remove inscrições, mantém configurações
- **Apagar tudo:** Remove tudo, incluindo hashtag e cargos configurados

### Exportar Lista
```
/exportar tipo:detalhada
```
Gera arquivo TXT com:
```
Rafael Felipe
Rafael Felipe - Membro
Rafael Felipe - TAG
```

## 🛠️ Estrutura do Projeto

```
.
├── index.js              # Arquivo principal do bot
├── database.js           # Sistema de banco de dados
├── utils.js              # Funções auxiliares
├── deploy-commands.js    # Script de registro de comandos
├── commands/             # Todos os comandos slash
│   ├── inscrever.js
│   ├── verificar.js
│   ├── hashtag.js
│   └── ...
└── data/                 # Arquivos de dados (gerados automaticamente)
    ├── participants.json
    ├── config.json
    └── blacklist.json
```

## 📝 Notas Importantes

- Todas as mensagens de erro são efêmeras (visíveis apenas para quem executou)
- Inscrições válidas recebem reação ✅
- Inscrições inválidas recebem reação ❌
- A hashtag não pode ser alterada após a primeira inscrição
- Dados são salvos em arquivos JSON localmente

## 🆘 Solução de Problemas

**Bot não responde aos comandos:**
- Verifique se os comandos foram registrados (`node deploy-commands.js`)
- Confirme que o bot tem permissões adequadas no servidor
- Verifique se os Intents estão ativados no Developer Portal

**Erro ao deletar mensagens:**
- Certifique-se que o bot tem permissão "Gerenciar Mensagens"

**Comandos não aparecem:**
- Comandos de servidor aparecem instantaneamente
- Comandos globais podem levar até 1 hora

## 📄 Licença

Este bot foi desenvolvido para uso em servidores Discord.
