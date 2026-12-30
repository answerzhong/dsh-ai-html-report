# AI HTML Report

Turn a data report conclusion into an HTML report, web page, or dashboard inside DeepSeek Harness. This plugin only handles the conclusion → HTML step: no data analysis, knowledge base selection, PPT or illustration reports, or downloading analysis files.

## What it does

- **Generate HTML from a conclusion**: `html_report_generate` takes a data report conclusion (Markdown or plain text) and asks Axirow to generate an HTML page, appending the instruction and returning the conversation ID.
- **Report style selector**: a selector in the composer tool row picks the report style — Tech Blue (`styleTechBlue`), Academic Report (`styleAcademicReport`), Black Gold Business (`styleBlackGoldBusiness`), Data Dashboard (`styleDataDashboard`), Comic (`styleComic`), Ivory Business (`styleIvoryBusiness`), Cyberpunk (`styleCyberpunk`), or Default (Chinese UI shows 科技蓝风、学术报告风、黑金商务风、数据看板风、漫画风、象牙白商务风、赛博朋克风). The selected style is appended to the `html_report_generate` request sent to Axirow. When `dsh-ai-data-dashboard` is enabled, this standalone selector is not shown; the dashboard's single **看板** menu in the composer is the shared style control (its six styles, without Tech Blue) and syncs the selection to `html_report_generate`. The seven-style selector here remains available when this plugin is installed alone.
- **Wait for generation**: `html_report_poll` waits for the HTML generation message to finish.
- **Locate the HTML artifact**: `html_report_fetch_artifact` finds the generated HTML file from the generation conclusion and returns its artifact card and Axirow link.
- **Preview in DSH**: open the generated HTML in the sidebar from the artifact card; the plugin serves the same-origin preview.
- **Artifacts panel**: the panel opens with a tab bar — **Overview** first, then one tab per generated HTML report named from the page's `<title>` (falling back to a humanized file name). Clicking a report tab loads that HTML inline in the panel; Overview lists every artifact with Preview, an Axirow link, and Remove from list. When `dsh-ai-data-dashboard` is enabled, this panel is embedded as the **HTML Reports** source inside that plugin's **Dashboards** sidebar entry; when installed alone, this plugin keeps its own global “数据看板” entry in the left sidebar.
- **Request retries**: transient network errors and HTTP 408 / 425 / 429 / 5xx responses are retried up to 3 times for API, OAuth, artifact and preview requests; 401 and business errors are not retried.
- **Sign in once**: use Axirow OAuth login (or save a personal token) before generating.

This plugin does not run analysis, list knowledge bases, generate PPT or illustrated reports, or provide download links for analysis files.

## How to use

Give the plugin a conclusion and ask for HTML, for example:

- “Generate an HTML dashboard from this data report conclusion: …”
- “把上面这份经营分析结论做成一个数据看板”

If you only have a question and no conclusion yet, get the conclusion from your data analysis tool first, then use this plugin to turn it into HTML.

## Workflow

`html_report_generate` → `html_report_poll` → `html_report_fetch_artifact` → view or edit on Axirow (or preview the HTML in DSH).

## Sign in

Sign in from the plugin page in DSH; the browser authorization is saved automatically. When it expires, the plugin page prompts you to sign in again. You can also save a personal token and let the assistant call `html_report_set_token`. This plugin shares the Axirow login token with `dsh-ai-data-dashboard` and `dsh-ai-visual-data-report`: the default shared file is `~/.dsh/ai-shared/token`, and logging in or saving a token in any of the three syncs all three plugins. Legacy per-plugin token files are still read and the newest one is used for migration.

## Interface language

Follows the DSH interface language; Chinese and English are supported.

## Compatibility

This standalone plugin uses its own `html_report_*` tools, `data-report-html-standalone` skill, report-style selector, and panel, so it can be enabled together with `dsh-ai-data-dashboard` (which keeps the `html_dashboard_*` tools and `ai-data-dashboard` skill). When both are enabled, `dsh-ai-data-dashboard` keeps its two sidebar entries, **数据语义库** and **看板**; this plugin contributes its artifacts panel to the **HTML Reports** source inside **看板** through the shared `ai-dashboard.dashboards.html-report` slot and does not register a third sidebar entry. When `dsh-ai-data-dashboard` is absent, this plugin still registers its own standalone entry and main panel. Use this plugin when you only need the HTML report workflow; use `dsh-ai-data-dashboard` when you also need the semantic-library, knowledge-item, and data-connection tools.

## Installation

In DSH, install the plugin package (`.tgz`) from **Plugins → Add plugin**, or point it at a local directory; then enable it in the plugin list.
