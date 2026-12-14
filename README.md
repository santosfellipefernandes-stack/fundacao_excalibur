# Fundação Excalibur — Site Imersivo (Ordem Paranormal)

Site companheiro da campanha de RPG **Ordem Paranormal**, ambientada na **Fundação Excalibur**.
Ele tem duas camadas: um portal de notícias público (**GNN News**) e um sistema interno escondido (**ORÁCULO**), que os jogadores descobrem durante a campanha.

Hospedado no GitHub Pages: https://santosfellipefernandes-stack.github.io/fundacao_excalibur/

---

## Como o site se conecta

```
index.html (GNN News)  ──link "Previsões"──▶  login.html  ──login──▶  oraculo.html (ORÁCULO)
```

- **GNN News** é o site de notícias "normal". O link discreto **Previsões** no menu leva ao login.
- **Login** valida o agente e guarda `currentAgent` e `currentAgentCode` no `localStorage` do navegador.
- **ORÁCULO** só abre se houver agente no `localStorage`; senão volta para o login.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html`, `styles.css`, `script.js` | Portal de notícias GNN News |
| `login.html`, `login.css`, `login.js` | Tela de acesso do ORÁCULO (lista de agentes e senhas fica em `login.js`) |
| `oraculo.html` | Estrutura do ORÁCULO: menu, painel, janelas (modais) |
| `oraculo.css` | Visual do ORÁCULO, inclusive ajustes para celular |
| `oraculo.js` | Dados e lógica do ORÁCULO (veja abaixo) |
| `assets/` | Imagens |

## Seções do ORÁCULO

Visão Geral (painel, estado da membrana, mapa global de incidentes, alertas, atividade recente) · Missões · Incidentes · Dossiês · Artefatos · Agentes · Relatórios · Arquivo Histórico · Restrito (bloqueado).

Todos os textos de menu e categorias são **de dentro do universo** (nada de termos "de fora" como "Campanha" ou "Mundo"), para manter a imersão.

## Onde mexer em `oraculo.js`

Os dados ficam em listas no topo do arquivo; a lógica vem depois.

| Lista | Conteúdo |
|---|---|
| `missions` | Operações (EXC-OP-xxxx), com equipe e agentes |
| `incidents` | Incidentes (EXC-INC-xxxx); `relatedMission` liga a uma operação |
| `dossiers` | Dossiês (EXC-DOS-xxxx) |
| `artifacts` | Evidências, relíquias e equipamentos (ART-xxxx) |
| `reports` | Relatórios de campo, análises e comunicados (REL-xxxx), com nível de sigilo |
| `history` | Arquivo Histórico (HIS-xxxx), por era |
| `agents` | Fichas dos agentes |
| `incidentCoords` | Latitude/longitude de cada incidente no mapa (`approx: true` = localização estimada) |

Regras que o código aplica sozinho:

- **Mapa:** mostra só incidentes **ativos** (status diferente de ENCERRADO, CONTIDO, ARQUIVADO, DESCARTADO).
- **Números do painel** são calculados a partir dos dados, então não precisam ser editados à mão:
  - *Incidentes ativos* = incidentes não encerrados
  - *Alertas ativos* = incidentes ativos ESCALONADOS + AGUARDANDO CLASSIFICAÇÃO
  - *Operações ativas* = missões não ARQUIVADAS (as classificadas contam)
  - *Agentes em campo* = agentes distintos nas missões ativas
- **Janela do incidente** mostra a equipe e os agentes da missão ligada em `relatedMission`.
- **Registros bloqueados** (`restricted: true`) aparecem tachados e não abrem.

### Estado da Membrana

Uma única linha controla a cor e o texto no painel:

```js
const membraneState = "ESTÁVEL";
```

Valores: `"ESTÁVEL"` (verde), `"ALERTA"` (âmbar), `"INSTÁVEL"` (laranja), `"CRÍTICO"` (vermelho pulsando).
Se mudar, lembre de revisar o relatório **REL-0011** (Revisão Trimestral da Membrana), que descreve o estado.

## Como publicar

O GitHub Pages publica o que estiver na branch `main`. Depois de um commit, o site atualiza em 1–2 minutos; use **Ctrl+F5** para ignorar o cache.

## Cuidados importantes (segurança)

Tudo roda no navegador do jogador. Isso significa que:

- O login é **cosmético**: quem abrir o código-fonte vê os agentes e senhas de `login.js`.
- **Nada secreto deve ficar no JavaScript ou no HTML.** Qualquer jogador curioso pode abrir "Exibir código-fonte" e ler.
- Lore que será revelada em sessões (origem da Fundação, Iluminatti etc.) **não está no site**; os registros correspondentes estão bloqueados e vazios.

Para revelar algo durante a campanha, adicione o conteúdo ao código só no momento da revelação.

## Celular

O ORÁCULO é utilizável em telas de celular: o menu vira uma faixa rolável, tabelas largas rolam dentro do painel e a página não rola para os lados.

## Tecnologias

HTML, CSS e JavaScript puros, sem build e sem dependências externas.
