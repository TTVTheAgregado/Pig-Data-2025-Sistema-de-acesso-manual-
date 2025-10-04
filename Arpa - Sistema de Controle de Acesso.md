# Arpa - Sistema de Controle de Acesso

Sistema de liberação manual para transporte público desenvolvido para a startup **Arpa**, que elimina o mercado paralelo de cartões de transporte público irregulares.

## 📋 Sobre o Projeto

Este sistema foi desenvolvido para ser utilizado em tablets ou centrais de controle instaladas em ônibus, ao lado do volante do motorista. Permite que motoristas liberem manualmente o acesso de passageiros na catraca quando há problemas com o sistema de pagamento regular.

## ✨ Funcionalidades

- **Pesquisa por Nome**: Busca passageiros pelo nome completo ou parcial
- **Pesquisa por CPF**: Busca passageiros pelo número do CPF (com ou sem formatação)
- **Pesquisa por ID**: Busca passageiros pelo ID de usuário gratuito do transporte
- **Liberação Manual**: Permite liberar o acesso na catraca com um clique
- **Registro Automático**: Todas as liberações são registradas com timestamp no console (pronto para integração com banco de dados)
- **Interface Responsiva**: Design otimizado para tablets e telas touch
- **Notificações**: Feedback visual de sucesso ou erro nas operações

## 🎨 Design

- Interface limpa e intuitiva
- Logo da Arpa integrada
- Cores da marca (verde e preto)
- Design responsivo para tablets
- Animações suaves e transições
- Botões grandes para facilitar o uso em movimento

## 🔧 Tecnologias Utilizadas

- **React** - Framework JavaScript
- **Vite** - Build tool
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes de UI
- **Lucide Icons** - Ícones

## 📱 Instruções de Uso no Ônibus

1. **Selecione o tipo de pesquisa** (Nome, CPF ou ID de Usuário Gratuito)
2. **Digite a informação** do passageiro no campo de busca
3. **Clique em "Buscar"** ou pressione Enter
4. **Confirme os dados** do passageiro encontrado
5. **Clique em "Liberar Acesso na Catraca"** para autorizar a entrada

## 🗄️ Banco de Dados (Simulado)

Atualmente, o sistema utiliza um banco de dados simulado com 5 passageiros de exemplo:

| ID  | Nome            | CPF               | ID Gratuito   |
|-----|-----------------|-------------------|---------------|
| 001 | João Silva      | 123.456.789-00    | GT-2024-001   |
| 002 | Maria Santos    | 987.654.321-00    | GT-2024-002   |
| 003 | Pedro Oliveira  | 456.789.123-00    | GT-2024-003   |
| 004 | Ana Costa       | 321.654.987-00    | GT-2024-004   |
| 005 | Carlos Souza    | 789.123.456-00    | GT-2024-005   |

### Integração com Banco de Dados Real

Para integrar com um banco de dados real, edite o arquivo `src/App.jsx` e substitua a função `handleLiberate()` para fazer uma requisição HTTP para sua API backend.

## 📝 Logs

Todas as liberações são registradas no console do navegador com as seguintes informações:

- ID do passageiro
- Nome completo
- CPF
- Timestamp (data e hora)
- Tipo de operação (liberacao_manual)

---

**Desenvolvido para a startup Arpa**
