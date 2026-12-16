
import fs from 'node:fs/promises'

// Define o caminho do arquivo db.json na raiz do projeto.
const databasePath = new URL('../db.json', import.meta.url)

export class Database {
  // Propriedade privada que armazena os dados em memória.
  #database = {}

  constructor() {
    // Recupera os dados persistidos ao inicializar o banco.
    fs.readFile(databasePath, 'utf8')
      .then(data => {
        this.#database = JSON.parse(data)
      })
      .catch(() => {
        this.#persist()
      })
  }

  // Serializa os dados e realiza a persistência em disco.
  #persist() {
    fs.writeFile(databasePath, JSON.stringify(this.#database))
  }

  // Recupera os registros da tabela ou retorna um array vazio.
  select(table) {
    const data = this.#database[table] ?? []

    return data
  }

  // Insere um registro na tabela e atualiza o arquivo db.json.
  insert(table, data) {
    if (Array.isArray(this.#database[table])) {
      this.#database[table].push(data)
    } else {
      this.#database[table] = [data]
    }

    this.#persist()

    return data
  }

  update(table, id, data) {
    const rowIndex = this.#database[table].findIndex(row => row.id === id)

    if (rowIndex > -1) {
      this.#database[table][rowIndex] = { id, ...data }
      this.#persist()
    }
  }

  // Localiza e remove um registro pelo ID.
  delete(table, id) {
    const rowIndex = this.#database[table].findIndex(row => row.id === id)

    if (rowIndex > -1) {
      this.#database[table].splice(rowIndex, 1)
      this.#persist()
    }
  }
}