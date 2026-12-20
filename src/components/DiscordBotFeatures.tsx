import { Bot, ChevronDown, FileCode2, RotateCw, Terminal } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { asset } from "@/lib/basePath";
import styles from "./DiscordBotFeatures.module.css";

const copy = {
  pl: {
    environments: "10 środowisk dla Twojego bota",
    fresh: "Nowe",
    nodemon: "Node.js z automatycznym przeładowaniem",
    title: "Zarządzaj serwerem bota z poziomu czatu",
    intro: "Połącz swojego asystenta AI z AlfaHost przez MCP, żeby sprawdzać logi, edytować pliki i restartować serwer bota.",
    examples: "Przykłady poleceń",
    logs: ["Diagnostyka", "Sprawdź ostatnie 50 linii konsoli i wyjaśnij, dlaczego bot się wyłącza."],
    files: ["Pliki bota", "Znajdź w kodzie komendę /help i zaproponuj krótszy opis."],
    restart: ["Restart serwera", "Zrestartuj serwer bota i sprawdź w logach, czy bot połączył się z Discordem."],
  },
  en: {
    environments: "10 environments for your bot",
    fresh: "New",
    nodemon: "Node.js with automatic reloads",
    title: "Manage your bot server from chat",
    intro: "Connect your AI assistant to AlfaHost via MCP to check logs, edit files and restart your bot server.",
    examples: "Example prompts",
    logs: ["Diagnostics", "Check the last 50 console lines and explain why the bot keeps stopping."],
    files: ["Bot files", "Find the /help command in the code and suggest a shorter description."],
    restart: ["Server restart", "Restart the bot server and check the logs to see if the bot connected to Discord."],
  },
  fr: {
    environments: "10 environnements pour votre bot",
    fresh: "Nouveautés",
    nodemon: "Node.js avec rechargement automatique",
    title: "Gérez le serveur de votre bot depuis le chat",
    intro: "Connectez votre assistant IA à AlfaHost via MCP pour consulter les journaux, modifier les fichiers et redémarrer le serveur de votre bot.",
    examples: "Exemples de requêtes",
    logs: ["Diagnostic", "Lis les 50 dernières lignes de la console et explique pourquoi le bot s’arrête."],
    files: ["Fichiers du bot", "Trouve la commande /help dans le code et propose une description plus courte."],
    restart: ["Redémarrage", "Redémarre le serveur du bot et vérifie dans les journaux si le bot s’est connecté à Discord."],
  },
  ru: {
    environments: "10 сред для запуска бота",
    fresh: "Новинки",
    nodemon: "Node.js с автоматической перезагрузкой",
    title: "Управляйте сервером бота прямо из чата",
    intro: "Подключите ИИ-ассистента к AlfaHost через MCP, чтобы читать логи, редактировать файлы и перезапускать сервер бота.",
    examples: "Примеры запросов",
    logs: ["Диагностика", "Проверь последние 50 строк консоли и объясни, почему бот останавливается."],
    files: ["Файлы бота", "Найди в коде команду /help и предложи более короткое описание."],
    restart: ["Перезапуск сервера", "Перезапусти сервер бота и проверь по логам, подключился ли бот к Discord."],
  },
  uk: {
    environments: "10 середовищ для запуску бота",
    fresh: "Новинки",
    nodemon: "Node.js з автоматичним перезавантаженням",
    title: "Керуйте сервером бота прямо з чату",
    intro: "Під’єднайте ШІ-асистента до AlfaHost через MCP, щоб переглядати журнали, редагувати файли й перезапускати сервер бота.",
    examples: "Приклади запитів",
    logs: ["Діагностика", "Перевір останні 50 рядків консолі й поясни, чому бот зупиняється."],
    files: ["Файли бота", "Знайди в коді команду /help і запропонуй коротший опис."],
    restart: ["Перезапуск сервера", "Перезапусти сервер бота й перевір у журналі, чи під’єднався бот до Discord."],
  },
} as const;

const examples = [["logs", Terminal], ["files", FileCode2], ["restart", RotateCw]] as const;

const runtimes = [
  ["nodejs", "Node.js"], ["python", "Python"], ["bun", "Bun"], ["denojs", "Deno"], ["nodemon", "Nodemon"],
  ["rust", "Rust", true], ["go", "Go", true], ["java", "Java", true], ["lua", "Lua", true], ["csharp", "C#", true],
] as const;

export default function DiscordBotFeatures({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <div className={`container ${styles.features}`}>
      <section>
        <div className={styles.heading}>
          <h2>{t.environments}</h2>
          <span>{t.fresh}</span>
        </div>
        <ul className={styles.languages}>
          {runtimes.map(([icon, name, fresh]) => (
            <li key={icon}>
              <span className={styles.logo} data-icon={icon} aria-hidden="true"
                style={{ backgroundImage: `url(${asset("/brands/devicon/" + icon + ".svg")})` }} />
              <strong>{name}</strong>
              {fresh && <span className={styles.dot}>{t.fresh}</span>}
            </li>
          ))}
        </ul>
        <p className={styles.notes}>Nodemon — {t.nodemon} · Lua (Luvit) · C# (.NET)</p>
      </section>
      <section className={styles.ai} id="discord-mcp">
        <div className={styles.label}><Bot size={23} aria-hidden="true" /> MCP</div>
        <h2>{t.title}</h2>
        <p>{t.intro}</p>
        <details>
          <summary>{t.examples}<ChevronDown size={16} aria-hidden="true" /></summary>
          <ul className={styles.examples}>
            {examples.map(([key, Icon]) => {
              const [label, prompt] = t[key];
              return (
                <li key={key}>
                  <strong><Icon size={17} aria-hidden="true" />{label}</strong>
                  <q lang={locale}>{prompt}</q>
                </li>
              );
            })}
          </ul>
        </details>
      </section>
    </div>
  );
}
