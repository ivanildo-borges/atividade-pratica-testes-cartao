# Atividade Prática – Testes Automatizados de Solicitação de Cartão de Crédito

## 1. Cenário

Uma instituição financeira disponibiliza uma aplicação responsável por analisar solicitações de cartão de crédito. A função `solicitarCartao()`, implementada no arquivo `src/solicitaCartao.js`, recebe quatro parâmetros:

- `nome`: nome completo do solicitante;
- `idade`: idade do solicitante;
- `cpf`: CPF do solicitante;
- `renda`: renda mensal do solicitante.

A aplicação realiza inicialmente uma validação da idade. Em seguida, consulta um sistema externo para verificar se o cliente possui registros de inadimplência. Essa consulta é realizada pela função `consultarInadimplencia()`, definida em `src/consultaCliente.js`.

A aprovação e a modalidade do cartão são determinadas pelas seguintes regras:

| Condição | Resultado | Limite |
|---|---|---:|
| Idade inferior a 18 anos | Exceção: idade inválida | — |
| Idade não inteira | Exceção: idade inválida | — |
| Cliente inadimplente | Não aprovado | R$ 0 |
| Cliente adimplente, renda inferior a R$ 1.500 | Não aprovado | R$ 0 |
| Cliente adimplente, renda de R$ 1.500 até R$ 4.999,99 | Padrão | R$ 1.500 |
| Cliente adimplente, renda igual ou superior a R$ 5.000 | Premium | R$ 10.000 |

O objetivo da atividade é desenvolver testes automatizados que verifiquem o comportamento da aplicação, utilizando Jest e recursos de Mock para isolar a consulta ao sistema externo.

## 2. Testes que deverão ser implementados

Os testes deverão contemplar, obrigatoriamente, os seguintes cenários:

### A. Validação da idade

1. Verificar se uma solicitação com idade inferior a 18 anos provoca a exceção esperada.
2. Verificar se uma solicitação com idade não inteira provoca a exceção esperada.
3. Verificar se a consulta de inadimplência não é executada quando a idade é inválida.
4. Verificar se uma solicitação com idade igual a 18 anos pode prosseguir para a análise.

### B. Consulta de inadimplência

5. Simular um cliente inadimplente e verificar se a solicitação é negada.
6. Verificar se o CPF informado é encaminhado corretamente para a função de consulta.
7. Verificar se a inadimplência impede a aprovação mesmo quando a renda permite obter um cartão Premium.

### C. Análise da renda

8. Verificar a reprovação de um cliente adimplente com renda inferior a R$ 1.500.
9. Verificar a aprovação da modalidade Padrão com renda exatamente igual a R$ 1.500.
10. Verificar a aprovação da modalidade Padrão com renda de R$ 4.999,99.
11. Verificar a aprovação da modalidade Premium com renda exatamente igual a R$ 5.000.
12. Verificar a aprovação da modalidade Premium com renda superior a R$ 5.000.

### D. Retorno da função

13. Verificar se o objeto retornado contém os campos `nome`, `modalidade`, `limite` e `motivo`.
14. Verificar se os espaços em branco no início e no final do nome são removidos.

## 3. Requisitos técnicos

A implementação dos testes deverá atender aos seguintes requisitos:

- Utilizar **Jest** para criação e execução dos testes automatizados.
- Utilizar **Mock** para substituir a função `consultarInadimplencia()`.
- Configurar diferentes respostas para o Mock, contemplando clientes inadimplentes e adimplentes (dica: `consultarInadimplencia.mockReturnValue(valor_logico)`).
- Verificar os resultados por meio de asserções do Jest (`expect`).
- Organizar os testes utilizando `describe` e `test` ou `it`.
- Utilizar **Prettier** para verificar a formatação do código JavaScript.

### Padrão de escrita do código JavaScript

Todos os arquivos JavaScript deverão seguir obrigatoriamente as seguintes convenções:

1. **Ponto e vírgula:** utilizar ponto e vírgula (`;`) ao final de cada instrução.
2. **Aspas simples:** utilizar aspas simples (`' '`) para delimitar strings.
3. **Vírgula final:** não utilizar vírgula após o último elemento de objetos, arrays ou listas de parâmetros.
4. **Indentação:** utilizar dois espaços para cada nível de indentação.

O Prettier será utilizado para verificar automaticamente o cumprimento dessas convenções.

## 4. Cobertura mínima exigida

A execução dos testes deverá alcançar, no mínimo, os seguintes índices de cobertura sobre o arquivo `src/solicitaCartao.js`:

| Indicador | Cobertura mínima |
|---|---:|
| Statements (instruções) | 90% |
| Branches (ramificações) | 90% |
| Functions (funções) | 90% |
| Lines (linhas) | 90% |

**Atenção:** os quatro indicadores devem atingir individualmente o percentual mínimo exigido.

A cobertura será calculada exclusivamente sobre `src/solicitaCartao.js`. O arquivo `src/consultaCliente.js` não deverá ser incluído no cálculo, pois sua função será substituída por um Mock durante os testes.

Comando para executar os testes e gerar o relatório:

```bash
npm run coverage
```

## 5. Identificação do grupo

Cada equipe deverá preencher obrigatoriamente o bloco de identificação no início do arquivo `tests/solicitaCartao.test.js`.

- Substitua `GRUPO XX` pelo número de identificação do grupo.
- Informe os nomes completos de todos os integrantes da equipe.
- Não remova o bloco de identificação nem altere os nomes das variáveis.

Exemplo de preenchimento:

```javascript
// ==========================================
// IDENTIFICAÇÃO DO GRUPO
// ==========================================

// Informe o número do grupo:
const grupo = 'GRUPO 03'

// Informe os nomes completos dos integrantes:
const integrantes = [
  'João da Silva',
  'Maria Oliveira',
  'Pedro Santos'
]

console.log(`Executando testes do ${grupo}`)
console.log(`Integrantes: ${integrantes.join(', ')}`)
```

**Atenção:** os dados de identificação devem corresponder aos integrantes que efetivamente participaram da atividade. Todos os membros da equipe devem ser identificados.

## 6. Entrega e avaliação

A entrega será realizada por meio do repositório GitHub disponibilizado para a atividade.

| Critério | Requisito |
|---|---|
| Identificação | Grupo e integrantes informados |
| Testes funcionais | Todos os cenários obrigatórios contemplados |
| Jest e Mock | Utilização correta dos recursos |
| Cobertura | Mínimo de 90% em cada indicador |
| Prettier | Código formatado corretamente |

**Data limite:** 20/12/2026, às 23h59.

A entrega deverá ser realizada pelo envio do link do repositório GitHub no Moodle.

**Observação:** a avaliação não considerará apenas a quantidade de testes ou o percentual de cobertura, mas também a qualidade das verificações e a correta utilização dos recursos de teste automatizado.
