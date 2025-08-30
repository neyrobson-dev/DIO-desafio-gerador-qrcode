# Gerador de QR Code

### Kit de utilidades para e-commerce.

Este projeto é uma ferramenta multifuncional que gera QR Codes para URLs e senhas aleatórias com base em configurações personalizáveis. Ideal para e-commerces que precisam criar QR Codes para produtos e, ao mesmo tempo, gerenciar senhas seguras para suas contas.

---

### 💻 Bibliotecas Utilizadas

- **[chalk](https://www.npmjs.com/package/chalk)**: Usado para estilizar o texto do terminal com cores.
- **[prompt](https://www.npmjs.com/package/prompt)**: Permite a interação com o usuário, solicitando entradas como URLs.
- **[qrcode-terminal](https://www.npmjs.com/package/qrcode-terminal)**: O núcleo do projeto, responsável por gerar e exibir o QR Code diretamente no terminal.

---

### 🚀 Como Executar

Siga os passos abaixo para clonar e rodar o projeto em sua máquina.

1.  **Clone o repositório:**

    ```sh
    git clone https://github.com/neyrobson-dev/DIO-desafio-gerador-qrcode
    cd gerador-qrcode
    ```

2.  **Instale as dependências:**

    ```sh
    npm install
    ```

3.  **Crie o arquivo de configuração de ambiente:**
    Crie um arquivo chamado `.env` na raiz do projeto para gerar uma senha com as seguintes características.

    ```sh
    UPPERCASE_LETTERS=true
    LOWERCASE_LETTERS=true
    NUMBERS=true
    SPECIAL_CHARACTERS=true
    PASSWORD_LENGTH=20
    ```

4.  **Execute o projeto:**
    ```sh
    npm start
    ```

---
