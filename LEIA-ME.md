# Treino e Alimentação — como pôr a app online

A app tem quatro partes: **Treino** (plano por dia da semana e marcação do que fizeram), **Refeições** (diário com macros), **Objetivos** e **Compras**. Cada um de vocês tem o seu espaço, João e Daniela, dentro da mesma app.

## 1. Criar a base de dados (Firebase, grátis)

1. Entra em console.firebase.google.com com a tua conta Google e cria um projeto (nome livre).
2. No menu da esquerda, abre **Firestore Database** → **Criar base de dados** → escolhe **Modo de produção** e a região **europe-west** (se aparecer).
3. Abre **Regras** no mesmo separador, apaga o que lá estiver e cola o conteúdo do ficheiro `firestore.rules`. Clica em **Publicar**.
4. Vai à engrenagem ⚙ → **Definições do projeto** → secção **As tuas apps** → clica no ícone `</>` (Web) → regista a app → copia o bloco `firebaseConfig`.

## 2. Ligar a app

1. Abre o ficheiro `firebase-config.js`.
2. Substitui `window.FIREBASE_CONFIG = null;` pelo bloco que copiaste, por exemplo:

```js
window.FIREBASE_CONFIG = {
  apiKey: "…",
  authDomain: "…",
  projectId: "…",
  storageBucket: "…",
  messagingSenderId: "…",
  appId: "…"
};
```

3. Troca `mudar-este-codigo` pelo código de acesso que quiseres (uma frase longa só vossa).

## 3. Pôr online (Netlify, grátis)

1. Abre app.netlify.com/drop, sem conta necessária para começar.
2. Arrasta a pasta inteira `app-treino` para a página.
3. Recebes um link do género `nome.netlify.app`. Abre-o no telemóvel.

## 4. Instalar no telemóvel

- **iPhone (Safari):** botão Partilhar → **Adicionar ao ecrã principal**.
- **Android (Chrome):** menu ⋮ → **Instalar app**.

## Notas

- **Valores nutricionais** são aproximados. Para alimentos específicos, cria-os em **Novo alimento** com os valores do rótulo.
- **Sem Firebase**, a app funciona e guarda os dados só no browser desse dispositivo. Serve para experimentar, mas não sincroniza entre telemóveis.
- **Sincronização:** os dois vêem os mesmos dados. Se os dois guardarem ao mesmo tempo, fica a última alteração.
- **Segurança:** o código de acesso protege a entrada na app, mas o código é visível a quem olhar para o site. Não ponham o link em sítios públicos.
