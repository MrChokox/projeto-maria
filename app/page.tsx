import {
  Check,
  Calendar,
  Clock,
  Users,
  AlertTriangle,
  Target,
  TrendingUp,
  Shield,
  Gift,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Warning Banner */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-4 px-4 text-center shadow-lg">
        <p className="text-balance font-semibold text-sm md:text-base max-w-6xl mx-auto leading-relaxed">
          EXCLUSIVO PARA ATLETAS E PROFISSIONAIS DO ESPORTE QUE JÁ FATURAM A PARTIR DE R$ 10 MIL POR MÊS E QUEREM
          TRANSFORMAR RENDA ALTA EM PATRIMÔNIO REAL
        </p>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1e3a4f] via-[#2C4A5E] to-[#1e3a4f] text-white py-20 px-4 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/abstract-sports-pattern.png')] opacity-5"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-8 text-balance leading-tight">
            Você treina horas por dia para vencer nas competições.
          </h1>

          <div className="space-y-6 text-center mb-12">
            <p className="text-2xl md:text-3xl text-balance font-semibold text-yellow-400">
              Mas quem está treinando seu DINHEIRO para vencer fora delas?
            </p>
            <p className="text-xl md:text-2xl text-balance text-slate-200">
              99% dos atletas ganham MUITO... mas perdem o jogo financeiro.
            </p>
          </div>

          <div className="mt-16 space-y-8">
            <p className="text-lg md:text-xl text-center text-balance leading-relaxed">
              Descubra o <span className="font-bold text-yellow-400">MÉTODO PATRIMÔNIO</span> — O único sistema de
              gestão financeira desenhado como um{" "}
              <span className="font-bold text-yellow-400">JOGO FINANCEIRO DE ALTA PERFORMANCE</span> para atletas e
              profissionais do esporte que:
            </p>

            <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto mt-10">
              {[
                "Ganham bem MAS vivem com a corda no pescoço",
                "Têm renda alta MAS irregular",
                "Sabem que a carreira é curta MAS não têm plano pro depois",
                "Querem construir patrimônio MAS não sabem por onde começar",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" strokeWidth={3} />
                    </div>
                  </div>
                  <p className="text-base md:text-lg">{item}</p>
                </div>
              ))}
            </div>

            {/* Event Info Card */}
            <Card className="max-w-3xl mx-auto mt-12 bg-white/95 backdrop-blur border-2 border-yellow-400 shadow-2xl">
              <CardContent className="p-8">
                <div className="text-center space-y-4">
                  <p className="text-sm font-semibold text-red-600 uppercase tracking-wide">
                    Apresentação Online Gratuita
                  </p>
                  <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-slate-800">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-red-600" />
                      <span className="font-bold text-lg">04 DE NOVEMBRO - TERÇA-FEIRA</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-red-600" />
                      <span className="font-bold text-lg">19H</span>
                    </div>
                  </div>
                  <p className="text-slate-600">Com Maria Clara Sampaio</p>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Planejadora Financeira Especialista em Atletas | Ex-Atleta de Natação | Ex-Vice-Presidente da
                    Confederação Brasileira de Levantamento de Peso
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center mt-10">
              <Button
                size="lg"
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-xl px-12 py-8 h-auto font-bold shadow-2xl hover:shadow-red-500/50 transition-all duration-300 transform hover:scale-105"
              >
                QUERO MINHA VAGA GRATUITA
                <ChevronRight className="ml-2 w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Athletes Who Went Broke Section */}
      <section className="py-20 px-4 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">ÍDOLOS QUE QUEBRARAM</h2>
            <p className="text-xl md:text-2xl text-red-400 font-semibold">
              Se aconteceu com ELES, pode acontecer com VOCÊ.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              {
                name: "MIKE TYSON",
                sport: "Boxe",
                emoji: "🥊",
                earned: "US$ 400 MILHÕES (R$ 2 BILHÕES)",
                status: "Falência em 2003",
                error: "Gastava US$ 400 mil/mês, tigres de estimação (!), mansões e carros",
              },
              {
                name: "DIEGO MARADONA",
                sport: "Futebol",
                emoji: "⚽",
                earned: "US$ 500+ milhões",
                status: "€ 37 milhões em impostos segundo autoridades em 2009",
                error: "Nunca pagou impostos corretamente, zero estrutura",
              },
              {
                name: "ALLEN IVERSON",
                sport: "Basquete (NBA)",
                emoji: "🏀",
                earned: "US$ 200 MILHÕES na NBA",
                status: "Declarou falência em 2012",
                error: "Estilo de vida insustentável, sem planejamento",
              },
              {
                name: "BORIS BECKER",
                sport: "Tênis",
                emoji: "🎾",
                earned: "US$ 120 milhões no tênis",
                status: "Falência em 2017, PRESO em 2022",
                error: "Investimentos furados, divórcios caros, fraude",
              },
            ].map((athlete, index) => (
              <Card
                key={index}
                className="bg-slate-800 border-slate-700 hover:border-red-500 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/20"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <span className="text-5xl">{athlete.emoji}</span>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-1">{athlete.name}</h3>
                      <p className="text-sm text-slate-400 uppercase tracking-wide">Modalidade: {athlete.sport}</p>
                    </div>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-green-400 font-semibold">GANHOU:</p>
                      <p className="text-white">{athlete.earned}</p>
                    </div>
                    <div>
                      <p className="text-red-400 font-semibold">HOJE:</p>
                      <p className="text-white">{athlete.status}</p>
                    </div>
                    <div>
                      <p className="text-yellow-400 font-semibold">O ERRO:</p>
                      <p className="text-slate-300">{athlete.error}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-red-950 border-red-800 border-2">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-red-400">O PADRÃO:</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-green-400 font-semibold mb-2">TODOS tinham:</p>
                  <ul className="space-y-1 text-slate-200">
                    <li>• Talento mundial</li>
                    <li>• Grana</li>
                    <li>• Fama</li>
                  </ul>
                </div>
                <div>
                  <p className="text-red-400 font-semibold mb-2">NENHUM tinha:</p>
                  <ul className="space-y-1 text-slate-200">
                    <li>• Planejamento</li>
                    <li>• Estrutura</li>
                    <li>• Método</li>
                  </ul>
                </div>
              </div>
              <p className="text-lg text-slate-300 mb-4">
                Não importa se você é jogador de futebol, lutador de MMA/Boxe, atleta de natação, atletismo, ginástica,
                vôlei, basquete, handebol, levantador de peso, praticante de esportes radicais, ciclista profissional ou
                tenista...
              </p>
              <p className="text-xl font-bold text-yellow-400">O ERRO É O MESMO EM TODAS AS MODALIDADES.</p>
            </CardContent>
          </Card>

          <div className="mt-12 text-center space-y-6">
            <div className="bg-yellow-400/10 border-2 border-yellow-400 rounded-lg p-8 max-w-2xl mx-auto">
              <AlertTriangle className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">A REAL:</h3>
              <p className="text-xl mb-4">Se eles quebraram... O que VOCÊ tá fazendo diferente?</p>
              <p className="text-lg text-slate-300">
                Você tem o que eles não tiveram: <span className="text-yellow-400 font-bold">TEMPO.</span>
              </p>
            </div>
            <Button
              size="lg"
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-xl px-12 py-8 h-auto font-bold shadow-2xl hover:shadow-red-500/50 transition-all duration-300"
            >
              VOU APROVEITAR ESSA CHANCE
              <ChevronRight className="ml-2 w-6 h-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* Identification Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 text-balance">VOCÊ SE IDENTIFICA?</h2>
            <p className="text-xl text-slate-600">
              Se você marca <span className="font-bold text-red-600">PELO MENOS 2</span> dessas situações, você PRECISA
              estar presente dia 04/11:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              "Fatura R$ 10 mil ou mais, mas no fim do mês não sobra quase nada",
              "Vive com a corda no pescoço mesmo ganhando bem",
              "Tem medo do futuro: 'E quando eu me aposentar? Vou viver de quê?'",
              "Sustenta meio mundo: família, amigos, 'investimentos' que não voltam",
              "Já perdeu dinheiro com gestor picareta ou 'oportunidade única'",
              "Não entende nada de finanças e tem vergonha de perguntar",
              "Sua renda está parada na conta porque você não sabe o que fazer",
              "Todo mundo quer um pedaço: empresário, patrocinadores, governo, família",
              "Você pensa: 'Ganho bem, mas por que nunca é suficiente?'",
              "Não tem plano para o pós-carreira",
              "Sua renda é irregular: ganha bem em competições, mas nos meses de treino aperta",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-red-500 hover:bg-red-50 transition-all duration-200"
              >
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-6 h-6 rounded bg-red-600 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                </div>
                <p className="text-slate-700 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You'll Discover Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">O QUE VOCÊ VAI DESCOBRIR NO DIA 04</h2>
            <p className="text-2xl text-yellow-400 font-semibold mb-4">O JOGO FINANCEIRO DE ALTA PERFORMANCE</p>
            <p className="text-xl text-slate-300">
              O sistema completo que transforma renda de atleta em patrimônio REAL
            </p>
            <div className="mt-6 space-y-2">
              <p className="text-lg font-semibold">NÃO IMPORTA SUA MODALIDADE.</p>
              <p className="text-lg font-semibold text-yellow-400">IMPORTA SEU COMPROMISSO COM O FUTURO.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: Target,
                title: "BLOCO 1: O ERRO INVISÍVEL",
                description: "Por que você ganha bem mas vive no limite?",
              },
              {
                icon: TrendingUp,
                title: "BLOCO 2: MÉTODO PATRIMÔNIO",
                description: "O sistema dos atletas que constroem legado",
              },
              {
                icon: Shield,
                title: "BLOCO 3: CASES",
                description: "Provas reais de atletas que viraram o jogo",
              },
            ].map((block, index) => (
              <Card
                key={index}
                className="bg-slate-800 border-slate-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-xl hover:shadow-yellow-400/20"
              >
                <CardContent className="p-6 text-center">
                  <block.icon className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                  <h3 className="text-lg font-bold mb-3 text-white">{block.title}</h3>
                  <p className="text-slate-300">{block.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-red-950 border-red-800 border-2 max-w-3xl mx-auto">
            <CardContent className="p-8 text-center">
              <AlertTriangle className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-6">ANTES DE CONTINUAR, RESPONDA:</h3>
              <p className="text-xl mb-4 leading-relaxed">Se você se lesionar AMANHÃ e ficar 1 ano sem competir...</p>
              <p className="text-2xl font-bold text-yellow-400 mb-6">...por quanto tempo você consegue se sustentar?</p>
              <p className="text-lg text-slate-300 mb-4">(PAUSE E PENSE)</p>
              <p className="text-lg">
                Esse número define o tamanho da sua <span className="text-red-400 font-bold">URGÊNCIA.</span>
              </p>
              <p className="text-lg mt-4">
                Se a resposta é menos de 12 meses, você <span className="text-yellow-400 font-bold">PRECISA</span> estar
                no dia 04.
              </p>
            </CardContent>
          </Card>

          <div className="flex justify-center mt-12">
            <Button
              size="lg"
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-xl px-12 py-8 h-auto font-bold shadow-2xl hover:shadow-red-500/50 transition-all duration-300 transform hover:scale-105"
            >
              QUERO DESCOBRIR TUDO ISSO DIA 04
              <ChevronRight className="ml-2 w-6 h-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* About Maria Clara Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">QUEM VAI TE GUIAR?</h2>
          </div>

          <Card className="border-2 border-slate-200 shadow-xl">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-shrink-0">
                  <div className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-6xl font-bold shadow-xl">
                    MC
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-3xl font-bold text-slate-900 mb-2">MARIA CLARA SAMPAIO</h3>
                  <p className="text-lg text-slate-600 mb-6">Planejadora Financeira | Especialista em Atletas</p>

                  <div className="space-y-4 mb-6">
                    <p className="text-lg font-semibold text-slate-900">Por que ela entende você:</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🏊‍♀️</span>
                        <p className="text-slate-700">Ex-atleta de natação (viveu a pressão)</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🏋️‍♀️</span>
                        <p className="text-slate-700">Ex-VP Confederação de Levantamento de Peso</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">💡</span>
                        <p className="text-slate-700">Fala sua língua, não economês</p>
                      </div>
                    </div>
                  </div>

                  <Card className="bg-blue-50 border-blue-200">
                    <CardContent className="p-6">
                      <p className="text-slate-700 italic leading-relaxed">
                        "Vivi o esporte de dentro. Piscina, pódio, bastidores. Hoje ajudo atletas a transformar renda
                        instável em liberdade financeira real. Bora começar?"
                      </p>
                    </CardContent>
                  </Card>

                  <p className="text-sm text-slate-600 mt-4">
                    Ela viveu DUAS modalidades diferentes. Por isso adapta pra qualquer atleta.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Bonus Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="max-w-4xl mx-auto">
          <Card className="border-4 border-yellow-400 shadow-2xl bg-white">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                <Gift className="w-16 h-16 text-yellow-600 mx-auto mb-6" />
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">BÔNUS EXCLUSIVO</h2>
                <p className="text-lg text-slate-600 mb-8">(SÓ QUEM PARTICIPAR AO VIVO)</p>

                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-slate-900 p-8 rounded-lg mb-6">
                  <h3 className="text-2xl font-bold mb-4">🤖 AGENTE GPT EXCLUSIVO DE DIAGNÓSTICO FINANCEIRO</h3>
                  <p className="text-lg leading-relaxed">
                    O primeiro assistente de IA treinado especificamente para analisar a situação financeira de atletas
                    e equipe multidisciplinar.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-900 via-red-950 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">GARANTA SUA VAGA</h2>

          <Card className="bg-white/10 backdrop-blur border-2 border-yellow-400 mb-12">
            <CardContent className="p-8">
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3">
                  <Calendar className="w-6 h-6 text-yellow-400" />
                  <p className="text-2xl font-bold">04 DE NOVEMBRO - TERÇA-FEIRA - 19H</p>
                </div>
                <p className="text-xl text-green-400 font-semibold">100% GRÁTIS | ONLINE</p>
                <div className="flex items-center justify-center gap-2 text-slate-300">
                  <Users className="w-5 h-5 text-red-400" />
                  <p>Vagas limitadas: 200 atletas/turma</p>
                </div>
                <p className="text-lg text-slate-300 mt-4">
                  Todas as modalidades: Futebol • Vôlei • Basquete • Natação • Lutas • Ginástica • Tênis • Levantamento
                  • E+
                </p>
              </div>
            </CardContent>
          </Card>

          <Button
            size="lg"
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-2xl px-16 py-10 h-auto font-bold shadow-2xl hover:shadow-red-500/50 transition-all duration-300 transform hover:scale-105 mb-16"
          >
            GARANTIR VAGA GRÁTIS
            <ChevronRight className="ml-3 w-8 h-8" />
          </Button>

          <div className="space-y-8">
            <div className="flex items-center justify-center gap-3">
              <Clock className="w-8 h-8 text-yellow-400" />
              <h3 className="text-3xl font-bold">ÚLTIMA CHAMADA</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              <Card className="bg-red-950 border-red-800">
                <CardContent className="p-6 text-center">
                  <p className="text-4xl mb-4">❌</p>
                  <p className="font-semibold mb-2">Continuar igual:</p>
                  <p className="text-slate-300 text-sm">Ganhar bem, viver no limite, quebrar depois</p>
                </CardContent>
              </Card>
              <Card className="bg-green-950 border-green-800">
                <CardContent className="p-6 text-center">
                  <p className="text-4xl mb-4">✅</p>
                  <p className="font-semibold mb-2">Assumir controle:</p>
                  <p className="text-slate-300 text-sm">Estrutura blindada, futuro tranquilo, legado</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-yellow-400/10 border-2 border-yellow-400 max-w-2xl mx-auto">
              <CardContent className="p-8">
                <p className="text-xl font-semibold mb-4">Cada mês sem agir:</p>
                <ul className="space-y-2 text-slate-300">
                  <li>• R$ 2-5k perdidos em taxas</li>
                  <li>• R$ 10-20k que não rende</li>
                  <li>• Menos tempo pra acumular</li>
                </ul>
                <p className="text-lg mt-6 text-yellow-400 font-semibold">Seu eu do futuro vai te agradecer.</p>
              </CardContent>
            </Card>

            <Button
              size="lg"
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-2xl px-16 py-10 h-auto font-bold shadow-2xl hover:shadow-green-500/50 transition-all duration-300 transform hover:scale-105"
            >
              SIM, QUERO BLINDAR MEU FUTURO
              <ChevronRight className="ml-3 w-8 h-8" />
            </Button>

            <p className="text-sm text-slate-400">04/11 às 19h | Grátis | Todas modalidades</p>
          </div>
        </div>
      </section>
    </div>
  )
}
