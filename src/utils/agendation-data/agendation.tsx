// Define a interface para o tipo de objeto que será gerado
interface Usuario {
  id: number;
  nome: string;
  sobrenome: string;
  data_aniversario: string;
  servico: string;
  horario: string;
  data_agendamento: string;
}

// Lista de nomes, sobrenomes e serviços para usar na geração
const nomes = ["Ana", "João", "Maria", "Lucas", "Juliana", "Pedro", "Fernanda", "Carlos", "Beatriz", "Rafael", "Isabela", "Gustavo", "Camila", "Thiago", "Laura", "Felipe", "Amanda", "Victor", "Daniela", "Bruno", "Patrícia", "Marcelo", "Carla", "Renato", "Luiza"];
const sobrenomes = ["Santos", "Oliveira", "Gomes", "Ferreira", "Almeida", "Rodrigues", "Lima", "Costa", "Pereira", "Silva", "Melo", "Souza", "Martins", "Lopes", "Ribeiro", "Santos"];
const servicos = ["Dreads", "Penteado Trançado", "Hidratação", "Penteado com Twist", "Dreads de Lã", "Penteado Nagô", "Hidratação Profunda", "Tratamento de Cachos", "Trança Box Braids", "Penteado para Festa", "Reconstrução Capilar", "Manutenção de Dreads", "Penteado Afro", "Penteado Infantil", "Penteado Solto", "Corte"];
const horarios = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00"];

// Função auxiliar para gerar um número inteiro aleatório
const getRandomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Função para gerar uma data aleatória em um intervalo de dias
const getRandomDate = (start: Date, end: Date): string => {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

// Função principal para gerar a lista de usuários
export const gerarUsuarios = (quantidade: number): Usuario[] => {
  const usuarios: Usuario[] = [];

  // Define o intervalo de datas para os agendamentos (hoje + 14 dias)
  const hoje = new Date();
  const proximaSemana = new Date();
  proximaSemana.setDate(hoje.getDate() + 14); 

  for (let i = 1; i <= quantidade; i++) {
    const nomeAleatorio = nomes[getRandomInt(0, nomes.length - 1)];
    const sobrenomeAleatorio = sobrenomes[getRandomInt(0, sobrenomes.length - 1)];
    const servicoAleatorio = servicos[getRandomInt(0, servicos.length - 1)];
    const horarioAleatorio = horarios[getRandomInt(0, horarios.length - 1)];
    const dataAniversarioAleatoria = getRandomDate(new Date('1980-01-01'), new Date('2005-12-31'));
    const dataAgendamentoAleatoria = getRandomDate(hoje, proximaSemana);

    const usuario: Usuario = {
      id: i,
      nome: nomeAleatorio,
      sobrenome: sobrenomeAleatorio,
      data_aniversario: dataAniversarioAleatoria,
      servico: servicoAleatorio,
      horario: horarioAleatorio,
      data_agendamento: dataAgendamentoAleatoria,
    };

    usuarios.push(usuario);
  }

  return usuarios;
};
