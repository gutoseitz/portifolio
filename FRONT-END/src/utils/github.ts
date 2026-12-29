export type Commit = {
  id: string;
  message: string;
  repository: string;
  url: string;
  date: string;
};

type SearchResult = {
  items: {
    sha: string;
    html_url: string;
    commit: { message: string; author: { date: string } };
    repository: { name: string };
  }[];
};

const KEY = "github-commits";
const VALID_FOR = 10 * 60 * 1000;
const SEARCH =
  "https://api.github.com/search/commits?q=author:gutoseitz+merge:false&sort=author-date&order=desc&per_page=5";

function readCache(): Commit[] | undefined {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (saved && Date.now() - saved.time < VALID_FOR) return saved.commits;
  } catch {
    // Sem armazenamento, busca de novo.
  }
}

// O GitHub limita as buscas sem conta, por isso a resposta vale por 10 minutos.
export async function loadCommits(): Promise<Commit[]> {
  const cached = readCache();
  if (cached) return cached;

  const response = await fetch(SEARCH);
  if (!response.ok) throw new Error(`GitHub respondeu ${response.status}`);
  const { items }: SearchResult = await response.json();
  const commits = items.map((item) => ({
    id: item.sha,
    // Só a primeira linha, sem o prefixo do tipo (feat:, fix:...).
    message: item.commit.message
      .split("\n")[0]
      .replace(/^\w+(\([^)]*\))?!?:\s*/, "")
      .replace(/^./, (letter) => letter.toUpperCase()),
    repository: item.repository.name,
    url: item.html_url,
    date: item.commit.author.date,
  }));

  try {
    sessionStorage.setItem(KEY, JSON.stringify({ time: Date.now(), commits }));
  } catch {
    // Sem armazenamento, a próxima visita busca de novo.
  }
  return commits;
}

const relative = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });

export function timeAgo(date: string) {
  const minutes = Math.round((Date.parse(date) - Date.now()) / 60000);
  if (minutes > -60) return relative.format(Math.min(minutes, 0), "minute");
  if (minutes > -60 * 24)
    return relative.format(Math.round(minutes / 60), "hour");
  return relative.format(Math.round(minutes / 60 / 24), "day");
}
