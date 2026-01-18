
---

## 📄 index.html (Estrutura)

Responsável por:
- Criar a interface da agenda
- Campos de entrada (texto, data, hora)
- Seleção de prioridade
- Lista de compromissos

Principais elementos:
- `<input>` → nome, data e hora do compromisso
- `<select>` → prioridade
- `<button>` → adicionar compromisso
- `<ul>` → lista onde os compromissos aparecem

---

## 🎨 style.css (Estilização)

Responsável por:
- Fundo com gradiente moderno
- Efeito **glassmorphism**
- Cores diferentes para cada prioridade
- Layout centralizado
- Estilo visual de aplicativo

Classes importantes:
- `.low` → prioridade baixa (verde)
- `.medium` → prioridade média (amarelo)
- `.high` → prioridade alta (vermelho)
- `.done` → compromisso concluído (riscado)

---

## ⚙️ script.js (Lógica)

Responsável por:
- Criar compromissos
- Renderizar compromissos na tela
- Editar, concluir e remover itens
- Salvar e carregar dados do `localStorage`

### Estrutura dos dados

Cada compromisso é um objeto:

```js
{
  title: "Exemplo de compromisso",
  date: "2026-01-20",
  time: "14:00",
  priority: "high",
  done: false
}
