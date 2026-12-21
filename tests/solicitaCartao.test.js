// ==========================================
// IDENTIFICAÇÃO DO GRUPO
// ==========================================

// Informe o número do grupo:
const grupo = 'GRUPO G9';

// Informe os nomes completos dos integrantes:
const integrantes = [
  'Cicero Ivanildo Borges Alves',
  'Maria Fernanda Sousa Silva',
  'Yan Brasil Angelim de Brito'
];

console.log(`Executando testes do ${grupo}`);
console.log(`Integrantes: ${integrantes.join(', ')}`);

// ==========================================
// TESTES AUTOMATIZADOS
// ==========================================

// Substitui a consulta externa para controlar a inadimplência nos testes.
jest.mock('../src/consultaCliente', () => ({
  consultarInadimplencia: jest.fn()
}));

const { consultarInadimplencia } = require('../src/consultaCliente');
const { solicitarCartao } = require('../src/solicitaCartao');

describe('solicitarCartao', () => {
  // Limpa chamadas e respostas anteriores para isolar cada cenário.
  beforeEach(() => {
    consultarInadimplencia.mockReset();
  });

  // Verifica idades inválidas e a continuidade da análise aos 18 anos.
  describe('validação da idade', () => {
    test.each([17, 18.5])('rejeita idade inválida: %s', (idade) => {
      expect(() => solicitarCartao('Ana Silva', idade, '123', 5000)).toThrow(
        'Idade inválida'
      );
      expect(consultarInadimplencia).not.toHaveBeenCalled();
    });

    test('permite seguir com idade igual a 18 anos', () => {
      consultarInadimplencia.mockReturnValue(false);

      expect(solicitarCartao('Ana Silva', 18, '123', 1500)).toEqual({
        nome: 'Ana Silva',
        modalidade: 'Padrão',
        limite: 1500,
        motivo: 'Solicitação aprovada'
      });
      expect(consultarInadimplencia).toHaveBeenCalledTimes(1);
    });
  });

  // Confere a reprovação por inadimplência e o envio correto do CPF.
  describe('consulta de inadimplência', () => {
    test('nega a solicitação de cliente inadimplente', () => {
      consultarInadimplencia.mockReturnValue(true);

      expect(solicitarCartao('Ana Silva', 30, '123', 2000)).toEqual({
        nome: 'Ana Silva',
        modalidade: 'Não aprovado',
        limite: 0,
        motivo: 'Cliente possui inadimplência'
      });
    });

    test('encaminha o CPF informado para a consulta', () => {
      consultarInadimplencia.mockReturnValue(false);

      solicitarCartao('Ana Silva', 30, '123.456.789-00', 2000);

      expect(consultarInadimplencia).toHaveBeenCalledWith('123.456.789-00');
    });

    test('inadimplência impede aprovação mesmo com renda Premium', () => {
      consultarInadimplencia.mockReturnValue(true);

      expect(solicitarCartao('Ana Silva', 30, '123', 6000)).toMatchObject({
        modalidade: 'Não aprovado',
        limite: 0
      });
    });
  });

  // Cobre os limites de renda para reprovação e aprovação das modalidades.
  describe('análise da renda', () => {
    test('reprova cliente adimplente com renda inferior a R$ 1.500', () => {
      consultarInadimplencia.mockReturnValue(false);

      expect(solicitarCartao('Ana Silva', 30, '123', 1499.99)).toMatchObject({
        modalidade: 'Não aprovado',
        limite: 0,
        motivo: 'Renda insuficiente'
      });
    });

    test.each([1500, 4999.99])(
      'aprova modalidade Padrão para renda de R$ %s',
      (renda) => {
        consultarInadimplencia.mockReturnValue(false);

        expect(solicitarCartao('Ana Silva', 30, '123', renda)).toMatchObject({
          modalidade: 'Padrão',
          limite: 1500,
          motivo: 'Solicitação aprovada'
        });
      }
    );

    test.each([5000, 7500])(
      'aprova modalidade Premium para renda de R$ %s',
      (renda) => {
        consultarInadimplencia.mockReturnValue(false);

        expect(solicitarCartao('Ana Silva', 30, '123', renda)).toMatchObject({
          modalidade: 'Premium',
          limite: 10000,
          motivo: 'Solicitação aprovada'
        });
      }
    );
  });

  // Confirma os campos retornados e a remoção de espaços no nome.
  test('retorna os campos esperados e remove espaços do nome', () => {
    consultarInadimplencia.mockReturnValue(false);

    const resultado = solicitarCartao('  Ana Silva  ', 30, '123', 1500);

    expect(resultado).toEqual({
      nome: 'Ana Silva',
      modalidade: 'Padrão',
      limite: 1500,
      motivo: 'Solicitação aprovada'
    });
    expect(Object.keys(resultado)).toEqual([
      'nome',
      'modalidade',
      'limite',
      'motivo'
    ]);
  });
});
