import { StyleSheet } from 'react-native';


// ---------------------------------------------------------
// ESTILIZAÇÃO DO PIXEL HUB
// ---------------------------------------------------------

export default StyleSheet.create({

  // -------------------------------------------------------
  // ESTRUTURA GERAL
  // -------------------------------------------------------

  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },

  tela: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },

  header: {
    minHeight: 74,
    paddingHorizontal: 20,
    paddingVertical: 13,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#DCE2EC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },


  // -------------------------------------------------------
  // LOGO E CABEÇALHO
  // -------------------------------------------------------

  logoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logoIcone: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  logoIconeTexto: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
  },

  logoTexto: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1,
  },

  logoDestaque: {
    color: '#F97316',
  },

  logoSubtexto: {
    color: '#94A3B8',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 2,
  },

  statusOnline: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161D2D',
    borderWidth: 1,
    borderColor: '#D5DFEA',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  statusPonto: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#A3E635',
    marginRight: 6,
  },

  statusTexto: {
    color: '#64748B',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
  },


  // -------------------------------------------------------
  // TELA INICIAL
  // -------------------------------------------------------

  conteudoInicio: {
    paddingBottom: 25,
  },

  hero: {
    marginHorizontal: 16,
    marginTop: 17,
    marginBottom: 9,
    borderRadius: 22,
    paddingHorizontal: 19,
    paddingTop: 21,
    paddingBottom: 17,
    backgroundColor: '#EAF1FF',
    borderWidth: 1,
    borderColor: '#C9D8F5',
    overflow: 'hidden',
  },

  heroTag: {
    color: '#1E3A5F',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 15,
  },

  heroTitulo: {
    color: '#FFFFFF',
    fontSize: 29,
    lineHeight: 36,
    fontWeight: '900',
    maxWidth: 330,
  },

  heroDestaque: {
    color: '#F97316',
  },

  heroDescricao: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 11,
    marginBottom: 20,
  },

  heroAtalho: {
    color: '#1E3A5F',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 15,
    alignSelf: 'flex-end',
  },


  // -------------------------------------------------------
  // CAMPO DE PESQUISA
  // -------------------------------------------------------

  pesquisaLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#A9BEDF',
    borderRadius: 13,
    paddingLeft: 12,
    paddingRight: 5,
    height: 52,
  },

  pesquisaInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    height: '100%',
  },

  botaoPesquisar: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },

  botaoPesquisarTexto: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },


  // -------------------------------------------------------
  // SEÇÕES DA TELA INICIAL
  // -------------------------------------------------------

  secao: {
    marginTop: 23,
  },

  secaoCabecalho: {
    paddingHorizontal: 19,
    marginBottom: 13,
  },

  secaoTitulo: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
  },

  secaoDescricao: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 5,
  },

  listaHorizontal: {
    paddingHorizontal: 16,
    paddingBottom: 5,
  },

  jogoHorizontal: {
    width: 155,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E1E6EF',
    padding: 8,
    marginRight: 12,
    overflow: 'hidden',
  },

  capaHorizontal: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    backgroundColor: '#E5EAF2',
  },

  nomeHorizontal: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 9,
    minHeight: 34,
  },

  notaHorizontal: {
    color: '#D97706',
    fontSize: 11,
    fontWeight: '800',
    marginTop: 5,
  },

  coracaoHorizontal: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: '#F4F6FA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  textoSecaoVazia: {
    color: '#64748B',
    fontSize: 12,
    marginHorizontal: 19,
    marginTop: 8,
  },


  // -------------------------------------------------------
  // IMAGENS SEM CAPA
  // -------------------------------------------------------

  capaSemImagem: {
    backgroundColor: '#E8EDF5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  capaSemImagemTexto: {
    color: '#2563EB',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
  },


  // -------------------------------------------------------
  // CHAMADA DA BIBLIOTECA
  // -------------------------------------------------------

  chamadaBiblioteca: {
    backgroundColor: '#EAF1FF',
    marginHorizontal: 16,
    marginTop: 27,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#C9D8F5',
    padding: 18,
  },

  chamadaTitulo: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
  },

  chamadaDescricao: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },

  chamadaBotao: {
    backgroundColor: '#2563EB',
    padding: 13,
    borderRadius: 10,
    marginTop: 17,
    alignItems: 'center',
  },

  chamadaBotaoTexto: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },


  // -------------------------------------------------------
  // TELA EXPLORAR
  // -------------------------------------------------------

  explorarCabecalho: {
    paddingHorizontal: 17,
    paddingTop: 20,
    paddingBottom: 15,
  },

  tituloPagina: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    marginBottom: 7,
  },

  subtituloPagina: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 17,
  },

  tituloFiltro: {
    color: '#F97316',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginTop: 22,
    marginBottom: 11,
  },

  textoAjudaFiltro: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 8,
  },

  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D7DEE9',
    marginRight: 8,
    marginBottom: 5,
  },

  chipAtivo: {
    backgroundColor: '#DCE9FF',
    borderColor: '#2563EB',
  },

  chipAtivoAzul: {
    backgroundColor: '#124052',
    borderColor: '#F97316',
  },

  chipTexto: {
    color: '#475569',
    fontSize: 11,
    fontWeight: '700',
  },

  chipTextoAtivo: {
    color: '#FFFFFF',
  },

  resultadosTitulo: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    marginTop: 25,
    marginBottom: 5,
  },


  // -------------------------------------------------------
  // LISTAGEM DE RESULTADOS
  // -------------------------------------------------------

  listaVerticalConteudo: {
    paddingBottom: 23,
    flexGrow: 1,
  },

  resultadoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E1E6EF',
    marginHorizontal: 15,
    marginVertical: 6,
    padding: 10,
  },

  resultadoPrincipal: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  capaResultado: {
    width: 86,
    height: 105,
    borderRadius: 10,
    backgroundColor: '#E5EAF2',
  },

  resultadoInfo: {
    flex: 1,
    marginLeft: 12,
    paddingVertical: 3,
  },

  nomeJogo: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    lineHeight: 19,
  },

  generoJogo: {
    color: '#F97316',
    fontSize: 10,
    marginTop: 7,
  },

  dataJogo: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 8,
  },

  notaRawgTexto: {
    color: '#D97706',
    fontSize: 11,
    fontWeight: '900',
    marginTop: 8,
  },

  botaoCoracao: {
    width: 36,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 3,
  },

  coracaoTexto: {
    color: '#64748B',
    fontSize: 27,
    fontWeight: 'bold',
  },

  coracaoAtivo: {
    color: '#E11D48',
  },


  // -------------------------------------------------------
  // CARREGAMENTO
  // -------------------------------------------------------

  carregandoInicio: {
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },

  carregandoLista: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  carregandoDetalhes: {
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  carregandoTexto: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 10,
    marginLeft: 9,
  },

  botaoDesabilitado: {
    opacity: 0.5,
  },


  // -------------------------------------------------------
  // ERROS E MENSAGENS
  // -------------------------------------------------------

  erroBox: {
    backgroundColor: '#FFF1F2',
    borderWidth: 1,
    borderColor: '#FECDD3',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 12,
  },

  erroTexto: {
    color: '#BE123C',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
    marginBottom: 8,
  },

  tentarNovamente: {
    color: '#F97316',
    fontSize: 12,
    fontWeight: '900',
    marginTop: 8,
  },


  // -------------------------------------------------------
  // ESTADOS VAZIOS
  // -------------------------------------------------------

  vazioContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 35,
    paddingVertical: 45,
  },

  vazioIcone: {
    color: '#2563EB',
    fontSize: 43,
    marginBottom: 13,
  },

  vazioTitulo: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
    textAlign: 'center',
  },

  vazioDescricao: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 9,
  },


  // -------------------------------------------------------
  // CABEÇALHOS DE LISTAS
  // -------------------------------------------------------

  cabecalhoLista: {
    paddingHorizontal: 17,
    paddingTop: 22,
    paddingBottom: 15,
  },

  contadorBiblioteca: {
    color: '#F97316',
    fontSize: 12,
    fontWeight: '900',
    marginTop: 12,
  },


  // -------------------------------------------------------
  // AVALIAÇÕES
  // -------------------------------------------------------

  avaliacaoCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D7DEE9',
    borderRadius: 15,
    padding: 16,
    marginHorizontal: 15,
    marginVertical: 7,
  },

  avaliacaoNome: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },

  avaliacaoNota: {
    color: '#D97706',
    fontSize: 15,
    fontWeight: '900',
    marginTop: 12,
  },

  avaliacaoComentario: {
    color: '#475569',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10,
  },

  botaoRemoverAvaliacao: {
    alignSelf: 'flex-start',
    marginTop: 15,
    paddingVertical: 8,
  },

  botaoRemoverTexto: {
    color: '#E11D48',
    fontSize: 11,
    fontWeight: '800',
  },


  // -------------------------------------------------------
  // TELA DE DETALHES
  // -------------------------------------------------------

  detalhesTela: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },

  detalhesBarraTopo: {
    height: 58,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#DCE2EC',
  },

  botaoVoltar: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#222039',
    justifyContent: 'center',
    alignItems: 'center',
  },

  botaoVoltarTexto: {
    color: '#FFFFFF',
    fontSize: 30,
    lineHeight: 34,
  },

  detalhesBarraTitulo: {
    color: '#475569',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
    marginLeft: 14,
  },

  detalhesConteudo: {
    paddingBottom: 30,
  },

  imagemDetalhes: {
    width: '100%',
    height: 235,
    backgroundColor: '#E5EAF2',
  },

  tagDetalhe: {
    color: '#F97316',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
    marginHorizontal: 18,
    marginTop: 20,
  },

  detalhesNome: {
    color: '#FFFFFF',
    fontSize: 25,
    lineHeight: 32,
    fontWeight: '900',
    marginHorizontal: 18,
    marginTop: 10,
  },

  detalhesGeneros: {
    color: '#64748B',
    fontSize: 12,
    marginHorizontal: 18,
    marginTop: 9,
  },

  linhaNotas: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginTop: 20,
  },

  notaRawgBox: {
    backgroundColor: '#EAF1FF',
    borderWidth: 1,
    borderColor: '#A9BEDF',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },

  notaRawgLabel: {
    color: '#C4B5FD',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },

  notaRawgValor: {
    color: '#D97706',
    fontSize: 19,
    fontWeight: '900',
    marginTop: 3,
  },

  botaoFavoritarDetalhe: {
    flex: 1,
    marginLeft: 10,
    borderWidth: 1,
    borderColor: '#2563EB',
    backgroundColor: '#241C39',
    padding: 13,
    borderRadius: 12,
    alignItems: 'center',
  },

  botaoFavoritarAtivo: {
    borderColor: '#E11D48',
    backgroundColor: '#351D2A',
  },

  botaoFavoritarTexto: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },


  // -------------------------------------------------------
  // INFORMAÇÕES DO JOGO
  // -------------------------------------------------------

  blocoDetalhe: {
    marginHorizontal: 18,
    marginTop: 25,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#292F46',
  },

  tituloBlocoDetalhe: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
  },

  descricaoDetalhe: {
    color: '#B8BBC9',
    fontSize: 12,
    lineHeight: 20,
    marginTop: 12,
  },

  informacoesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 13,
    marginTop: 17,
  },

  informacaoItem: {
    width: '50%',
    padding: 7,
  },

  informacaoItemLargo: {
    width: '100%',
    padding: 7,
  },

  informacaoLabel: {
    color: '#F97316',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 6,
  },

  informacaoValor: {
    color: '#FFFFFF',
    fontSize: 12,
    lineHeight: 18,
  },


  // -------------------------------------------------------
  // ÁREA DE AVALIAÇÃO PESSOAL
  // -------------------------------------------------------

  avaliarBloco: {
    marginHorizontal: 16,
    marginTop: 25,
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#43336B',
    padding: 17,
  },

  avaliarSubtitulo: {
    color: '#64748B',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 7,
  },

  avaliacaoSalva: {
    backgroundColor: '#DCE2EC',
    borderWidth: 1,
    borderColor: '#3A4262',
    borderRadius: 12,
    padding: 12,
    marginTop: 15,
  },

  avaliacaoSalvaTitulo: {
    color: '#F97316',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  avaliacaoSalvaTexto: {
    color: '#D97706',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
  },

  estrelasEscolha: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
  },

  estrelaEscolha: {
    color: '#777D92',
    fontSize: 37,
    paddingHorizontal: 6,
  },

  estrelaEscolhida: {
    color: '#D97706',
  },

  ajudaEstrelas: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 11,
    marginTop: 7,
    marginBottom: 17,
  },

  comentarioInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#353B53',
    borderRadius: 11,
    color: '#FFFFFF',
    fontSize: 12,
    padding: 13,
    height: 105,
  },

  botaoSalvarAvaliacao: {
    backgroundColor: '#2563EB',
    borderRadius: 11,
    padding: 15,
    alignItems: 'center',
    marginTop: 15,
  },

  botaoSalvarTexto: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },

  erroAvaliacao: {
    color: '#E11D48',
    fontSize: 11,
    marginTop: 9,
  },

  linkRemoverAvaliacao: {
    alignItems: 'center',
    padding: 12,
    marginTop: 5,
  },

  linkRemoverTexto: {
    color: '#E11D48',
    fontSize: 11,
    fontWeight: '800',
  },


  // -------------------------------------------------------
  // NAVEGAÇÃO INFERIOR
  // -------------------------------------------------------

  navegacao: {
    minHeight: 66,
    backgroundColor: '#101426',
    borderTopWidth: 1,
    borderTopColor: '#292F46',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 5,
    paddingBottom: 4,
  },

  itemNavegacao: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 58,
  },

  iconeNavegacao: {
    color: '#777D92',
    fontSize: 23,
    fontWeight: '900',
  },

  iconeNavegacaoAtivo: {
    color: '#2563EB',
  },

  textoNavegacao: {
    color: '#94A3B8',
    fontSize: 9,
    fontWeight: '700',
    marginTop: 3,
  },

  textoNavegacaoAtivo: {
    color: '#FFFFFF',
  },

  navegacaoIndicador: {
    width: 17,
    height: 3,
    borderRadius: 3,
    backgroundColor: '#F97316',
    marginTop: 3,
  },


  // -------------------------------------------------------
  // ATRIBUIÇÃO E CRÉDITOS
  // -------------------------------------------------------

  atribuicao: {
    alignItems: 'center',
    paddingVertical: 19,
    marginHorizontal: 15,
  },

  atribuicaoTexto: {
    color: '#94A3B8',
    fontSize: 10,
    textAlign: 'center',
  },

});