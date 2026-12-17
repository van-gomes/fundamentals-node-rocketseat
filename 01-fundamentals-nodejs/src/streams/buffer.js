/*
 * FUNDAMENTOS DE BUFFER NO NODE.JS
 *
 * Buffer é uma estrutura utilizada pelo Node.js para armazenar
 * e manipular sequências de bytes diretamente na memória.
 *
 * É especialmente utilizado em operações de entrada e saída
 * de dados, como:
 *
 * - Leitura e escrita de arquivos;
 * - Requisições e respostas HTTP;
 * - Upload e download de arquivos;
 * - Processamento de dados através de streams.
 *
 * RELAÇÃO ENTRE BUFFER E STREAMS:
 *
 * As streams permitem trabalhar com dados em pequenas partes
 * chamadas chunks, sem precisar carregar todo o conteúdo
 * na memória de uma única vez.
 *
 * Esses chunks podem ser representados por Buffers, permitindo
 * manipular os dados binários de maneira eficiente.
 *
 * REPRESENTAÇÃO DOS DADOS:
 *
 * Os dados são armazenados em bytes, que podem ser representados
 * utilizando diferentes sistemas numéricos:
 *
 * - Binário: base 2 (0 e 1).
 * - Decimal: base 10 (0 a 9).
 * - Hexadecimal: base 16 (0 a 9 e A a F).
 *
 * EXEMPLO DESTA AULA:
 *
 * A palavra "hello", utilizando a codificação UTF-8,
 * é representada pelos seguintes valores:
 *
 * Caractere | Hexadecimal | Decimal | Binário
 * ----------|-------------|---------|----------
 *     h     |     68      |   104   | 01101000
 *     e     |     65      |   101   | 01100101
 *     l     |     6C      |   108   | 01101100
 *     l     |     6C      |   108   | 01101100
 *     o     |     6F      |   111   | 01101111
 *
 * PRINCIPAIS MÉTODOS:
 *
 * - Buffer.from(): cria um Buffer a partir de determinados dados.
 * - toJSON(): retorna a representação do Buffer como um objeto
 *   JavaScript, contendo os valores decimais dos bytes.
 * - toString(): decodifica os bytes do Buffer em uma string.
 * - Buffer.concat(): reúne vários Buffers em um único Buffer,
 *   conforme utilizado na aula de leitura completa de streams.
 *
 * EXECUTAR NA RAIZ DO PROJETO:
 *
 * node src/streams/buffer.js
 */

// Cria um Buffer a partir da string "hello".
// Por padrão, utiliza a codificação UTF-8.
const buf = Buffer.from("hello")

// Exibe a representação dos bytes em formato decimal.
console.log(buf.toJSON())