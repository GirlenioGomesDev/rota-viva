# Rota Viva

Aplicativo mobile desenvolvido em **React Native + Expo** para o Projeto Extra da disciplina **Desenvolvimento para Dispositivos Moveis - 2026.1**.

O Rota Viva e um guia de viagem com destinos brasileiros, detalhes de cada local, cadastro de rotas, uso de GPS, camera/galeria e sensor de movimento.

## Aluno

- Nome completo: preencher
- Matricula: preencher

## Funcionalidades implementadas

- Tela inicial com apresentacao do app, estatisticas e atalho para destinos e GPS.
- Listagem de destinos usando `FlatList` com 12 destinos iniciais e rotas cadastradas pelo usuario.
- Cards com imagem, categoria, avaliacao, cidade, preco, distancia, favorito e selo de rota propria.
- Tela de detalhes recebendo dados por parametros de navegacao.
- Cadastro de novas rotas/destinos com imagem, descricao e coordenada.
- Edicao e exclusao de rotas cadastradas pelo usuario.
- Favoritos com filtro na lista de destinos.
- Filtro de "Minhas rotas" para separar rotas criadas pelo usuario.
- Persistencia local de perfil, favoritos e rotas cadastradas com `AsyncStorage`.
- Navegacao profissional com `Stack Navigator` e `Bottom Tab Navigator`.
- Tela de geolocalizacao com permissao, coordenadas, endereco aproximado e abertura no Google Maps.
- Rota no Google Maps a partir da localizacao atual ate o destino escolhido.
- Tela de perfil/configuracoes do viajante com edicao recolhida de nome, email, preferencia de viagem, camera, galeria, preview da imagem e switches.
- Acelerometro na Home para detectar movimento do dispositivo.
- Componentes reutilizaveis em `components/`.
- Estilos consistentes com `StyleSheet`, icones e layout responsivo.

## Sensores e APIs nativas

- **Geolocalizacao:** `expo-location`
  - Solicita permissao de GPS.
  - Captura latitude e longitude.
  - Busca endereco aproximado com geocodificacao reversa.
  - Cadastra coordenadas em novas rotas.
  - Calcula rota ate um destino cadastrado usando Google Maps.

- **Camera/Galeria:** `expo-image-picker`
  - Captura foto usando a camera.
  - Seleciona foto da galeria.
  - Exibe preview no perfil e nas rotas cadastradas.

- **Acelerometro:** `expo-sensors`
  - Detecta movimento do celular na tela inicial.
  - Atualiza contador visual de movimentos.

## Tecnologias utilizadas

- React Native
- Expo
- React Navigation
- Expo Location
- Expo Image Picker
- Expo Sensors
- Expo Vector Icons
- AsyncStorage

## Estrutura do projeto

```text
trabalho mobile/
|-- App.js
|-- app.json
|-- babel.config.js
|-- package.json
|-- README.md
|-- components/
|   |-- AppButton.js
|   |-- DestinationCard.js
|   |-- InfoPill.js
|   `-- SectionHeader.js
|-- constants/
|   `-- theme.js
|-- context/
|   `-- DestinationsContext.js
|-- data/
|   `-- destinations.js
|-- navigation/
|   |-- PlacesStackNavigator.js
|   `-- RootNavigator.js
`-- screens/
    |-- AddDestinationScreen.js
    |-- DetailScreen.js
    |-- HomeScreen.js
    |-- ListScreen.js
    |-- LocationScreen.js
    `-- ProfileScreen.js
```

## Como instalar

```bash
npm install
```

## Como executar

```bash
npx expo start
```

Depois, leia o QR Code com o aplicativo **Expo Go** no celular ou execute em um emulador Android/iOS.

## Checklist dos requisitos

| Requisito | Status |
| --- | --- |
| App completo e funcional em React Native + Expo | Implementado |
| Minimo de 4 telas | Implementado: Home, Destinos, Detalhes, GPS, Perfil e Nova rota |
| React Navigation | Implementado: Stack + Tabs |
| Passagem de parametros | Implementado na tela de detalhes e edicao de rota |
| FlatList com 10+ itens | Implementado com 12 destinos iniciais e rotas cadastradas |
| Pelo menos 1 sensor | Implementado: GPS com rota no Maps, camera/galeria e acelerometro |
| Componentes reutilizaveis | Implementado |
| Hooks React | Implementado com `useState`, `useEffect` e `useMemo` |
| Interface profissional e responsiva | Implementado |

## Sugestao de apresentacao em sala

1. Abrir o app e mostrar a Home.
2. Balance o celular para demonstrar o acelerometro.
3. Entrar em Destinos e mostrar a lista com scroll.
4. Tocar em "Adicionar nova rota", cadastrar uma rota com imagem e salvar.
5. Mostrar a nova rota aparecendo na lista.
6. Marcar destinos como favoritos e usar o filtro "Favoritos".
7. Usar o filtro "Minhas rotas".
8. Abrir uma rota cadastrada, editar e excluir para demonstrar CRUD local.
9. Tocar em um destino e mostrar a tela de detalhes recebendo parametros.
10. Na tela de detalhes, tocar em "Tracar rota no Maps" e mostrar a rota aberta no Google Maps.
11. Abrir a aba GPS, permitir localizacao e mostrar coordenadas/endereco.
12. Abrir Perfil, tocar em "Editar meus dados", editar nome/email/preferencia, salvar e mostrar o preview atualizado.
13. Tirar uma foto ou escolher da galeria e mostrar o preview.
14. Fechar e abrir o app novamente para mostrar que perfil, favoritos e rotas foram salvos.
15. Mostrar rapidamente a estrutura do codigo: telas, componentes, navegacao e dados.

## Screenshots

Adicione aqui os prints do app funcionando antes de entregar no GitHub:

- Home
- Lista de destinos
- Cadastro de nova rota
- Detalhes do destino
- GPS com coordenadas
- Perfil com foto
