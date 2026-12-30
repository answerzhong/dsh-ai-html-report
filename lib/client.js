window.__ModuleLoader__.load({ id: "dsh-ai-html-report", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
let react = require("react");
let react_jsx_runtime = require("react/jsx-runtime");

//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/settings.js
function useTabOrder() {
	const ref = (0, react.useRef)(null);
	(0, react.useLayoutEffect)(() => {
		const pane = ref.current?.closest("[role=tabpanel][id$=\"-settings-panel\"]");
		const nav = pane?.closest("[data-compact]")?.previousElementSibling;
		if (!nav?.matches("[data-tabs]")) return;
		const tabs = nav.querySelector("[role=tablist]");
		const settings = tabs?.querySelector("[role=tab][aria-controls$=\"-settings-panel\"]");
		if (!settings || settings.getAttribute("aria-controls") !== pane.id) return;
		nav.setAttribute("data-sdk-navigation", "");
		function key$2(e) {
			if (e.key !== "Home" && e.key !== "End") return;
			const all = Array.from(tabs.querySelectorAll("[role=tab]"));
			const target = e.key === "End" ? settings : all.find((el) => el !== settings);
			if (target) {
				e.preventDefault();
				e.stopPropagation();
				target.focus();
				target.click();
			}
		}
		tabs.addEventListener("keydown", key$2, true);
		return () => {
			tabs.removeEventListener("keydown", key$2, true);
			nav.removeAttribute("data-sdk-navigation");
		};
	}, []);
	return ref;
}
const settingsSkin = `
[data-sdk-navigation] [role=tab][aria-controls$="-settings-panel"]{order:1}
[data-sdk-settings]{--edge:light-dark(#e2e7eb,#3b4149);--muted:light-dark(#5e6875,#b4bec9);--brand:light-dark(#006e60,#78e0c8);--tint:light-dark(#e9f7f2,#173d36);--paper:light-dark(#fff,#21252b);--hover:light-dark(#f6f8fa,#30363e);display:grid;gap:16px;width:100%;max-width:640px;grid-template-columns:minmax(0,1fr);font-size:13px}
[data-sdk-settings] :is(section,[data-update-plugin]){margin:0!important;max-width:none!important;width:100%;box-sizing:border-box;border:1px solid var(--edge)!important;border-radius:15px!important;background:var(--paper)!important;padding:18px 20px!important;box-shadow:0 2px 4px #15253505;gap:12px!important}
[data-sdk-settings] section>div{padding:0!important;gap:10px!important}
[data-sdk-settings] section>div+div{margin-top:13px;align-items:flex-start!important;gap:16px!important}
[data-sdk-settings] section strong,[data-sdk-settings] [data-update-plugin]>strong{font-size:14px;font-weight:610}
[data-sdk-settings] [data-display-language]{order:2;background:transparent!important;color:var(--muted)!important}
[data-sdk-settings] [data-display-language]:hover{background:var(--hover)!important}
[data-sdk-settings] section [role=status]{font-size:12px;display:inline-flex;align-items:center;gap:6px;color:var(--muted);background:var(--hover);border-radius:16px;padding:3px 9px}
[data-sdk-settings] [data-connected=true] [role=status]{color:var(--brand)!important;background:var(--tint)}
[data-sdk-settings] [data-connected=true] [role=status]::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
[data-sdk-settings] section>div+div>div>div{font-size:13px!important;line-height:1.65;opacity:1!important;color:var(--muted)}
[data-sdk-settings] section button,[data-sdk-settings] section a,[data-sdk-settings] [data-action=check]{font-size:13px!important;padding:7px 13px!important;border-radius:9px!important;font-weight:550!important;align-self:center}
[data-sdk-settings] [data-connected=true] button,[data-sdk-settings] [data-action=check]{background:var(--paper)!important;border:1px solid var(--edge)!important;color:inherit!important}
[data-sdk-settings] [data-connected=true] button:hover,[data-sdk-settings] [data-action=check]:hover{background:var(--hover)!important}
[data-sdk-settings] .build{display:inline-block;font-size:12px;font-weight:500;background:var(--hover);color:var(--muted);border-radius:7px;padding:2px 7px;margin-left:4px}
[data-sdk-settings] .choices{display:grid;width:100%;gap:12px;border-block:1px solid var(--edge);padding:14px 0}
[data-sdk-settings] .choices label{cursor:pointer;justify-content:space-between;flex-wrap:nowrap!important;font-size:13px}
[data-sdk-settings] .choices input{order:1;flex:none;appearance:none;cursor:pointer;width:32px;height:19px;margin:0;padding:0;border:none;border-radius:15px;background:#98a2af;display:flex;align-items:center}
[data-sdk-settings] .choices input::after{content:"";height:15px;width:15px;background:white;border-radius:50%;box-shadow:0 1px 3px #15253530;margin-left:2px}
[data-sdk-settings] .choices input:checked{background:#078579}
[data-sdk-settings] .choices input:checked::after{transform:translateX(13px)}
[data-sdk-settings] .choices input:disabled{opacity:.45;cursor:not-allowed}
[data-sdk-settings] .choices label:has(:disabled){cursor:not-allowed;color:var(--muted)}
[data-sdk-settings] [data-update-plugin]>[role=status]{color:var(--muted);font-size:12px;overflow-wrap:anywhere}
[data-sdk-settings] [data-action=history]{margin-left:auto;color:var(--brand)!important;font-weight:500}
[data-sdk-settings] [data-action=history]+[data-action=check]{margin-inline-start:0!important}
@media(prefers-reduced-motion:no-preference){[data-sdk-settings] .choices input::after{transition:transform .14s ease-out}}
`;

//#endregion
//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/queue.js
const key$1 = Symbol.for("dsh.analysis.update.queue.v1");
const room = globalThis[key$1] ??= {
	tail: Promise.resolve(),
	views: 0,
	working: 0,
	last: Date.now()
};
const touch = () => {
	room.last = Date.now();
};
function visit(working = false) {
	const field = working ? "working" : "views";
	room[field]++;
	touch();
	return () => {
		room[field]--;
		touch();
	};
}
function idle(now = Date.now()) {
	return !room.working && (!room.views || document.hidden || !document.hasFocus()) && now - room.last >= 12e4;
}
function enqueue(fn) {
	const run = async () => {
		if (typeof navigator !== "undefined" && navigator.locks?.request) await navigator.locks.request("dsh-analysis-update", fn);
		else await fn();
	};
	const task = room.tail.then(run);
	room.tail = task.catch(() => {});
	return task;
}
function scheduler(check, tick) {
	if (typeof window === "undefined" || !window.addEventListener) return;
	const enter = () => {
		touch();
		if (!document.hidden) check(true);
	};
	const start = setTimeout(() => check(false), 6e4);
	const timer = setInterval(() => check(false), 36e5);
	const auto = setInterval(tick, 15e3);
	const inputs = [
		"keydown",
		"pointerdown",
		"wheel",
		"input",
		"pointermove"
	];
	for (const event of inputs) window.addEventListener(event, touch, {
		capture: true,
		passive: true
	});
	window.addEventListener("focus", enter);
	window.addEventListener("blur", touch);
	document.addEventListener("visibilitychange", enter);
	return () => {
		clearTimeout(start);
		clearInterval(timer);
		clearInterval(auto);
		for (const event of inputs) window.removeEventListener(event, touch, true);
		window.removeEventListener("focus", enter);
		window.removeEventListener("blur", touch);
		document.removeEventListener("visibilitychange", enter);
	};
}
const poolKey = Symbol.for("data-ai-platform.dsh.refresh.v1");
function subscribeUpdates(check, tick) {
	const pool = globalThis[poolKey] ??= { clients: /* @__PURE__ */ new Set() };
	const client = {
		check,
		tick
	};
	pool.clients.add(client);
	if (pool.clients.size === 1) pool.stop = scheduler((foreground) => {
		for (const c of pool.clients) c.check(foreground);
	}, () => {
		for (const c of pool.clients) c.tick();
	});
	return () => {
		if (pool.clients.delete(client) && !pool.clients.size) {
			pool.stop?.();
			delete pool.stop;
		}
	};
}

//#endregion
//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/notes.js
function release(list, version$1, lang) {
	if (!Array.isArray(list)) return;
	const n = list.find((n$1) => n$1?.version === version$1);
	if (!n || ![
		"routine",
		"feature",
		"important"
	].includes(n.level)) return;
	const text = n.text?.[lang] ?? n.text?.en;
	if (typeof text !== "string" || !text.trim() || text.length > 220 || /[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/.test(text)) return;
	return {
		text,
		level: n.level
	};
}
function chooseNotice(phase, level, autoInstall, failures) {
	if (phase === "restart" || phase === "refresh") return "restart";
	if (phase === "updating") return "progress";
	if (phase === "unknown" || phase === "failed") return !autoInstall || failures >= 3 ? "error" : "none";
	if (phase === "available" || phase === "manual") {
		if (level === "important") return "important";
		if (autoInstall && phase === "available") return "none";
		return level === "feature" ? "feature" : "normal";
	}
	return "none";
}

//#endregion
//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/ui-locale.js
const locales = {
	en: "English",
	zh: "简体中文",
	"zh-Hant": "繁體中文",
	ja: "日本語",
	ko: "한국어",
	es: "Español",
	fr: "Français",
	de: "Deutsch",
	pt: "Português",
	ru: "Русский",
	id: "Bahasa Indonesia",
	vi: "Tiếng Việt"
};
function supported(value) {
	return typeof value === "string" && Object.hasOwn(locales, value);
}
const vocabulary = Object.entries({
	en: "the and please compare show last days stocks prices price for with usage ranking top return returns charts chart analysis analyze of in over what how risk drawdown volatility trading volume daily trend",
	es: "muestra muéstrame compara dame analiza de las los el la del en una precio últimos días acciones rendimiento volatilidad gráfico gráficos uso diario modelos volumen caída rentabilidad tendencia solicitudes datos por favor",
	fr: "affiche affichez montrez montre moi comparez comparer analysez le les la des du cours derniers jours actions rendement volatilité graphique graphiques utilisation modèles volume baisse tendance de et sur pour données classement quotidien",
	de: "zeige zeig mir vergleiche analysiere der die das den von und mit letzten tage tagen aktien rendite kurs kurse volatilität nutzung volumen entwicklung modelle anfragen bitte für im verlauf",
	pt: "mostre exiba me comparar compare analise analisar os as dos das nos da do no em uma preço últimos dias ações retorno retornos volatilidade gráfico gráficos uso diário modelos volume queda rentabilidade tendência dados classificação solicitações por favor",
	id: "tampilkan bandingkan analisis tolong saya dan dengan untuk hari terakhir saham harga imbal hasil volatilitas volume penggunaan tolong tunjukkan bandingkan peringkat harian tren grafik selama permintaan berapa lihat dari",
	vi: "hiển thị so sánh phân tích cho tôi giá cổ phiếu trong ngày gần nhất vừa qua lợi nhuận biến động khối lượng sử dụng mô hình bảng xếp hạng của và xu hướng biểu đồ yêu cầu"
}).map(([lang, v]) => [lang, new Set(v.split(" "))]);

//#endregion
//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/registry.js
const key = Symbol.for("data-ai-platform.dsh.home.v1");
function registry(root = globalThis) {
	if (root[key]) return root[key];
	const members = /* @__PURE__ */ new Map(), listeners = /* @__PURE__ */ new Set();
	let revision = 0;
	const notify = () => {
		revision++;
		for (const listener of listeners) listener();
	};
	return root[key] = {
		subscribe(fn) {
			listeners.add(fn);
			return () => listeners.delete(fn);
		},
		snapshot: () => revision,
		members,
		add(item) {
			members.get(item.name)?.off();
			const registration = {
				...item,
				off: item.market.subscribe(notify)
			};
			members.set(item.name, registration);
			notify();
			return () => {
				if (members.get(item.name) !== registration) return;
				registration.off();
				members.delete(item.name);
				notify();
			};
		}
	};
}
const noticeRevision = 2;
function elect(members) {
	const rank = (entry) => entry.noticeRevision ?? 0;
	const ordered = [...members.values()];
	if (!ordered.some((entry, i) => i && rank(entry) > rank(ordered[i - 1]))) return;
	ordered.sort((a, b) => rank(b) - rank(a));
	members.clear();
	for (const entry of ordered) members.set(entry.name, entry);
}
function registerNotice(item, hub = registry()) {
	const unsubscribe = hub.subscribe(() => elect(hub.members));
	try {
		const leave = hub.add({
			...item,
			noticeRevision
		});
		return () => {
			unsubscribe();
			leave();
		};
	} catch (error) {
		unsubscribe();
		throw error;
	}
}
function locale(code) {
	const tag = String(code || "").replaceAll("_", "-").toLowerCase();
	if (/^zh-(tw|hk|mo|hant)(-|$)/.test(tag)) return "zh-Hant";
	const short = tag.split("-")[0];
	return supported(short) ? short : "en";
}
function rows(hub, lang, now = Date.now()) {
	const result = [];
	for (const item of hub.members.values()) {
		const s = item.market.get(), p = s.phase;
		if (!s.auto || !s.desktop) continue;
		const complete = p === "restart", fresh = ["local", "current"].includes(p);
		const version$1 = complete || fresh ? s.version : s.target;
		if (!version$1) continue;
		const note = release(s.notes, version$1, lang) ?? release(item.history, version$1, lang);
		if (fresh) {
			if (s.seen === version$1 || !s.saved || !["important", "feature"].includes(note?.level)) continue;
		} else if (complete) {
			if (s.dismiss === version$1) continue;
		} else {
			if (s.source !== "npm" || s.until > now) continue;
			if (![
				"available",
				"updating",
				"failed",
				"unknown"
			].includes(p)) continue;
			if ((p === "failed" || p === "unknown") && s.install && (s.failures || 0) < 3) continue;
		}
		const level = note?.level || "routine";
		const local = item.history?.find((n) => n.version === version$1);
		const example = fresh && local?.level === "important" ? local.example?.[lang] ?? local.example?.en : void 0;
		result.push({
			example: typeof example === "string" && example.trim() && example.length <= 500 ? example : void 0,
			...item,
			version: version$1,
			note: note?.text,
			level,
			phase: p,
			complete,
			fresh,
			percent: s.percent,
			prompt: p === "available" && level !== "routine" || fresh || complete && level !== "routine",
			id: item.name + "@" + version$1
		});
	}
	return result.sort((a, b) => Number(b.level === "important") - Number(a.level === "important") || a.name.localeCompare(b.name));
}
function canPrompt(list, storage, day$2) {
	try {
		return list.some((r) => r.prompt && !storage.getItem("dsh.sdk.shown." + r.id) && (r.level === "important" || storage.getItem("dsh.analysis.feature.day") !== day$2));
	} catch {
		return false;
	}
}
function viewed(list, storage, day$2) {
	try {
		storage.setItem("dsh.analysis.feature.day", day$2);
		for (const row$1 of list) storage.setItem("dsh.sdk.shown." + row$1.id, "1");
	} catch {}
}
async function installSelected(hub, items) {
	for (const item of items) {
		const current = hub.members.get(item.name);
		if (current !== void 0 && current.market === item.market && current.market.get().target === item.version && current.market.get().phase === "available") await current.market.update();
	}
}

//#endregion
//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/notice.json
var notice_default = {
	en: [
		"Plugin details",
		"Try now",
		"Shared changes"
	],
	zh: [
		"插件详情",
		"立即体验",
		"共同更新"
	],
	"zh-Hant": [
		"外掛程式詳情",
		"立即體驗",
		"共同更新"
	],
	ja: [
		"プラグインの詳細",
		"試してみる",
		"共通の変更"
	],
	ko: [
		"플러그인 세부 정보",
		"사용해 보기",
		"공통 변경 사항"
	],
	es: [
		"Ver complemento",
		"Probar ahora",
		"Cambios comunes"
	],
	fr: [
		"Voir le plugin",
		"Essayer",
		"Changements communs"
	],
	de: [
		"Plugin-Details",
		"Ausprobieren",
		"Gemeinsame Änderungen"
	],
	pt: [
		"Ver plugin",
		"Experimentar",
		"Alterações comuns"
	],
	ru: [
		"О плагине",
		"Попробовать",
		"Общие изменения"
	],
	id: [
		"Detail plugin",
		"Coba sekarang",
		"Perubahan bersama"
	],
	vi: [
		"Chi tiết tiện ích",
		"Dùng thử",
		"Thay đổi chung"
	]
};

//#endregion
//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/update-labels.json
var en$1 = {
	"version": "Plugin version",
	"latest": "Latest",
	"auto": "Check for updates",
	"check": "Check now",
	"checking": "Checking…",
	"available": "Update available",
	"update": "Update",
	"later": "Remind me in 3 days",
	"updating": "Installing…",
	"current": "Up to date",
	"held": "Not yet available",
	"missing": "Check in DSH Market",
	"failed": "Update failed",
	"unknown": "Check update status",
	"refresh": "Installed · Reload to apply",
	"reload": "Reload window",
	"restart": "Installed · Restart DSH",
	"save": "Save drafts before reloading. Reload now?",
	"cancel": "Cancel",
	"local": "Local install · Manage updates in DSH Market",
	"install": "Install when idle",
	"idleHint": "Installs when idle. We’ll let you know if a restart is needed.",
	"history": "Release notes",
	"feature": "What's new",
	"important": "Recommended update",
	"ok": "Got it",
	"hide": "Hide",
	"error": "Enabling automatic installation failed. Try again.",
	"localIntro": "View release notes and check for updates in plugin settings.",
	"busy": "A task is running. Try again when it finishes.",
	"waiting": "Market waiting period"
};
var update_labels_default = {
	en: en$1,
	zh: {
		"version": "插件版本",
		"latest": "最新版本",
		"auto": "自动检查更新",
		"check": "检查更新",
		"checking": "正在检查…",
		"available": "有新版本",
		"update": "立即更新",
		"later": "3 天后提醒",
		"updating": "正在更新…",
		"current": "已是最新",
		"held": "暂不可更新",
		"missing": "请在 DSH Market 查看",
		"failed": "更新失败",
		"unknown": "查询更新状态",
		"refresh": "已安装，刷新后生效",
		"reload": "刷新窗口",
		"restart": "已安装，请重启 DSH",
		"save": "刷新前请保存草稿。现在刷新窗口吗？",
		"cancel": "取消",
		"local": "本地安装 · 请在 DSH Market 管理更新",
		"install": "空闲时自动安装",
		"idleHint": "空闲时安装，需要重启时会提示。",
		"history": "更新记录",
		"feature": "新功能",
		"important": "建议更新",
		"ok": "知道了",
		"hide": "收起",
		"error": "未能保存更新偏好，请重试。",
		"localIntro": "现在可以在插件设置中查看更新记录、检查新版。",
		"busy": "任务进行中，请在结束后再更新。",
		"waiting": "Market 等待期内"
	},
	"zh-Hant": {
		"version": "外掛版本",
		"latest": "最新版本",
		"auto": "自動檢查更新",
		"check": "檢查更新",
		"checking": "檢查中…",
		"available": "有新版本",
		"update": "立即更新",
		"later": "3 天後提醒",
		"updating": "更新中…",
		"current": "已是最新",
		"held": "暫時無法更新",
		"missing": "請在 DSH Market 查看",
		"failed": "更新失敗",
		"unknown": "查詢更新狀態",
		"refresh": "已安裝，重新整理後生效",
		"reload": "重新整理視窗",
		"restart": "已安裝，請重新啟動 DSH",
		"save": "請先儲存草稿。現在重新整理視窗嗎？",
		"cancel": "取消",
		"local": "本機安裝 · 請在 DSH Market 管理更新",
		"install": "閒置時自動安裝",
		"idleHint": "閒置時安裝，需要重新啟動時會提示。",
		"history": "更新記錄",
		"feature": "新功能",
		"important": "建議更新",
		"ok": "知道了",
		"hide": "收合",
		"error": "無法儲存更新偏好，請重試。",
		"localIntro": "現在可在外掛設定查看更新記錄並檢查新版本。",
		"busy": "工作進行中，請在結束後再更新。",
		"waiting": "Market 等待期內"
	},
	ja: {
		"version": "プラグインのバージョン",
		"latest": "最新バージョン",
		"auto": "更新を自動確認",
		"check": "更新を確認",
		"checking": "確認中…",
		"available": "新しいバージョン",
		"update": "今すぐ更新",
		"later": "3日後に通知",
		"updating": "更新中…",
		"current": "最新です",
		"held": "現在は更新できません",
		"missing": "DSH Market で確認",
		"failed": "更新に失敗しました",
		"unknown": "更新状況を確認",
		"refresh": "インストール済み・再読み込みで反映",
		"reload": "再読み込み",
		"restart": "インストール済み・DSH を再起動してください",
		"save": "下書きを保存してください。再読み込みしますか？",
		"cancel": "キャンセル",
		"local": "ローカル版 · 更新は DSH Market で管理",
		"install": "アイドル時に自動インストール",
		"idleHint": "アイドル時にインストールし、再起動が必要な場合はお知らせします。",
		"history": "更新履歴",
		"feature": "新機能",
		"important": "更新を推奨",
		"ok": "了解",
		"hide": "閉じる",
		"error": "設定を保存できません。再試行してください。",
		"localIntro": "プラグイン設定から更新履歴と新しいバージョンを確認できます。",
		"busy": "タスクの完了後に更新してください。",
		"waiting": "Market での公開待ち"
	},
	ko: {
		"version": "플러그인 버전",
		"latest": "최신 버전",
		"auto": "자동 업데이트 확인",
		"check": "업데이트 확인",
		"checking": "확인 중…",
		"available": "새 버전",
		"update": "지금 업데이트",
		"later": "3일 후 알림",
		"updating": "업데이트 중…",
		"current": "최신 버전입니다",
		"held": "아직 업데이트할 수 없습니다",
		"missing": "DSH Market에서 확인",
		"failed": "업데이트 실패",
		"unknown": "업데이트 상태 확인",
		"refresh": "설치 완료 · 새로고침 후 적용",
		"reload": "창 새로고침",
		"restart": "설치 완료 · DSH를 다시 시작하세요",
		"save": "초안을 저장하세요. 지금 새로고침할까요?",
		"cancel": "취소",
		"local": "로컬 설치 · DSH Market에서 업데이트 관리",
		"install": "유휴 시 자동 설치",
		"idleHint": "유휴 상태에서 설치하고 재시작이 필요하면 알려드립니다.",
		"history": "업데이트 기록",
		"feature": "새 기능",
		"important": "업데이트 권장",
		"ok": "확인",
		"hide": "접기",
		"error": "설정을 저장할 수 없습니다. 다시 시도하세요.",
		"localIntro": "플러그인 설정에서 업데이트 기록과 새 버전을 확인하세요.",
		"busy": "작업이 끝나면 다시 업데이트하세요.",
		"waiting": "Market 대기 기간"
	},
	es: {
		"version": "Versión del complemento",
		"latest": "Última versión",
		"auto": "Buscar actualizaciones automáticamente",
		"check": "Buscar actualizaciones",
		"checking": "Buscando…",
		"available": "Nueva versión",
		"update": "Actualizar",
		"later": "Recordar en 3 días",
		"updating": "Actualizando…",
		"current": "Al día",
		"held": "Aún no disponible",
		"missing": "Consultar DSH Market",
		"failed": "Error al actualizar",
		"unknown": "Consultar estado",
		"refresh": "Instalada · Recarga para aplicar",
		"reload": "Recargar ventana",
		"restart": "Instalada · Reinicia DSH",
		"save": "Guarda los borradores. ¿Recargar ahora?",
		"cancel": "Cancelar",
		"local": "Instalación local · Gestiona las actualizaciones en DSH Market",
		"install": "Instalar en reposo",
		"idleHint": "Se instala en reposo. Te avisaremos si debes reiniciar.",
		"history": "Historial de cambios",
		"feature": "Novedades",
		"important": "Actualización recomendada",
		"ok": "Entendido",
		"hide": "Ocultar",
		"error": "No se guardaron los ajustes. Reintenta.",
		"localIntro": "Consulta el historial y busca actualizaciones en los ajustes del complemento.",
		"busy": "Actualiza cuando termine la tarea.",
		"waiting": "En espera en Market"
	},
	fr: {
		"version": "Version du module",
		"latest": "Dernière version",
		"auto": "Vérifier automatiquement",
		"check": "Vérifier les mises à jour",
		"checking": "Vérification…",
		"available": "Nouvelle version",
		"update": "Mettre à jour",
		"later": "Rappel dans 3 jours",
		"updating": "Mise à jour…",
		"current": "À jour",
		"held": "Pas encore disponible",
		"missing": "Voir DSH Market",
		"failed": "Échec de la mise à jour",
		"unknown": "Vérifier le statut",
		"refresh": "Installée · Rechargez pour appliquer",
		"reload": "Recharger la fenêtre",
		"restart": "Installée · Redémarrez DSH",
		"save": "Enregistrez vos brouillons. Recharger maintenant ?",
		"cancel": "Annuler",
		"local": "Installation locale · Gérez les mises à jour dans DSH Market",
		"install": "Installer pendant l’inactivité",
		"idleHint": "Installation au repos. Un message indique si un redémarrage est nécessaire.",
		"history": "Historique",
		"feature": "Nouveautés",
		"important": "Mise à jour recommandée",
		"ok": "Compris",
		"hide": "Masquer",
		"error": "Échec de l’enregistrement. Réessayez.",
		"localIntro": "Consultez l’historique et recherchez les mises à jour dans les réglages du module.",
		"busy": "Réessayez une fois la tâche terminée.",
		"waiting": "En attente sur Market"
	},
	de: {
		"version": "Plugin-Version",
		"latest": "Neueste Version",
		"auto": "Automatisch prüfen",
		"check": "Nach Updates suchen",
		"checking": "Prüfung läuft…",
		"available": "Update verfügbar",
		"update": "Aktualisieren",
		"later": "In 3 Tagen erinnern",
		"updating": "Aktualisierung läuft…",
		"current": "Aktuell",
		"held": "Noch nicht verfügbar",
		"missing": "In DSH Market prüfen",
		"failed": "Update fehlgeschlagen",
		"unknown": "Status prüfen",
		"refresh": "Installiert · Neu laden zum Anwenden",
		"reload": "Fenster neu laden",
		"restart": "Installiert · DSH neu starten",
		"save": "Bitte Entwürfe speichern. Jetzt neu laden?",
		"cancel": "Abbrechen",
		"local": "Lokal installiert · Updates in DSH Market verwalten",
		"install": "Bei Inaktivität installieren",
		"idleHint": "Installation im Leerlauf. Bei Bedarf erscheint ein Hinweis zum Neustart.",
		"history": "Versionsverlauf",
		"feature": "Neuigkeiten",
		"important": "Update empfohlen",
		"ok": "Verstanden",
		"hide": "Ausblenden",
		"error": "Speichern fehlgeschlagen. Erneut versuchen.",
		"localIntro": "Versionsverlauf und Updates findest du in den Plugin-Einstellungen.",
		"busy": "Nach Abschluss der Aufgabe erneut versuchen.",
		"waiting": "Market-Wartezeit"
	},
	pt: {
		"version": "Versão do plugin",
		"latest": "Última versão",
		"auto": "Verificar automaticamente",
		"check": "Buscar atualizações",
		"checking": "Verificando…",
		"available": "Nova versão",
		"update": "Atualizar",
		"later": "Lembrar em 3 dias",
		"updating": "Atualizando…",
		"current": "Em dia",
		"held": "Ainda indisponível",
		"missing": "Consultar DSH Market",
		"failed": "Falha na atualização",
		"unknown": "Verificar status",
		"refresh": "Instalada · Recarregue para aplicar",
		"reload": "Recarregar janela",
		"restart": "Instalada · Reinicie o DSH",
		"save": "Salve os rascunhos. Recarregar agora?",
		"cancel": "Cancelar",
		"local": "Instalação local · Gerencie atualizações no DSH Market",
		"install": "Instalar quando ocioso",
		"idleHint": "Instala quando ocioso. Avisaremos se for preciso reiniciar.",
		"history": "Histórico",
		"feature": "Novidades",
		"important": "Atualização recomendada",
		"ok": "Entendi",
		"hide": "Ocultar",
		"error": "Falha ao salvar. Tente novamente.",
		"localIntro": "Veja o histórico e procure atualizações nas configurações do plugin.",
		"busy": "Atualize após a conclusão da tarefa.",
		"waiting": "Em espera no Market"
	},
	ru: {
		"version": "Версия плагина",
		"latest": "Последняя версия",
		"auto": "Проверять автоматически",
		"check": "Проверить обновления",
		"checking": "Проверка…",
		"available": "Есть обновление",
		"update": "Обновить",
		"later": "Напомнить через 3 дня",
		"updating": "Обновление…",
		"current": "Версия актуальна",
		"held": "Пока недоступно",
		"missing": "Проверить в DSH Market",
		"failed": "Ошибка обновления",
		"unknown": "Проверить статус",
		"refresh": "Установлено · Обновите окно",
		"reload": "Обновить окно",
		"restart": "Установлено · Перезапустите DSH",
		"save": "Сохраните черновики. Обновить окно?",
		"cancel": "Отмена",
		"local": "Локальная установка · Обновления в DSH Market",
		"install": "Устанавливать во время простоя",
		"idleHint": "Установка во время простоя. Сообщим, если потребуется перезапуск.",
		"history": "История версий",
		"feature": "Что нового",
		"important": "Рекомендуем обновить",
		"ok": "Понятно",
		"hide": "Скрыть",
		"error": "Не удалось сохранить настройки. Повторите попытку.",
		"localIntro": "История версий и проверка обновлений доступны в настройках плагина.",
		"busy": "Обновите после завершения задачи.",
		"waiting": "Ожидание в Market"
	},
	id: {
		"version": "Versi plugin",
		"latest": "Versi terbaru",
		"auto": "Periksa otomatis",
		"check": "Periksa pembaruan",
		"checking": "Memeriksa…",
		"available": "Versi baru",
		"update": "Perbarui",
		"later": "Ingatkan 3 hari lagi",
		"updating": "Memperbarui…",
		"current": "Sudah terbaru",
		"held": "Belum tersedia",
		"missing": "Periksa di DSH Market",
		"failed": "Pembaruan gagal",
		"unknown": "Periksa status",
		"refresh": "Terpasang · Muat ulang untuk menerapkan",
		"reload": "Muat ulang jendela",
		"restart": "Terpasang · Mulai ulang DSH",
		"save": "Simpan draf dahulu. Muat ulang sekarang?",
		"cancel": "Batal",
		"local": "Instalasi lokal · Kelola pembaruan di DSH Market",
		"install": "Instal saat tidak aktif",
		"idleHint": "Diinstal saat tidak aktif. Anda akan diberi tahu jika perlu memulai ulang.",
		"history": "Riwayat versi",
		"feature": "Fitur baru",
		"important": "Pembaruan disarankan",
		"ok": "Mengerti",
		"hide": "Tutup",
		"error": "Gagal menyimpan. Coba lagi.",
		"localIntro": "Lihat riwayat dan periksa pembaruan di pengaturan plugin.",
		"busy": "Perbarui setelah tugas selesai.",
		"waiting": "Menunggu di Market"
	},
	vi: {
		"version": "Phiên bản tiện ích",
		"latest": "Mới nhất",
		"auto": "Tự động kiểm tra",
		"check": "Kiểm tra cập nhật",
		"checking": "Đang kiểm tra…",
		"available": "Có phiên bản mới",
		"update": "Cập nhật",
		"later": "Nhắc sau 3 ngày",
		"updating": "Đang cập nhật…",
		"current": "Đã là bản mới nhất",
		"held": "Chưa thể cập nhật",
		"missing": "Kiểm tra trên DSH Market",
		"failed": "Cập nhật thất bại",
		"unknown": "Kiểm tra trạng thái",
		"refresh": "Đã cài · Tải lại để áp dụng",
		"reload": "Tải lại cửa sổ",
		"restart": "Đã cài · Khởi động lại DSH",
		"save": "Hãy lưu bản nháp. Tải lại ngay?",
		"cancel": "Hủy",
		"local": "Cài đặt cục bộ · Quản lý cập nhật trong DSH Market",
		"install": "Cài khi không hoạt động",
		"idleHint": "Cài khi rảnh. Bạn sẽ được báo nếu cần khởi động lại.",
		"history": "Lịch sử cập nhật",
		"feature": "Tính năng mới",
		"important": "Nên cập nhật",
		"ok": "Đã hiểu",
		"hide": "Thu gọn",
		"error": "Không lưu được. Hãy thử lại.",
		"localIntro": "Xem lịch sử và kiểm tra cập nhật trong cài đặt tiện ích.",
		"busy": "Hãy cập nhật khi tác vụ kết thúc.",
		"waiting": "Đang chờ trên Market"
	}
};

//#endregion
//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/home.json
var home_default = {
	en: [
		"Plugin updates",
		"Update all",
		"Installed",
		"Restart DSH to apply",
		"Details",
		"Language",
		"Close",
		"Updated",
		"See what changed in plugin settings.",
		"Auto"
	],
	zh: [
		"插件更新",
		"全部更新",
		"已安装",
		"重启 DSH 后生效",
		"更新详情",
		"语言",
		"关闭",
		"已更新",
		"可在插件设置中查看更新记录。",
		"自动"
	],
	"zh-Hant": [
		"外掛更新",
		"全部更新",
		"已安裝",
		"重新啟動 DSH 後生效",
		"更新詳情",
		"語言",
		"關閉",
		"已更新",
		"可在外掛設定中查看更新紀錄。",
		"自動"
	],
	ja: [
		"プラグインの更新",
		"すべて更新",
		"インストール済み",
		"DSH の再起動後に反映",
		"詳細",
		"言語",
		"閉じる",
		"更新済み",
		"プラグイン設定で更新履歴を確認できます。",
		"自動"
	],
	ko: [
		"플러그인 업데이트",
		"모두 업데이트",
		"설치됨",
		"DSH를 다시 시작하면 적용됩니다",
		"상세 정보",
		"언어",
		"닫기",
		"업데이트됨",
		"플러그인 설정에서 변경 내역을 확인하세요.",
		"자동"
	],
	es: [
		"Actualizaciones",
		"Actualizar todo",
		"Instalado",
		"Reinicia DSH para aplicar",
		"Detalles",
		"Idioma",
		"Cerrar",
		"Actualizado",
		"Consulta el historial en los ajustes del complemento.",
		"Automático"
	],
	fr: [
		"Mises à jour",
		"Tout mettre à jour",
		"Installé",
		"Redémarrez DSH pour appliquer",
		"Détails",
		"Langue",
		"Fermer",
		"Mis à jour",
		"Consultez l’historique dans les réglages du module.",
		"Automatique"
	],
	de: [
		"Plugin-Updates",
		"Alle aktualisieren",
		"Installiert",
		"DSH neu starten, um Änderungen anzuwenden",
		"Details",
		"Sprache",
		"Schließen",
		"Aktualisiert",
		"Der Verlauf steht in den Plugin-Einstellungen.",
		"Automatisch"
	],
	pt: [
		"Atualizações",
		"Atualizar tudo",
		"Instalado",
		"Reinicie o DSH para aplicar",
		"Detalhes",
		"Idioma",
		"Fechar",
		"Atualizado",
		"Veja o histórico nas configurações do plugin.",
		"Automático"
	],
	ru: [
		"Обновления плагинов",
		"Обновить все",
		"Установлено",
		"Перезапустите DSH для применения",
		"Подробнее",
		"Язык",
		"Закрыть",
		"Обновлено",
		"История доступна в настройках плагина.",
		"Авто"
	],
	id: [
		"Pembaruan plugin",
		"Perbarui semua",
		"Terpasang",
		"Mulai ulang DSH untuk menerapkan",
		"Detail",
		"Bahasa",
		"Tutup",
		"Diperbarui",
		"Lihat riwayat di pengaturan plugin.",
		"Otomatis"
	],
	vi: [
		"Cập nhật tiện ích",
		"Cập nhật tất cả",
		"Đã cài đặt",
		"Khởi động lại DSH để áp dụng",
		"Chi tiết",
		"Ngôn ngữ",
		"Đóng",
		"Đã cập nhật",
		"Xem lịch sử trong phần cài đặt tiện ích.",
		"Tự động"
	]
};

//#endregion
//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/skin.js
var skin_default = `
.dsh-sdk-notice {
 --fg:light-dark(#18222d,#f0f5fa);--sub:light-dark(#566474,#bdc8d3);--paper:light-dark(white,#20242b);--edge:light-dark(#e4e9ed,#3c434d);--ink:light-dark(#006c60,#71e1c7);--tint:light-dark(#eaf7f3,#193d38);--hover:light-dark(#f1f4f5,#303842);color:var(--fg);
}
.dsh-sdk-notice,.dsh-sdk-notice *{box-sizing:border-box;font:13px/1.46 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;letter-spacing:normal;text-align:left}
.dsh-sdk-notice button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:6px 9px;border-radius:8px;color:inherit;background:transparent;border:0;font-weight:500;text-align:center}
.dsh-sdk-notice button:hover{background:var(--hover)}
.dsh-sdk-notice button:focus-visible{outline:2px solid var(--ink)}
.dsh-sdk-notice svg,.dsh-sdk-notice img{flex:none}
.dsh-sdk-notice .entry{padding:4px 8px;white-space:nowrap;border-radius:20px;font-weight:550;color:var(--ink);background:var(--tint)}
.dsh-sdk-notice .entry:hover,.dsh-sdk-notice .entry[aria-expanded=true]{box-shadow:inset 0 0 0 1px #11867633;background:var(--tint)}
.dsh-sdk-notice .num{font-size:11px;font-weight:650;min-width:16px;text-align:center;background:var(--ink);color:var(--paper);border-radius:12px}
.dsh-sdk-notice.panel{position:fixed;inset:auto;margin:0;padding:0;background:var(--paper);border:1px solid var(--edge);border-radius:15px;box-shadow:0 9px 32px #142b4214,0 2px 6px #142b420d;overflow:auto;overscroll-behavior:contain;z-index:99999}
.dsh-sdk-notice.panel:popover-open{display:flex;flex-direction:column}
.dsh-sdk-notice :is(.top,.bottom){display:flex;align-items:center;gap:8px;flex:none}
.dsh-sdk-notice .top{padding:9px 10px 4px 17px}
.dsh-sdk-notice .top strong{font-weight:630;font-size:14px}
.dsh-sdk-notice .total{font-size:11px;line-height:18px;min-width:18px;text-align:center;border-radius:6px;background:var(--hover);color:var(--sub)}
.dsh-sdk-notice button.close{margin-left:auto;padding:6px;color:var(--sub)}
.dsh-sdk-notice .list{overflow:auto;min-height:40px;padding:0 8px 6px}
.dsh-sdk-notice .identity{display:grid;width:100%;align-items:center;justify-content:initial;text-align:left;grid-template-columns:24px minmax(0,1fr) auto auto 12px;gap:9px;padding:9px 8px}
.dsh-sdk-notice .identity img{width:24px;height:24px;border-radius:7px}
.dsh-sdk-notice .identity b{font-size:13px;font-weight:550;overflow-wrap:anywhere;line-height:1.35}
.dsh-sdk-notice .identity>svg{color:var(--sub);width:12px}
.dsh-sdk-notice .ver{color:var(--sub);font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}
.dsh-sdk-notice .badge{display:inline-flex;color:var(--ink);gap:3px;align-items:center;font-size:12px;font-weight:520;max-width:90px;overflow-wrap:anywhere}
.dsh-sdk-notice .badge:is([data-phase=failed],[data-phase=unknown]){color:light-dark(#a54e09,#ffc681)}
.dsh-sdk-notice[data-single=false] .identity[aria-expanded=true]{background:var(--hover)}
.dsh-sdk-notice progress{display:block;margin:0 auto 6px;width:94%;accent-color:var(--ink);height:5px}
.dsh-sdk-notice :is(.detail,.shared,.notice-status){color:var(--sub);font-size:12px;line-height:1.55;overflow-wrap:anywhere}
.dsh-sdk-notice .detail{margin:5px 9px 8px 41px}
.dsh-sdk-notice :is(.shared,.notice-status){margin:4px 8px;padding:9px 12px;background:var(--hover);border-radius:9px}
.dsh-sdk-notice .shared strong{margin-right:8px;font-weight:600;font-size:12px;color:var(--fg)}
.dsh-sdk-notice .shared small{display:block;margin-block:3px;font-size:11px}
.dsh-sdk-notice .notice-status{margin:1px 15px 8px;color:var(--ink);background:var(--tint);flex:none}
.dsh-sdk-notice .go{font-size:12px;color:var(--ink);padding:3px 0;margin-right:12px}
.dsh-sdk-notice .go:hover{background:none;text-decoration:underline}
.dsh-sdk-notice .bottom{border-top:1px solid var(--edge);justify-content:space-between;padding:8px 12px 9px 9px}
.dsh-sdk-notice .minor{color:var(--sub);font-size:12px}
.dsh-sdk-notice .main{color:var(--ink);background:var(--tint);font-weight:570;padding:6px 13px;font-size:12px}
.dsh-sdk-notice .main[data-primary=true]{background:var(--ink);color:var(--paper)}
.dsh-sdk-notice .main:hover{filter:brightness(.94)}
.dsh-sdk-notice.panel[data-single=true] .top{position:absolute;z-index:1;right:4px;top:3px;padding:4px}
.dsh-sdk-notice.panel[data-single=true] .list{padding-top:5px}
.dsh-sdk-notice.panel[data-single=true] .identity{grid-template-columns:34px auto 1fr;padding-right:32px;gap:3px 10px}
.dsh-sdk-notice.panel[data-single=true] img{grid-row:span 2;width:34px;height:34px;border-radius:10px}
.dsh-sdk-notice.panel[data-single=true] b{grid-column:2/-1;font-size:14px;font-weight:600}
.dsh-sdk-notice.panel[data-single=true] .badge{max-width:none}
.dsh-sdk-notice.panel[data-single=true] .detail{margin:0 10px 6px 52px}
.dsh-sdk-notice.panel.compact[data-single=false] .identity{padding-block:5px}
.dsh-sdk-notice.panel.compact .top{padding-block:5px 1px}
.dsh-sdk-notice.panel.compact .bottom{padding-block:6px}
.dsh-sdk-notice.panel[data-single=true] button.identity:hover{background:transparent}
.dsh-sdk-notice.panel[data-single=true] button.identity:hover b{color:var(--ink)}
.dsh-sdk-notice.panel.compact .shared{padding:6px 10px}
@media(prefers-reduced-motion:no-preference){
.dsh-sdk-notice.panel:popover-open,.dsh-sdk-notice :is(.detail,.shared){animation:dsh-sdk-enter .16s ease-out}
@keyframes dsh-sdk-enter{from{opacity:0;translate:0 4px}to{opacity:1;translate:0 0}}
}
`;

//#endregion
//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/home.tsx
function day$1() {
	return (/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE");
}
const icon = (d) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
	width: "15",
	height: "15",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.8,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": "true",
	children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d })
});
const ok = icon("m4 12 5 5L20 6");
const stars = icon("M10 3Q11 11 19 12Q11 13 10 21Q9 13 1 12Q9 11 10 3M19 2v6m-3-3h6");
const idleSubscribe = () => () => {};
const emptyInput = () => false;
function Home({ item, service, input, useInput, navigation }) {
	const language = (0, react.useSyncExternalStore)(service?.subscribe ? (fn) => service.subscribe(fn) : idleSubscribe, () => {
		const snapshot = service?.getSnapshot?.();
		return typeof snapshot === "string" ? snapshot : snapshot?.active ?? service?.getLocale?.() ?? document.documentElement.lang;
	});
	const hub = registry();
	(0, react.useSyncExternalStore)(hub.subscribe, hub.snapshot, hub.snapshot);
	(0, react.useEffect)(() => {
		item.market.enter();
	}, [item]);
	if (hub.members.values().next().value?.market !== item.market) return null;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Center, {
		hub,
		hostLanguage: language,
		navigation,
		input,
		useInput: useInput ?? emptyInput
	});
}
function Center({ hub, hostLanguage, navigation, input, useInput }) {
	const empty = useInput((s) => s.draft === "" && !s.attachmentIds?.length);
	const [open, setOpen] = (0, react.useState)(false), [expanded, expand] = (0, react.useState)("");
	const details = expanded === "*";
	const [paused, pause] = (0, react.useState)(false), [busy, setBusy] = (0, react.useState)(false);
	const [now, clock] = (0, react.useState)(() => Date.now());
	const anchor = (0, react.useRef)(null), panel = (0, react.useRef)(null), typing = (0, react.useRef)(false), handled = (0, react.useRef)(false);
	const lang = locale(hostLanguage);
	const l = update_labels_default[lang], [title, all, installed, restart, more, , close, updated, fallback] = home_default[lang];
	const [view, tryNow, common] = notice_default[lang];
	const items = rows(hub, lang, now), count = items.length;
	const key$2 = items.map((r) => r.id + r.phase + r.level).join(",");
	const pending = items.filter((r) => r.phase === "available"), finished = items.some((r) => r.complete);
	const progress = busy || items.some((r) => r.phase === "updating");
	const retry = items.filter((r) => ["failed", "unknown"].includes(r.phase));
	const hide = () => {
		handled.current = true;
		setOpen(false);
		expand("");
		pause(false);
	};
	(0, react.useEffect)(() => {
		const input$1 = (e) => {
			if (e.target.closest?.("textarea,input,[contenteditable=true]")) {
				typing.current = true;
				hide();
			}
		};
		const outside = (e) => {
			if (!panel.current?.contains(e.target) && !anchor.current?.contains(e.target)) hide();
		};
		const escape = (e) => {
			if (e.key === "Escape" && panel.current) {
				hide();
				anchor.current?.focus();
			}
		};
		const visible = () => {
			if (document.hidden) hide();
		};
		document.addEventListener("input", input$1, true);
		document.addEventListener("pointerdown", outside, true);
		document.addEventListener("keydown", escape, true);
		document.addEventListener("visibilitychange", visible);
		const timer = setInterval(() => clock(Date.now()), 6e4);
		return () => {
			clearInterval(timer);
			document.removeEventListener("input", input$1, true);
			document.removeEventListener("pointerdown", outside, true);
			document.removeEventListener("keydown", escape, true);
			document.removeEventListener("visibilitychange", visible);
		};
	}, []);
	(0, react.useEffect)(() => {
		if (!count) {
			setOpen(false);
			return;
		}
		if (open) {
			try {
				viewed(items, localStorage, day$1());
			} catch {}
			return;
		}
		if (handled.current || typing.current) return;
		const id$3 = setTimeout(() => {
			if (document.hidden || handled.current || typing.current) return;
			try {
				if (canPrompt(items, localStorage, day$1())) {
					handled.current = true;
					setOpen(true);
				}
			} catch {}
		}, 2e3);
		return () => clearTimeout(id$3);
	}, [key$2, open]);
	(0, react.useEffect)(() => {
		if (!open || paused || progress || expanded) return;
		const id$3 = setTimeout(hide, 8e3);
		return () => clearTimeout(id$3);
	}, [
		open,
		paused,
		progress,
		expanded,
		key$2
	]);
	(0, react.useLayoutEffect)(() => {
		const el = panel.current, button$1 = anchor.current;
		if (!el || !button$1 || !open) return;
		function place() {
			const r = button$1.getBoundingClientRect();
			const side = innerWidth - r.right + 188 >= 346 && r.right > 640;
			el.style.width = side ? Math.min(count === 1 ? 340 : 384, innerWidth - r.right + 188) + "px" : "min(376px,calc(100vw - 24px))";
			el.classList.toggle("compact", count >= 4 || r.top - (side ? 9 : 79) < 309);
			const w = el.offsetWidth;
			el.style.left = Math.max(12, Math.min(innerWidth - w - 12, side ? Math.max(r.right - w, r.right - 205) : r.right - w)) + "px";
			const gap = side || r.top < 340 ? 10 : 64;
			el.style.bottom = innerHeight - r.top + gap + "px";
			el.style.maxHeight = Math.max(100, r.top - gap - 14) + "px";
		}
		el.showPopover?.();
		place();
		const observer = new ResizeObserver(place);
		observer.observe(button$1);
		window.addEventListener("resize", place);
		return () => {
			observer.disconnect();
			window.removeEventListener("resize", place);
			el.hidePopover?.();
		};
	}, [open, count]);
	(0, react.useLayoutEffect)(() => {
		const list = panel.current?.querySelector(".list");
		if (!open || !list) return;
		if (!expanded || expanded === "*") list.scrollTop = 0;
		else list.querySelector(".identity[aria-expanded=true]")?.parentElement?.scrollIntoView({ block: "nearest" });
	}, [expanded, open]);
	if (!count) return null;
	async function act() {
		if (progress) {
			hide();
			return;
		}
		if (pending.length) {
			setBusy(true);
			try {
				await installSelected(hub, pending);
			} finally {
				setBusy(false);
			}
			return;
		}
		if (retry.length) {
			for (const r of retry) await r.market.check(true);
			return;
		}
		hide();
		for (const r of items) {
			if (r.complete) r.market.dismiss();
			if (r.fresh) r.market.introduced();
		}
	}
	const caption = progress ? l.updating : finished && !pending.length ? installed : title;
	const action = progress ? l.hide : pending.length > 1 ? all : pending.length ? l.update : retry.length ? l.check : l.ok;
	const single = count === 1;
	const blocked = items.some((r) => r.phase === "available" && r.market.get().blocked);
	const groups = /* @__PURE__ */ new Map();
	for (const r of items) {
		const text = r.note || fallback;
		const group = groups.get(text) ?? [];
		group.push(r.label);
		groups.set(text, group);
	}
	const link$1 = (r) => navigation?.openBundle && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "go",
		onClick: () => {
			navigation.openBundle(r.name);
			hide();
		},
		children: [view, " ↗"]
	});
	const display = items.map((r) => {
		const text = r.note || fallback, shared = details && groups.get(text).length > 1;
		const shown = details && !shared || expanded === r.id;
		const done = r.fresh || r.complete;
		const status = r.fresh ? updated : r.complete ? installed : r.phase === "updating" ? l.updating + (r.percent == null ? "" : " " + r.percent + "%") : r.phase === "failed" ? l.failed : r.phase === "unknown" ? l.unknown : l.available;
		const identity = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
				src: r.icon,
				alt: ""
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: r.label }),
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: "ver",
				children: ["v", r.version]
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: "badge",
				"data-phase": r.phase,
				title: status,
				"aria-label": status,
				children: [done ? ok : null, !done || single ? status : null]
			})
		] });
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: "item",
			"data-sdk-package": r.name,
			children: [
				single ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					className: "identity",
					type: "button",
					"aria-expanded": details,
					onClick: () => expand(details ? "" : "*"),
					children: identity
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "identity",
					"aria-expanded": shown,
					onClick: () => expand(shown && !details ? "" : r.id),
					children: [identity, icon(shown ? "m6 15 6-6 6 6" : "m9 6 6 6-6 6")]
				}),
				r.phase === "updating" && r.percent != null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("progress", {
					max: "100",
					value: r.percent
				}),
				(shown || r.level === "important" && !shared) && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "detail",
					children: [
						!shared && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: text }),
						shown && r.phase === "available" && r.market.get().install && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: l.install }),
						shown && link$1(r),
						r.example && empty && input?.captureInsertion && input?.insertText && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							className: "go",
							type: "button",
							onClick: () => {
								if (input.insertText(r.example, input.captureInsertion())) {
									hide();
									r.market.introduced();
								}
							},
							children: [tryNow, " →"]
						})
					]
				})
			]
		}, r.id);
	});
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		className: "dsh-sdk-notice",
		lang,
		"data-sdk-home": "v1",
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: skin_default }),
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				ref: anchor,
				className: "entry",
				"aria-label": caption + " " + count,
				"aria-expanded": open,
				onClick: () => {
					if (open) hide();
					else {
						handled.current = true;
						setOpen(true);
					}
				},
				children: [
					finished ? ok : stars,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "caption",
						children: caption
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "num",
						children: count
					})
				]
			}),
			open && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: panel,
				popover: "manual",
				className: "dsh-sdk-notice panel",
				lang,
				"data-single": single,
				role: "dialog",
				"aria-label": title,
				onMouseEnter: () => pause(true),
				onMouseLeave: () => pause(!!panel.current?.contains(document.activeElement)),
				onFocus: () => pause(true),
				onBlur: (e) => {
					if (!e.currentTarget.contains(e.relatedTarget)) pause(false);
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "top",
						children: [!single && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: title }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "total",
							children: count
						})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							className: "close",
							type: "button",
							"aria-label": close,
							onClick: hide,
							children: icon("M6 6l12 12M18 6 6 18")
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "list",
						children: [details && [...groups].map(([s, names]) => names.length > 1 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "shared",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: common }),
								names.length < count && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: names.join(" · ") }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: s })
							]
						}, s)), display]
					}),
					(blocked || finished) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "notice-status",
						role: "status",
						children: blocked ? l.busy : restart
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "bottom",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "minor",
							"aria-expanded": details,
							onClick: () => expand(details ? "" : "*"),
							children: [details ? l.hide : more, icon(details ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6")]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "main",
							"data-primary": !!pending.length && !progress,
							onClick: act,
							children: action
						})]
					})
				]
			})
		]
	});
}

//#endregion
//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/market.js
const options = {
	credentials: "same-origin",
	mode: "same-origin",
	redirect: "error",
	cache: "no-store"
};
function waiting(x) {
	return x?.staleTarget === true || x?.failureCode === "PROFILE_RELEASE_BLOCKED" || /latest release is held|当前最新版仍在等待期|release-age wait|eligible update target changed/i.test(x?.message ?? x?.error ?? "");
}
async function desktopOffer(x, newer$1) {
	const held = {
		...x,
		updateAvailable: false
	};
	const r = await fetch("/dsh-market/updates", {
		...options,
		signal: AbortSignal.timeout(1e4)
	});
	if (r.status === 404) return x;
	if (!r.ok) throw Error("market status");
	const info = (await r.json()).updates?.[x.name];
	if (info?.kind === "npm" && info.current === x.installedVersion && info.heldUpdate?.latest === x.latestVersion) held.waiting = true;
	if (!x.updateAvailable || !info || info.kind !== "npm" || info.current !== x.installedVersion || info.profileBlocked || info.updateAvailable !== true || (info.compatibleVersion ?? info.latest) !== x.latestVersion) return held;
	if (info.compatibleVersion) return x;
	const v = info.eligibleVersion;
	if (!v) return info.heldUpdate ? held : x;
	if (!newer$1(v, x.installedVersion) || newer$1(v, x.latestVersion)) return held;
	if (v === x.latestVersion) return x;
	return {
		...x,
		latestVersion: v,
		pin: v
	};
}
async function installEligible(name$1, eligibleVersion) {
	const r = await fetch("/dsh-market/update", {
		...options,
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			name: name$1,
			eligibleVersion
		}),
		signal: AbortSignal.timeout(12e4)
	});
	const result = await r.json();
	if (waiting(result)) return { held: true };
	if (!r.ok || result.ok !== true || result.cancelled || result.stale) return { failed: true };
	return {
		live: result.activation?.[name$1]?.state === "live",
		restartRequired: result.activation?.[name$1]?.state === "restart",
		refreshRequired: result.needsRefresh === true
	};
}

//#endregion
//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/updates.js
const schema = "dsh-market/update-api/v1";
const base = "/dsh-market/api/v1/";
const day = 864e5;
const stable = (v) => typeof v === "string" && /^\d{1,9}\.\d{1,9}\.\d{1,9}$/.test(v);
function newer(a, b) {
	if (!stable(a) || !stable(b)) return false;
	const right = b.split(".").map(Number);
	for (const [i, x] of a.split(".").map(Number).entries()) if (x !== right[i]) return x > right[i];
	return false;
}
function read(key$2) {
	try {
		return JSON.parse(localStorage.getItem(key$2) || "null");
	} catch {
		return null;
	}
}
function write(key$2, value) {
	try {
		localStorage.setItem(key$2, JSON.stringify(value));
	} catch {}
}
async function request(path, body) {
	const r = await fetch(base + path, {
		method: body ? "POST" : "GET",
		credentials: "same-origin",
		mode: "same-origin",
		redirect: "error",
		cache: "no-store",
		signal: AbortSignal.timeout(body ? 2e4 : 1e4),
		...body ? {
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body)
		} : {}
	});
	if (!r.ok) {
		const detail = await r.json().catch(() => null);
		if (body && waiting(detail?.failure ?? detail)) return { held: true };
		throw Error("market");
	}
	const data = await r.json();
	if (data.schema !== schema) throw Error("schema");
	return data;
}
function createUpdater(name$1, build, local) {
	const key$2 = "dsh.update.v1." + name$1;
	let state = {
		phase: "idle",
		version: build,
		auto: read(key$2 + ".auto") !== false,
		until: 0
	};
	const listeners = /* @__PURE__ */ new Set();
	let active = false, next = 0, cache = "", opKey = "", pending;
	function set(part) {
		state = {
			...state,
			...part
		};
		listeners.forEach((f) => f());
	}
	let last = 0, disposed = false, queued = false, after = 0, initialized;
	function idleEnabled(p, source = state.source, desktop = state.desktop) {
		return desktop === true && source === "npm" && (p?.check ?? state.auto) === true && !!p && (p.install === void 0 || p.install === true);
	}
	function restore(p) {
		prefs = p;
		set({
			auto: p.check ?? state.auto,
			install: idleEnabled(p),
			seen: p.seen,
			dismiss: p.dismiss,
			saved: true
		});
	}
	function init() {
		return initialized ??= local ? local({}).then((r) => restore(r.prefs)).catch(() => {
			initialized = void 0;
		}) : Promise.resolve();
	}
	async function save(patch) {
		if (!local) return;
		try {
			restore((await local({ patch })).prefs);
		} catch {
			set({
				install: false,
				saved: false
			});
		}
	}
	let prefs = {};
	function valid(x) {
		return x?.name === name$1 && ["npm", "linked"].includes(x.source) && stable(x.installedVersion) && typeof x.updateAvailable === "boolean" && (x.latestVersion === null || stable(x.latestVersion));
	}
	async function discover() {
		const c = await request("capabilities");
		if (!c.features?.check || c.endpoints?.updates !== base + "updates") throw Error("unsupported");
		const profile = key$2 + "." + c.profile;
		cache = profile + "." + build + ".cache";
		opKey = profile + ".operation";
		return c;
	}
	async function lookup(manual, desktop) {
		const x = (await request("updates?name=" + encodeURIComponent(name$1) + (manual ? "&force=1" : ""))).package;
		if (!valid(x)) throw Error("unsupported source");
		if (desktop && x.source === "npm" && newer(x.latestVersion, x.installedVersion)) return desktopOffer(x, newer);
		return x;
	}
	let activated;
	function live(version$1) {
		return build === version$1 || activated === version$1 || registry().members.get(name$1)?.version === version$1;
	}
	function hold() {
		last = Date.now();
		next = last + 36e5;
		write(cache, null);
		set({
			phase: "held",
			waiting: true,
			percent: void 0,
			blocked: false,
			background: false
		});
	}
	async function installed(version$1, outcome, desktop) {
		if (desktop && !outcome?.restartRequired && !live(version$1) && registry().members.has(name$1)) await new Promise((resolve) => {
			const done = () => {
				clearTimeout(timer);
				off();
				resolve();
			};
			const timer = setTimeout(done, 3500);
			const off = registry().subscribe(() => {
				if (live(version$1)) done();
			});
		});
		const phase = outcome?.restartRequired ? "restart" : live(version$1) ? "current" : outcome?.refreshRequired ? "refresh" : outcome?.live ? "current" : desktop ? "restart" : "refresh";
		if (phase === "current") activated = version$1;
		set({
			phase,
			version: version$1,
			target: version$1,
			percent: void 0,
			background: false
		});
	}
	function show(x, c, time) {
		next = time + (x.latestVersion && newer(x.latestVersion, x.installedVersion) && !x.updateAvailable ? 36e5 : day);
		const version$1 = x.installedVersion, target = x.latestVersion || void 0;
		const can = c.features.update && c.features.progress && c.endpoints.operations === base + "operations";
		const phase = newer(version$1, build) && !live(version$1) ? c.runtime === "desktop" ? "restart" : "refresh" : x.source === "linked" ? target && newer(target, version$1) && x.updateAvailable ? "manual" : "local" : !target ? "missing" : newer(target, version$1) ? x.updateAvailable && can ? "available" : "held" : "current";
		const until = prefs.later === target ? prefs.until : read(key$2 + ".later." + target);
		after = prefs.retry === target ? prefs.after || 0 : 0;
		if (local && target && ["available", "manual"].includes(phase) && !release(state.notes, target, "en")) local({ notes: true }).then((r) => {
			if (state.target === target) set({ notes: r.notes });
		}).catch(() => {});
		set({
			version: version$1,
			target,
			blocked: false,
			waiting: x.waiting === true,
			source: x.source,
			install: state.saved === true && idleEnabled(prefs, x.source, c.runtime === "desktop"),
			desktop: c.runtime === "desktop",
			failures: prefs.retry === target ? prefs.failures : 0,
			phase,
			until: typeof until === "number" ? until : 0,
			percent: void 0
		});
	}
	async function follow(record) {
		const { id: id$3, before, target } = record;
		for (let i = 0; i < 120; i++) {
			await new Promise((resolve) => setTimeout(resolve, i < 10 ? 850 : 2500));
			const data = await request("operations?operationId=" + encodeURIComponent(id$3));
			const o = data.operation ?? data;
			if (o.operationId !== id$3 || o.packageName !== name$1 || o.kind !== "update") throw Error("wrong operation");
			if ([
				"queued",
				"running",
				"verifying"
			].includes(o.state)) {
				const n = o.progress?.percent;
				set({ percent: Number.isFinite(n) ? Math.min(99, Math.max(0, Math.round(n))) : void 0 });
				continue;
			}
			pending = null;
			write(opKey, null);
			write(cache, null);
			next = 0;
			if (o.state === "failed" && waiting(o.failure)) {
				hold();
				return;
			}
			if (o.state !== "succeeded" || o.beforeVersion !== before || !newer(o.installedVersion, before) || newer(target, o.installedVersion)) {
				set({ phase: "failed" });
				return;
			}
			await installed(o.installedVersion, o.outcome, record.desktop);
			return;
		}
		throw Error("pending");
	}
	async function check(manual = false, foreground = false) {
		if (local) await init();
		if (state.phase === "restart" && live(state.version)) set({ phase: "current" });
		if (!manual && state.phase === "held" && Date.now() < next) return;
		const interval = local ? foreground ? 9e5 : 36e5 : day;
		if (active || state.phase === "restart" || !manual && (!state.auto || Date.now() < next && (!local || Date.now() - last < interval))) return;
		active = true;
		if (manual || state.phase === "idle") set({ phase: "checking" });
		try {
			const c = await discover();
			const record = pending || read(opKey);
			if (record?.id && record.boot === c.bootId && record.build === build && Date.now() - record.at < 6e5) {
				pending = record;
				set({
					blocked: false,
					phase: "updating",
					desktop: c.runtime === "desktop",
					source: "npm",
					target: record.target
				});
				await follow(record);
				return;
			}
			pending = null;
			const saved = read(cache), now = Date.now();
			if (!manual && saved?.at <= now && now - saved.at < interval && valid(saved.value) && saved.value.installedVersion === build) {
				last = saved.at;
				show(saved.value, c, saved.at);
				return;
			}
			const value = await lookup(manual, c.runtime === "desktop");
			last = now;
			write(cache, {
				at: now,
				value
			});
			show(value, c, now);
		} catch {
			last = Date.now();
			next = last + 9e5;
			set({
				phase: pending ? "unknown" : "missing",
				blocked: false
			});
		} finally {
			active = false;
		}
	}
	async function update(background = false) {
		if (active || state.phase !== "available" || disposed) return;
		active = true;
		const before = state.version, target = state.target;
		set({
			blocked: false,
			phase: "updating",
			percent: void 0,
			background
		});
		let sent = false;
		try {
			const c = await discover(), x = await lookup(true, c.runtime === "desktop");
			write(cache, {
				at: Date.now(),
				value: x
			});
			if (!c.features.update || !c.features.progress || c.endpoints.operations !== base + "operations" || x.source !== "npm" || background && c.runtime !== "desktop" || !x.updateAvailable || x.installedVersion !== before || x.latestVersion !== target || !target || !newer(target, before)) {
				show(x, c, Date.now());
				return;
			}
			if (!background && local && (await local({})).busy) {
				set({
					phase: "available",
					blocked: true
				});
				return;
			}
			if (background && !await ready()) {
				set({
					phase: "available",
					background: false
				});
				return;
			}
			if (disposed) return;
			sent = true;
			if (x.pin && x.pin === target) {
				const result = await installEligible(name$1, target);
				write(cache, null);
				next = 0;
				if (result.held) {
					hold();
					return;
				}
				if (result.failed) {
					set({ phase: "failed" });
					return;
				}
				const actual = await lookup(true, false);
				if (actual.installedVersion !== target || actual.source !== "npm") {
					set({ phase: "unknown" });
					return;
				}
				await installed(target, result, true);
				return;
			}
			const r = await request("updates", { packageName: name$1 });
			if (r.held) {
				hold();
				return;
			}
			const id$3 = r.operation?.operationId ?? r.operationId;
			if (typeof id$3 !== "string" || !id$3) throw Error("missing id");
			pending = {
				id: id$3,
				before,
				target,
				build,
				boot: c.bootId,
				desktop: c.runtime === "desktop",
				at: Date.now()
			};
			write(opKey, pending);
			write(cache, null);
			await follow(pending);
		} catch {
			set({ phase: sent ? "unknown" : "failed" });
			next = 0;
		} finally {
			if (local && target) {
				if (["failed", "unknown"].includes(state.phase)) {
					const failures = Math.min(4, (state.failures || 0) + 1);
					after = Date.now() + [
						0,
						15,
						60,
						360,
						1440
					][failures] * 6e4;
					set({ failures });
					await save({ retry: target });
				} else if ([
					"current",
					"restart",
					"refresh"
				].includes(state.phase)) await save({
					retry: target,
					clear: true
				});
			}
			active = false;
		}
	}
	function eligible() {
		return !disposed && state.auto && state.saved && state.install && state.source === "npm" && state.desktop && state.until <= Date.now() && after <= Date.now() && idle();
	}
	async function ready() {
		if (!eligible() || !local) return false;
		const { prefs: p, busy } = await local({});
		return !busy && idleEnabled(p) && eligible();
	}
	function tick() {
		if (active || queued || !eligible() || ![
			"available",
			"failed",
			"unknown"
		].includes(state.phase)) return;
		queued = true;
		enqueue(async () => {
			if (!await ready()) return;
			if (state.phase !== "available") await check(true);
			if (eligible() && state.phase === "available") await update(true);
		}).catch(() => {
			after = Date.now() + 9e5;
		}).finally(() => {
			queued = false;
		});
	}
	return {
		start() {
			disposed = false;
			const stop = subscribeUpdates((foreground) => void check(false, foreground), tick);
			return () => {
				disposed = true;
				stop?.();
			};
		},
		enter: () => check(false, true),
		optIn: (install) => save({
			install,
			...install ? { check: true } : {}
		}),
		introduced: () => save({ seen: build }),
		dismiss: () => save({ dismiss: state.version }),
		check,
		update: () => {
			const target = state.target;
			return enqueue(async () => {
				if (target === state.target) await update(false);
			});
		},
		get: () => state,
		subscribe: (fn) => {
			listeners.add(fn);
			return () => {
				listeners.delete(fn);
			};
		},
		later() {
			const until = Date.now() + 3 * day;
			write(key$2 + ".later." + state.target, until);
			set({ until });
			save({ later: state.target });
		},
		toggle(auto) {
			write(key$2 + ".auto", auto);
			set({
				auto,
				...!auto ? { install: false } : {}
			});
			save({ check: auto });
			if (auto) check();
		}
	};
}

//#endregion
//#region node_modules/@data-ai-platform/dsh-plugin-sdk/src/client.tsx
function createPluginUpdates({ name: name$1, version: version$1, history, useDisplay = (meta, _key, supplied) => supplied ?? { lang: locale(meta.uiLang) }, transport = void 0, label, icon: icon$1 }) {
	const market = createUpdater(name$1, version$1, transport ?? (async (data) => {
		const r = await fetch("/api/" + name$1 + "/cloud", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				action: "maintenance",
				...data
			}),
			signal: AbortSignal.timeout(8e3)
		});
		if (!r.ok) throw Error("settings");
		return r.json();
	}));
	const item = {
		name: name$1,
		version: version$1,
		history,
		market,
		label,
		icon: icon$1
	};
	function startUpdates$1() {
		const stop = market.start(), leave = registerNotice(item);
		return () => {
			leave();
			stop();
		};
	}
	function registerHome$1(ctx) {
		const slot = "conversation.hero.options";
		ctx.slots.inject(slot, () => ctx.slots.register({
			name: slot,
			id: name$1 + "/updates"
		}, (props) => {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Home, {
				item,
				service: ctx.locale,
				input: props.inputActions,
				useInput: props.useInput,
				navigation: ctx.get?.("pluginNavigation")
			});
		}));
	}
	function usePluginView$1(working = false) {
		(0, react.useEffect)(() => {
			const leave = visit(working);
			market.enter();
			return leave;
		}, [working]);
	}
	function claim() {
		const key$2 = "dsh.analysis.feature.day", day$2 = (/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE");
		try {
			if (localStorage.getItem(key$2) === day$2) return false;
			localStorage.setItem(key$2, day$2);
			return true;
		} catch {
			return false;
		}
	}
	const line = {
		display: "flex",
		gap: "6px 12px",
		alignItems: "center",
		flexWrap: "wrap",
		fontSize: 13,
		lineHeight: 1.6
	};
	const button$1 = {
		border: 0,
		padding: "3px 0",
		background: "transparent",
		font: "inherit",
		cursor: "pointer",
		color: "inherit"
	};
	function tone(important) {
		const hue = important ? "#d78a19" : "#0b9a90";
		return {
			...line,
			gap: "6px 10px",
			marginTop: 14,
			padding: "11px 14px",
			background: hue + "0e",
			border: "1px solid " + hue + "30",
			borderRadius: 12
		};
	}
	const pill = {
		...button$1,
		fontWeight: 600,
		padding: "5px 12px",
		borderRadius: 20,
		background: "light-dark(#006b63,#83e5d4)",
		color: "light-dark(white,#07352f)"
	};
	function Mark({ kind }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
			width: "19",
			height: "19",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: kind === "important" || kind === "error" ? "light-dark(#955514,#ffca80)" : "light-dark(#007970,#6de3cd)",
			strokeWidth: "1.8",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			"aria-hidden": "true",
			style: { flexShrink: 0 },
			children: kind === "feature" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M10 3 Q11 11 19 12 Q11 13 10 21 Q9 13 1 12 Q9 11 10 3 M19 2v6m-3-3h6" }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9.5"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: kind === "restart" ? "m7 12 3 3 7-7" : kind === "important" || kind === "error" ? "M12 7v6m0 3v.2" : kind === "progress" ? "M12 6v6l4 2" : "M12 17V7m-4 4 4-4 4 4" })] })
		});
	}
	function Version$1({ t, settings = false }) {
		const s = (0, react.useSyncExternalStore)(market.subscribe, market.get, market.get);
		const [confirm, setConfirm] = (0, react.useState)(false);
		const [now, tick] = (0, react.useState)(() => Date.now());
		const l = update_labels_default[t.lang] || en$1;
		const p = s.phase;
		const [expanded, expand] = (0, react.useState)(false);
		const [intro, introduce] = (0, react.useState)(false);
		const note = release(s.notes, s.target || "", t.lang) ?? release(history, s.target || "", t.lang);
		const current = release(history, version$1, t.lang);
		const kind = chooseNotice(p, note?.level, s.install === true && s.desktop === true, s.failures || 0);
		(0, react.useEffect)(() => {
			market.enter();
			const timer = setInterval(() => tick(Date.now()), 6e4);
			return () => clearInterval(timer);
		}, []);
		(0, react.useEffect)(() => {
			if (settings || !s.saved || s.seen === version$1 || !s.auto || current?.level !== "feature" || !["current", "local"].includes(p)) return;
			const id$3 = setTimeout(() => {
				if (document.hidden || !claim()) return;
				introduce(true);
				market.introduced();
			}, 1200);
			return () => clearTimeout(id$3);
		}, [
			settings,
			s.saved,
			s.seen,
			s.auto,
			p,
			current?.level
		]);
		if (!settings && kind === "none" && intro && ["current", "local"].includes(p)) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			style: tone(false),
			"data-feature": version$1,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Mark, { kind: "feature" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
					style: { color: "light-dark(#006f66,#6de3cd)" },
					children: l.feature
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					style: { flex: "1 1 240px" },
					children: p === "local" ? l.localIntro : current?.text
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					style: button$1,
					type: "button",
					onClick: () => introduce(false),
					children: l.ok
				})
			]
		});
		if (!settings && (kind === "none" || kind === "restart" && s.dismiss === s.version || (p === "available" || p === "manual") && (!s.auto || s.until > now))) return null;
		const status = {
			idle: "",
			local: l.local,
			manual: l.available,
			current: l.current,
			held: s.waiting ? l.waiting : l.held,
			checking: l.checking,
			available: note?.level === "important" ? l.important : note?.level === "feature" ? l.feature : l.available,
			missing: l.missing,
			updating: l.updating + (s.percent == null ? "" : " " + s.percent + "%"),
			failed: l.failed,
			unknown: l.unknown,
			refresh: l.refresh,
			restart: l.restart
		}[p];
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			"data-notice": kind,
			"data-update-plugin": name$1,
			"data-build": version$1,
			"data-update-phase": p,
			style: !settings ? tone(kind === "important" || kind === "error") : {
				...line,
				marginTop: 10,
				padding: settings ? "12px 16px" : "6px 0",
				border: settings ? "1px solid #8e99ac42" : void 0,
				maxWidth: settings ? 560 : void 0,
				borderTop: "1px solid #8e99ac42",
				borderRadius: settings ? 14 : 0
			},
			children: [
				settings && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", { children: [
					l.version,
					" ",
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "build",
						children: ["v", s.version]
					})
				] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "choices",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							style: {
								...line,
								gap: 6
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: s.auto,
								onChange: (e) => market.toggle(e.target.checked),
								style: { accentColor: "#078579" }
							}), l.auto]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							style: {
								...line,
								gap: 6
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "checkbox",
								"data-action": "auto-install",
								style: { accentColor: "#078579" },
								disabled: !s.saved || s.source !== "npm" || !s.desktop || p === "updating",
								checked: !!s.install,
								onChange: (e) => market.optIn(e.target.checked)
							}), l.install]
						}),
						(s.saved === false || s.source !== "linked") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", {
							style: {
								opacity: .72,
								flexBasis: "100%"
							},
							children: s.saved === false ? l.error : l.idleHint
						})
					]
				})] }),
				!settings && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Mark, { kind }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					role: "status",
					style: {
						opacity: .95,
						fontWeight: settings ? 500 : 600,
						flex: settings ? void 0 : "1 1 155px",
						color: kind === "important" ? "light-dark(#955514,#ffca80)" : void 0
					},
					children: [
						s.blocked ? l.busy : status,
						!settings && p === "restart" ? " · v" + s.version : "",
						s.target && s.target !== s.version && [
							"available",
							"held",
							"manual"
						].includes(p) ? (settings ? " · v" : " v") + s.target : ""
					]
				}),
				!settings && kind === "restart" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					style: pill,
					onClick: () => market.dismiss(),
					children: l.ok
				}),
				note && ["important", "feature"].includes(kind) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					"data-level": kind,
					style: {
						flexBasis: "100%",
						order: settings ? 0 : 1,
						paddingInlineStart: settings ? 0 : 29,
						opacity: .78,
						overflowWrap: "anywhere"
					},
					children: note.text
				}),
				p === "manual" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: l.local }),
				(p === "available" || p === "manual") && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [p === "available" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					"data-action": "update",
					style: !settings ? pill : {
						...button$1,
						color: "light-dark(#006f66,#6de3cd)",
						fontWeight: 600
					},
					onClick: market.update,
					children: l.update
				}), !settings && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					"data-action": "later",
					style: {
						...button$1,
						opacity: .8,
						padding: "5px 3px"
					},
					onClick: market.later,
					children: l.later
				})] }),
				p === "refresh" && (confirm ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: l.save }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						"data-action": "reload",
						style: button$1,
						onClick: () => window.location.reload(),
						children: l.reload
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						style: button$1,
						"aria-label": l.cancel,
						onClick: () => setConfirm(false),
						children: "×"
					})
				] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					"data-action": "refresh",
					style: button$1,
					onClick: () => setConfirm(true),
					children: l.reload
				})),
				settings && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					"data-action": "history",
					"aria-expanded": expanded,
					style: button$1,
					onClick: () => expand(!expanded),
					children: expanded ? l.hide : l.history
				}),
				(settings || p === "failed" || p === "unknown") && ![
					"updating",
					"checking",
					"restart",
					"refresh"
				].includes(p) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					"data-action": "check",
					type: "button",
					style: {
						...button$1,
						marginInlineStart: "auto",
						fontWeight: 600
					},
					onClick: () => market.check(true),
					children: l.check
				}),
				settings && expanded && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						flexBasis: "100%",
						borderTop: "1px solid #8e99ac30",
						paddingTop: 6
					},
					children: history.map((n) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							display: "grid",
							gridTemplateColumns: "5.4em minmax(0,1fr)",
							gap: 6,
							paddingBlock: 6
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", {
							style: { fontVariantNumeric: "tabular-nums" },
							children: ["v", n.version]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: { opacity: .85 },
							children: n.text[t.lang] || n.text.en
						})]
					}, n.version))
				})
			]
		});
	}
	function Preferences$1({ Account, t }) {
		usePluginView$1();
		const display = useDisplay({ uiLang: t.lang }, name$1 + "/settings", t);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			ref: useTabOrder(),
			"data-sdk-settings": name$1,
			lang: display.lang,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: settingsSkin }),
				Account && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Account, { t: display }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Version$1, {
					t: display,
					settings: true
				})
			]
		});
	}
	return {
		startUpdates: startUpdates$1,
		registerHome: registerHome$1,
		usePluginView: usePluginView$1,
		useAnalysisView: usePluginView$1,
		Version: Version$1,
		Preferences: Preferences$1
	};
}

//#endregion
//#region package.json
var version = "1.1.15";

//#endregion
//#region release-notes.json
var release_notes_default = [{
	"version": "1.1.15",
	"level": "feature",
	"text": {
		"en": "Review plugin updates together in new chats. Updates wait while an HTML report is being generated.",
		"zh": "新会话可集中查看插件更新。生成 HTML 报告时，更新会等待任务完成。",
		"zh-Hant": "新對話可集中查看外掛更新。產生 HTML 報告時，更新會等候任務完成。",
		"ja": "新しいチャットで各プラグインの更新をまとめて確認できます。HTML レポートの生成中は更新を待機します。",
		"ko": "새 대화에서 플러그인 업데이트를 한눈에 확인하세요. HTML 보고서 생성 중에는 업데이트가 대기합니다.",
		"es": "Consulta las actualizaciones en un solo lugar al iniciar un chat. Se aplazan mientras se genera un informe HTML.",
		"fr": "Retrouvez les mises à jour dans chaque nouvelle discussion. Elles attendent la fin de la génération du rapport HTML.",
		"de": "Neue Chats zeigen alle Plugin-Updates zusammen an. Updates warten, bis der HTML-Bericht erstellt ist.",
		"pt": "Consulte as atualizações em conjunto nas novas conversas. Elas aguardam a geração do relatório HTML.",
		"ru": "В новом чате видны обновления всех плагинов. Они ждут завершения создания HTML-отчёта.",
		"id": "Lihat semua pembaruan plugin di obrolan baru. Pembaruan menunggu hingga laporan HTML selesai dibuat.",
		"vi": "Xem các bản cập nhật trong cuộc trò chuyện mới. Quá trình cập nhật sẽ chờ báo cáo HTML được tạo xong."
	}
}];

//#endregion
//#region src/fragment.ts
/**
* Axirow插件的共享契约层：Node 端、浏览器端、测试三方共用的纯函数。
* 本插件只负责把数据报告结论生成 HTML。
* 这里不 import 任何 Node 内置模块，保证浏览器沙箱可直接打包。
*/
/**
* 环境域名：默认生产域名 https://axirow.ai，构建时可通过 DOMERY_BASE_URL 注入（tsdown define）。
*/
const DOMERY_BASE_URL = "https://axirow.ai".replace(/\/+$/, "");
const TOKEN_PAGE_URL = `${DOMERY_BASE_URL}/skills-token`;
const PLATFORM_URL_PREFIX = `${DOMERY_BASE_URL}/ai-chat?conversation=`;
function asRecord(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value) ? value : {};
}
function asString(value) {
	if (typeof value === "string") return value.trim();
	if (typeof value === "number" || typeof value === "boolean") return String(value);
	return "";
}
function isHtmlArtifactType(value) {
	return value === "html";
}
function domeryMetaFrom(meta) {
	const root = asRecord(meta);
	const kind = asString(root.kind);
	if (kind === "domery-token") return {
		kind,
		tokenFile: asString(root.tokenFile),
		hasToken: root.hasToken === true
	};
	if (kind === "domery-oauth") return {
		kind,
		status: [
			"pending",
			"authorized",
			"failed",
			"expired",
			"none"
		].includes(root.status) ? root.status : "none",
		authorizeUrl: asString(root.authorizeUrl),
		message: asString(root.message),
		detail: asString(root.detail),
		source: asString(root.source)
	};
	if (kind === "domery-artifact-request") {
		if (!isHtmlArtifactType(root.artifactType)) return void 0;
		return {
			kind,
			artifactType: "html",
			conversationId: asString(root.conversationId),
			messageId: asString(root.messageId),
			platformUrl: asString(root.platformUrl),
			followup: root.followup === true
		};
	}
	if (kind === "domery-artifact") {
		if (!isHtmlArtifactType(root.artifactType)) return void 0;
		return {
			kind,
			artifactType: "html",
			fileName: asString(root.fileName),
			sourcePath: asString(root.sourcePath),
			conversationId: asString(root.conversationId),
			platformUrl: asString(root.platformUrl),
			message: asString(root.message),
			source: asString(root.source)
		};
	}
	if (kind === "domery-poll") return {
		kind,
		conversationId: asString(root.conversationId),
		platformUrl: asString(root.platformUrl),
		status: [
			"complete",
			"pending",
			"timeout",
			"error"
		].includes(root.status) ? root.status : "error",
		content: asString(root.content),
		attempts: typeof root.attempts === "number" ? root.attempts : 0,
		waitedMs: typeof root.waitedMs === "number" ? root.waitedMs : 0,
		message: asString(root.message)
	};
	if (kind === "domery-error") return {
		kind,
		tool: asString(root.tool),
		message: asString(root.message),
		errorKind: asString(root.errorKind),
		tokenPageUrl: asString(root.tokenPageUrl)
	};
}

//#endregion
//#region src/styles.ts
/** 报告风格：客户端选择器、Host 路由、生成工具与测试共用的一份定义。 */
const REPORT_STYLES = [
	{
		id: "styleTechBlue",
		label: "Tech Blue",
		labelZh: "科技蓝风"
	},
	{
		id: "styleAcademicReport",
		label: "Academic Report",
		labelZh: "学术报告风"
	},
	{
		id: "styleBlackGoldBusiness",
		label: "Black Gold Business",
		labelZh: "黑金商务风"
	},
	{
		id: "styleDataDashboard",
		label: "Data Dashboard",
		labelZh: "数据看板风"
	},
	{
		id: "styleComic",
		label: "Comic",
		labelZh: "漫画风"
	},
	{
		id: "styleIvoryBusiness",
		label: "Ivory Business",
		labelZh: "象牙白商务风"
	},
	{
		id: "styleCyberpunk",
		label: "Cyberpunk",
		labelZh: "赛博朋克风"
	}
];
/** 不属于上面这些取值时返回空串（表示「默认风格 / 不指定」）。 */
function normalizeReportStyle(value) {
	if (typeof value !== "string") return "";
	const wanted = value.trim();
	return REPORT_STYLES.some((style) => style.id === wanted) ? wanted : "";
}

//#endregion
//#region src/fetch-retry.ts
/** 通用接口请求重试：网络异常与临时性 HTTP 状态最多重试 3 次。 */
const FETCH_MAX_RETRIES = 3;
const FETCH_RETRY_BASE_DELAY_MS = 100;
function isRetryableHttpStatus(status) {
	return status === 408 || status === 425 || status === 429 || status >= 500;
}
function isNonRetryableFetchError(error) {
	const message = error instanceof Error ? error.message : String(error);
	return /self[- ]signed certificate|certificate|SSL|TLS/i.test(message);
}
function wait(ms, signal) {
	return new Promise((resolve, reject) => {
		if (signal?.aborted) {
			reject(signal.reason ?? /* @__PURE__ */ new Error("Aborted"));
			return;
		}
		const timer = setTimeout(() => {
			signal?.removeEventListener("abort", onAbort);
			resolve();
		}, ms);
		const onAbort = () => {
			clearTimeout(timer);
			reject(signal?.reason ?? /* @__PURE__ */ new Error("Aborted"));
		};
		signal?.addEventListener("abort", onAbort, { once: true });
	});
}
async function fetchWithRetry(input, init, options$1 = {}) {
	const retries = Math.max(0, Math.trunc(options$1.retries ?? FETCH_MAX_RETRIES));
	const delayMs = Math.max(0, options$1.delayMs ?? FETCH_RETRY_BASE_DELAY_MS);
	const fetchImpl = options$1.fetchImpl ?? fetch;
	const signal = init?.signal;
	let lastError;
	for (let attempt = 0; attempt <= retries; attempt += 1) {
		if (signal?.aborted) throw signal.reason ?? /* @__PURE__ */ new Error("Aborted");
		try {
			const response = await fetchImpl(input, init);
			if (!isRetryableHttpStatus(response.status) || attempt === retries) return response;
			try {
				await response.body?.cancel();
			} catch {}
		} catch (error) {
			if (signal?.aborted) throw signal.reason ?? error;
			if (isNonRetryableFetchError(error)) throw error;
			lastError = error;
			if (attempt === retries) {
				const detail = error instanceof Error ? error.message : String(error);
				throw new Error(`请求失败（已重试 ${retries} 次）：${detail}`);
			}
		}
		await wait(delayMs * 2 ** attempt, signal);
	}
	throw lastError instanceof Error ? lastError : /* @__PURE__ */ new Error("请求失败");
}

//#endregion
//#region locale/zh.json
var messages$1 = {
	"titleToken": "Token",
	"titleOAuth": "授权登录",
	"titleOAuthPending": "授权登录 · 待授权",
	"titleOAuthAuthorized": "授权登录 · 已授权",
	"titleOAuthFailed": "授权登录 · 失败",
	"titleOAuthExpired": "授权登录 · 已过期",
	"titleArtifactRequest": "HTML · 已发起",
	"titleArtifact": "HTML · {name}",
	"titleArtifacts": "HTML 产物 · {total} 个",
	"titlePoll": "HTML 生成结果 · {status}",
	"titleError": "调用失败",
	"tokenReady": "Token 已就绪",
	"tokenMissing": "等待用户从 Token 页面取 token",
	"openTokenPage": "去Axirow获取 Token →",
	"openAuthorizePage": "去Axirow授权",
	"oauthNone": "当前没有进行中的授权。",
	"oauthPending": "请在浏览器打开授权页面完成授权，然后返回 DSH。",
	"oauthAuthorized": "授权成功，token 已保存。",
	"oauthFailed": "授权失败，请重新发起授权。",
	"oauthExpired": "授权已过期，请重新发起授权。",
	"viewOnPlatform": "去Axirow查看/编辑",
	"artifactTypeHtml": "HTML",
	"artifactRequestMessage": "已发起 HTML 生成请求，结果会在完成后的产物卡片中展示。",
	"artifactSourcePath": "产物路径",
	"artifactNoDownloadHint": "请去Axirow查看/编辑该产物；插件不提供下载。",
	"artifactPreview": "预览",
	"previewReopen": "预览已失效，请从产物卡片重新打开。",
	"previewLoading": "正在加载预览…",
	"previewAuthTitle": "需要重新登录Axirow",
	"previewAuthMessage": "保存的Axirow登录已失效，预览无法读取这个 HTML 产物；HTML 文件本身没有问题。重新登录后会自动加载。",
	"previewAuthWaiting": "正在等待授权完成…",
	"previewLoadError": "预览加载失败",
	"previewRetry": "重试",
	"pollComplete": "生成完成",
	"pollPending": "处理中",
	"pollTimeout": "等待超时",
	"pollFailed": "调用失败",
	"pollProgress": "轮询 {attempts} 次 · {seconds}s",
	"pollNoResult": "结果尚未返回",
	"retryToken": "去Axirow获取 Token →",
	"connecting": "正在连接…",
	"failed": "调用失败",
	"resultReturned": "结果已返回",
	"toolSetToken": "保存 Token",
	"toolOAuthLogin": "授权登录",
	"toolOAuthWait": "检查授权",
	"toolMakeHtml": "发起 HTML 生成",
	"toolPoll": "等待 HTML 生成结果",
	"toolFetchArtifact": "获取 HTML 产物",
	"loginCheckingStatus": "正在检查登录状态…",
	"loginReauthorizing": "已登录，正在重新授权…",
	"loginWaiting": "等待授权完成",
	"loginSignedIn": "已登录",
	"loginFailed": "登录失败，请重试",
	"loginExpired": "授权已过期，请重新登录",
	"loginSignedOut": "未登录",
	"loginOpenAuthorize": "去Axirow授权",
	"loginChecking": "正在检查…",
	"loginStarting": "正在发起…",
	"loginReauthorize": "重新登录",
	"loginSignIn": "登录",
	"accountLabel": "账号",
	"loginNoAuthorizeUrl": "没有生成授权链接，请稍后重试。",
	"loginStartError": "无法发起登录。",
	"loginApiHttpError": "登录接口返回 HTTP {status}",
	"loginApiInvalidRequest": "请从 DSH 插件页发起登录。",
	"loginApiInvalidAction": "无效的登录操作。",
	"loginApiFailed": "无法发起登录，请稍后重试。",
	"loginPromptTitle": "登录账号",
	"loginPromptBody": "这个插件需要登录Axirow账号才能把结论生成数据看板。点下面的「登录」完成授权，token 会自动保存。",
	"loginLater": "稍后",
	"artifactOpenInPlatform": "去Axirow查看/编辑",
	"panelLabel": "数据看板",
	"artifactsPageTitle": "数据看板产物",
	"artifactsPageHint": "这里列出本插件生成并定位过的 HTML 页面；点击「预览」可在右侧栏打开。",
	"artifactsRefresh": "刷新",
	"artifactsLoading": "正在加载…",
	"artifactsEmpty": "还没有生成过数据看板。在对话里把分析结论生成 HTML 后，产物会出现在这里。",
	"artifactsLoadError": "加载产物列表失败",
	"artifactsRemove": "从列表移除",
	"artifactsCount": "{total} 个",
	"artifactsTabOverview": "总览",
	"styleLabel": "报告样式",
	"styleDefault": "默认",
	"styleSelectHint": "选择数据看板的报告样式",
	"styleTechBlue": "科技蓝风",
	"styleAcademicReport": "学术报告风",
	"styleBlackGoldBusiness": "黑金商务风",
	"styleDataDashboard": "数据看板风",
	"styleComic": "漫画风",
	"styleIvoryBusiness": "象牙白商务风",
	"styleCyberpunk": "赛博朋克风"
};

//#endregion
//#region locale/en.json
var messages = {
	"titleToken": "Token",
	"titleOAuth": "Sign-in",
	"titleOAuthPending": "Sign-in · Awaiting authorization",
	"titleOAuthAuthorized": "Sign-in · Authorized",
	"titleOAuthFailed": "Sign-in · Failed",
	"titleOAuthExpired": "Sign-in · Expired",
	"titleArtifactRequest": "HTML · Requested",
	"titleArtifact": "HTML · {name}",
	"titleArtifacts": "HTML artifacts · {total}",
	"titlePoll": "HTML generation · {status}",
	"titleError": "Request failed",
	"tokenReady": "Token is ready",
	"tokenMissing": "Waiting for a token from the token page",
	"openTokenPage": "Get a token on Axirow →",
	"openAuthorizePage": "Authorize on Axirow",
	"oauthNone": "No authorization in progress.",
	"oauthPending": "Complete the authorization in your browser, then return to DSH.",
	"oauthAuthorized": "Authorized; the token is saved.",
	"oauthFailed": "Authorization failed; start it again.",
	"oauthExpired": "Authorization expired; start it again.",
	"viewOnPlatform": "View / edit on Axirow",
	"artifactTypeHtml": "HTML",
	"artifactRequestMessage": "HTML generation requested. The result will appear in an artifact card when ready.",
	"artifactSourcePath": "Artifact path",
	"artifactNoDownloadHint": "Go to Axirow to view or edit this HTML artifact; download is not available here.",
	"artifactPreview": "Preview",
	"previewReopen": "This preview expired. Reopen it from the artifact card.",
	"previewLoading": "Loading preview…",
	"previewAuthTitle": "Sign in to Axirow again",
	"previewAuthMessage": "The saved Axirow login has expired, so the preview cannot read this HTML artifact. The HTML file itself is fine. It will load automatically after you sign in again.",
	"previewAuthWaiting": "Waiting for authorization to finish…",
	"previewLoadError": "Could not load the preview",
	"previewRetry": "Retry",
	"pollComplete": "HTML ready",
	"pollPending": "Processing",
	"pollTimeout": "Timed out",
	"pollFailed": "Request failed",
	"pollProgress": "Polled {attempts} times · {seconds}s",
	"pollNoResult": "No result yet",
	"retryToken": "Get a token on Axirow →",
	"connecting": "Connecting…",
	"failed": "Request failed",
	"resultReturned": "Result received",
	"toolSetToken": "Save token",
	"toolOAuthLogin": "Sign in",
	"toolOAuthWait": "Check authorization",
	"toolMakeHtml": "Start HTML generation",
	"toolPoll": "Wait for HTML generation",
	"toolFetchArtifact": "Get HTML artifact",
	"loginCheckingStatus": "Checking the sign-in state…",
	"loginReauthorizing": "Signed in; authorizing again…",
	"loginWaiting": "Waiting for authorization",
	"loginSignedIn": "Signed in",
	"loginFailed": "Sign-in failed; try again",
	"loginExpired": "Authorization expired; sign in again",
	"loginSignedOut": "Not signed in",
	"loginOpenAuthorize": "Authorize on Axirow",
	"loginChecking": "Checking…",
	"loginStarting": "Starting…",
	"loginReauthorize": "Sign in again",
	"loginSignIn": "Sign in",
	"accountLabel": "Account",
	"loginNoAuthorizeUrl": "No authorization link was created; try again.",
	"loginStartError": "Could not start signing in.",
	"loginApiHttpError": "The sign-in endpoint returned HTTP {status}",
	"loginApiInvalidRequest": "Start signing in from the DSH plugin page.",
	"loginApiInvalidAction": "Invalid sign-in operation.",
	"loginApiFailed": "Could not start signing in; try again.",
	"loginPromptTitle": "Sign in to your account",
	"loginPromptBody": "This plugin needs your Axirow account to turn conclusions into HTML dashboards. Use “Sign in” below; the token is saved automatically.",
	"loginLater": "Later",
	"artifactOpenInPlatform": "View / edit on Axirow",
	"panelLabel": "HTML Dashboards",
	"artifactsPageTitle": "HTML dashboard artifacts",
	"artifactsPageHint": "HTML pages generated and located by this plugin. Click Preview to open one in the right sidebar.",
	"artifactsRefresh": "Refresh",
	"artifactsLoading": "Loading…",
	"artifactsEmpty": "No HTML dashboards yet. Generate one from a conclusion in a chat and it will appear here.",
	"artifactsLoadError": "Could not load artifacts",
	"artifactsRemove": "Remove from list",
	"artifactsCount": "{total} total",
	"artifactsTabOverview": "Overview",
	"styleLabel": "Report style",
	"styleDefault": "Default",
	"styleSelectHint": "Choose the report style for HTML dashboards",
	"styleTechBlue": "Tech Blue",
	"styleAcademicReport": "Academic Report",
	"styleBlackGoldBusiness": "Black Gold Business",
	"styleDataDashboard": "Data Dashboard",
	"styleComic": "Comic",
	"styleIvoryBusiness": "Ivory Business",
	"styleCyberpunk": "Cyberpunk"
};

//#endregion
//#region src/client/index.tsx
const { registerHome, startUpdates, Preferences, Version, usePluginView } = createPluginUpdates({
	name: "dsh-ai-html-report",
	version,
	history: release_notes_default,
	label: "AI HTML Report",
	icon: "data:image/svg+xml," + encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"8\" fill=\"#2355b6\"/><path d=\"M8 9h16M8 14h6v9H8zM18 15h6m-6 5h6\" fill=\"none\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>")
});
const name = "ai-html-dashboard";
const inject = [
	"slots",
	"sidebarRight",
	"sidebarRightTabs",
	"locale"
];
const LOCALE_NAMESPACE = "ai-html-dashboard";
const ZH_MESSAGES = messages$1;
const EN_MESSAGES = messages;
const card = {
	border: "1px solid var(--dsw-alias-border-l2)",
	borderRadius: 12,
	background: "var(--dsw-alias-bg-layer-1)",
	color: "var(--dsw-alias-label-primary, #1f2329)",
	padding: "12px 14px",
	fontSize: 13,
	lineHeight: 1.6,
	fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", sans-serif",
	overflow: "hidden"
};
const header = {
	display: "flex",
	alignItems: "center",
	gap: 8,
	marginBottom: 8
};
const badge = {
	background: "var(--dsw-alias-bg-layer-2)",
	borderRadius: 6,
	padding: "1px 7px",
	fontSize: 11,
	color: "var(--dsw-alias-label-secondary, #5c6572)"
};
const muted = {
	color: "var(--dsw-alias-label-secondary, #8a929e)",
	fontSize: 12
};
const link = {
	color: "var(--dsw-alias-brand-primary)",
	textDecoration: "none"
};
const mono = {
	fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
	fontSize: 12,
	wordBreak: "break-all"
};
const row = {
	display: "flex",
	justifyContent: "space-between",
	gap: 10,
	padding: "6px 0",
	borderBottom: "1px solid var(--dsw-alias-border-l1)"
};
const table = {
	borderCollapse: "collapse",
	width: "100%",
	fontSize: 12,
	margin: "8px 0"
};
const cell = {
	border: "1px solid var(--dsw-alias-border-l1)",
	padding: "4px 8px",
	textAlign: "left"
};
const button = {
	border: "0.5px solid var(--dsw-alias-border-l2)",
	borderRadius: 999,
	background: "var(--dsw-alias-bg-layer-2)",
	color: "var(--dsw-alias-label-primary, #1f2329)",
	cursor: "pointer",
	fontFamily: "inherit",
	fontSize: 11,
	lineHeight: "18px",
	padding: "2px 9px",
	whiteSpace: "nowrap"
};
const outlineButton = {
	border: "0.5px solid var(--dsw-alias-border-l2)",
	background: "transparent",
	color: "inherit",
	borderRadius: 6,
	padding: "3px 8px",
	fontSize: 12,
	lineHeight: "18px",
	cursor: "pointer",
	textDecoration: "none",
	flex: "none",
	whiteSpace: "nowrap"
};
const primaryButton = {
	display: "inline-flex",
	alignItems: "center",
	justifyContent: "center",
	height: 28,
	padding: "0 12px",
	border: "none",
	borderRadius: "var(--dsw-radius-sm, 8px)",
	background: "var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary))",
	color: "var(--dsw-alias-label-primary-foreground, #fff)",
	fontFamily: "inherit",
	fontSize: 12,
	lineHeight: "18px",
	fontWeight: 500,
	textDecoration: "none",
	cursor: "pointer"
};
function oauthTitle(status, t) {
	switch (status) {
		case "pending": return t("titleOAuthPending");
		case "authorized": return t("titleOAuthAuthorized");
		case "failed": return t("titleOAuthFailed");
		case "expired": return t("titleOAuthExpired");
		default: return t("titleOAuth");
	}
}
function oauthMessage(status, t) {
	switch (status) {
		case "pending": return t("oauthPending");
		case "authorized": return t("oauthAuthorized");
		case "failed": return t("oauthFailed");
		case "expired": return t("oauthExpired");
		default: return t("oauthNone");
	}
}
function pollStatusText(status, t) {
	switch (status) {
		case "complete": return t("pollComplete");
		case "pending": return t("pollPending");
		case "timeout": return t("pollTimeout");
		default: return t("pollFailed");
	}
}
function Shell({ title, children }) {
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		style: card,
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			style: header,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				style: { fontWeight: 600 },
				children: title
			})
		}), children]
	});
}
function PlatformLink({ url, t }) {
	if (!url) return null;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
		style: link,
		href: url,
		target: "_blank",
		rel: "noreferrer",
		children: t("viewOnPlatform")
	});
}
function PlatformButton({ url, label }) {
	if (!url) return null;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
		style: outlineButton,
		href: url,
		target: "_blank",
		rel: "noreferrer",
		children: label
	});
}
function inline(text) {
	const parts = [];
	const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
	let cursor = 0;
	let match;
	let key$2 = 0;
	while ((match = pattern.exec(text)) !== null) {
		if (match.index > cursor) parts.push(text.slice(cursor, match.index));
		const token = match[0];
		if (token.startsWith("**")) parts.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: token.slice(2, -2) }, key$2++));
		else if (token.startsWith("`")) parts.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
			style: mono,
			children: token.slice(1, -1)
		}, key$2++));
		else {
			const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
			const href = linkMatch?.[2] ?? "";
			parts.push(href.startsWith("http") ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
				style: link,
				href,
				target: "_blank",
				rel: "noreferrer",
				children: linkMatch?.[1]
			}, key$2++) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: linkMatch?.[1] ?? token }, key$2++));
		}
		cursor = match.index + token.length;
	}
	if (cursor < text.length) parts.push(text.slice(cursor));
	return parts;
}
/** 轻量 Markdown 渲染：标题、列表、表格、代码块、段落，无第三方依赖。 */
function Markdown({ text }) {
	const nodes = [];
	const lines = text.split("\n");
	let key$2 = 0;
	let index = 0;
	while (index < lines.length) {
		const line = lines[index];
		if (line.trim().startsWith("```")) {
			const code = [];
			index += 1;
			while (index < lines.length && !lines[index].trim().startsWith("```")) {
				code.push(lines[index]);
				index += 1;
			}
			index += 1;
			nodes.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
				style: {
					...mono,
					overflowX: "auto",
					background: "var(--dsw-alias-bg-layer-2)",
					padding: 10,
					borderRadius: 8
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: code.join("\n") })
			}, key$2++));
			continue;
		}
		const heading = /^(#{1,6})\s+(.*)$/.exec(line);
		if (heading) {
			const level = heading[1].length;
			const style = {
				margin: "10px 0 4px",
				fontSize: level <= 2 ? 16 : level <= 4 ? 14 : 13
			};
			nodes.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: {
					...style,
					fontWeight: 600
				},
				children: inline(heading[2])
			}, key$2++));
			index += 1;
			continue;
		}
		if (/^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
			const items = [];
			while (index < lines.length && (/^\s*[-*]\s+/.test(lines[index]) || /^\s*\d+\.\s+/.test(lines[index]))) {
				items.push(lines[index].replace(/^\s*(?:[-*]|\d+\.)\s+/, ""));
				index += 1;
			}
			nodes.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
				style: {
					margin: "4px 0",
					paddingLeft: 20
				},
				children: items.map((item, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: inline(item) }, i))
			}, key$2++));
			continue;
		}
		if (line.trim().startsWith("|")) {
			const rows$1 = [];
			while (index < lines.length && lines[index].trim().startsWith("|")) {
				rows$1.push(lines[index].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
				index += 1;
			}
			const [head, ...tail] = rows$1.filter((r) => !r.every((c) => /^[-: ]+$/.test(c)));
			nodes.push(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("table", {
				style: table,
				children: [head && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tr", { children: head.map((c, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
					style: cell,
					children: inline(c)
				}, i)) }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tbody", { children: tail.map((r, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tr", { children: r.map((c, j) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
					style: cell,
					children: inline(c)
				}, j)) }, i)) })]
			}, key$2++));
			continue;
		}
		if (line.trim() === "") {
			index += 1;
			continue;
		}
		nodes.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
			style: { margin: "4px 0" },
			children: inline(line)
		}, key$2++));
		index += 1;
	}
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: nodes });
}
function MetaBody({ meta, t, onPreview }) {
	switch (meta.kind) {
		case "domery-token": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: muted,
				children: meta.hasToken ? t("tokenReady") : t("tokenMissing")
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: mono,
				children: meta.tokenFile
			}),
			!meta.hasToken && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: { marginTop: 6 },
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
					style: link,
					href: TOKEN_PAGE_URL,
					target: "_blank",
					rel: "noreferrer",
					children: t("openTokenPage")
				})
			})
		] });
		case "domery-oauth": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: muted,
				children: oauthMessage(meta.status, t)
			}),
			meta.detail && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: {
					...muted,
					marginTop: 4,
					wordBreak: "break-word"
				},
				children: meta.detail
			}),
			meta.status === "pending" && meta.authorizeUrl && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: { marginTop: 8 },
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
					style: outlineButton,
					href: meta.authorizeUrl,
					target: "_blank",
					rel: "noreferrer",
					children: t("openAuthorizePage")
				})
			})
		] });
		case "domery-artifact-request": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			style: muted,
			children: t("artifactRequestMessage")
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			style: { marginTop: 8 },
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PlatformLink, {
				url: meta.platformUrl,
				t
			})
		})] });
		case "domery-artifact": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: 6,
					flexWrap: "wrap"
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					style: badge,
					children: t("artifactTypeHtml")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					style: { fontWeight: 600 },
					children: meta.fileName || meta.sourcePath
				})]
			}),
			meta.sourcePath && meta.sourcePath !== meta.fileName && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: {
					...muted,
					marginTop: 4
				},
				children: t("artifactSourcePath")
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: mono,
				children: meta.sourcePath
			})] }),
			meta.message && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: {
					...muted,
					marginTop: 4,
					wordBreak: "break-word"
				},
				children: meta.message
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					gap: 8,
					flexWrap: "wrap",
					marginTop: 8
				},
				children: [onPreview && meta.fileName && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					style: button,
					onClick: () => onPreview({
						conversationId: meta.conversationId,
						artifactType: "html",
						fileName: meta.fileName
					}),
					children: t("artifactPreview")
				}), meta.platformUrl && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PlatformButton, {
					url: meta.platformUrl,
					label: t("artifactOpenInPlatform")
				})]
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: {
					...muted,
					marginTop: 6
				},
				children: t("artifactNoDownloadHint")
			})
		] });
		case "domery-poll": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: row,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					style: badge,
					children: pollStatusText(meta.status, t)
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					style: muted,
					children: t("pollProgress", {
						attempts: meta.attempts,
						seconds: Math.round(meta.waitedMs / 1e3)
					})
				})]
			}),
			meta.content ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Markdown, { text: meta.content }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: muted,
				children: meta.message || t("pollNoResult")
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: { marginTop: 8 },
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PlatformLink, {
					url: meta.platformUrl,
					t
				})
			})
		] });
		case "domery-error": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: muted,
				children: meta.tool
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: meta.message }),
			meta.errorKind === "auth" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: { marginTop: 8 },
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
					style: link,
					href: meta.tokenPageUrl,
					target: "_blank",
					rel: "noreferrer",
					children: t("retryToken")
				})
			})
		] });
	}
}
function titleFor(meta, t) {
	switch (meta.kind) {
		case "domery-token": return t("titleToken");
		case "domery-oauth": return oauthTitle(meta.status, t);
		case "domery-artifact-request": return t("titleArtifactRequest");
		case "domery-artifact": return t("titleArtifact", {
			type: t("artifactTypeHtml"),
			name: meta.fileName || meta.sourcePath
		});
		case "domery-poll": return t("titlePoll", { status: pollStatusText(meta.status, t) });
		case "domery-error": return t("titleError");
	}
}
function fallbackText(block) {
	if (!("content" in block)) return "";
	return block.content[0]?.text ?? "";
}
function makeView(titleKey, openPreview) {
	return function DomeryToolView({ block, t }) {
		if (!("kind" in block)) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Shell, {
			title: t(titleKey),
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: muted,
				children: t("connecting")
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { style: {
				marginTop: 6,
				height: 4,
				borderRadius: 4,
				background: "linear-gradient(90deg, transparent, var(--dsw-alias-brand-primary), transparent)"
			} })]
		});
		const meta = domeryMetaFrom(block.meta);
		if (!meta) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Shell, {
			title: t(titleKey),
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: muted,
				children: block.isError ? t("failed") : fallbackText(block) || t("resultReturned")
			})
		});
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Shell, {
			title: titleFor(meta, t),
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MetaBody, {
				meta,
				t,
				onPreview: openPreview
			})
		});
	};
}
const VIEWS = [
	{
		key: "html_report_set_token",
		titleKey: "toolSetToken"
	},
	{
		key: "html_report_oauth_login",
		titleKey: "toolOAuthLogin"
	},
	{
		key: "html_report_oauth_login_wait",
		titleKey: "toolOAuthWait"
	},
	{
		key: "html_report_generate",
		titleKey: "toolMakeHtml"
	},
	{
		key: "html_report_poll",
		titleKey: "toolPoll"
	},
	{
		key: "html_report_fetch_artifact",
		titleKey: "toolFetchArtifact"
	}
];
/** 从本轮 Chat 节点里找到最后一次 OAuth 结果 meta。 */
function latestMeta(snapshot, turnNumber, kind) {
	const keys = snapshot.locations.getTurn(turnNumber);
	for (let index = keys.length - 1; index >= 0; index -= 1) {
		const node = snapshot.nodes.get(keys[index]);
		if (node?.kind !== "tool-call") continue;
		const root = node.data?.root;
		if (!root || root.kind === void 0) continue;
		const raw = root.meta;
		if (raw !== null && typeof raw === "object" && raw.kind === kind) return raw;
	}
}
/** 收集本轮所有指定类型的Axirow结果 meta（按出现顺序，已按文件名去重）。 */
function allMetasOfKind(snapshot, turnNumber, kind, toolNames) {
	const keys = snapshot.locations.getTurn(turnNumber);
	const found = [];
	for (const key$2 of keys) {
		const node = snapshot.nodes.get(key$2);
		if (node?.kind !== "tool-call") continue;
		const root = node.data?.root;
		const raw = root?.meta;
		if (toolNames && !(root?.name && toolNames.includes(root.name))) continue;
		if (raw !== null && typeof raw === "object" && raw.kind === kind) found.push(raw);
	}
	return found;
}
/** 回答结束后补充 OAuth 卡片，不受工作步骤折叠影响。 */
function AuthTurnTail({ turn, useChat, t }) {
	const oauth = domeryMetaFrom(useChat((snapshot) => latestMeta(snapshot, turn.turn, "domery-oauth")));
	if (oauth?.kind !== "domery-oauth" || oauth.source !== "ai-html-dashboard") return null;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Shell, {
		title: titleFor(oauth, t),
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MetaBody, {
			meta: oauth,
			t
		})
	});
}
function artifactsOfTurn(snapshot, turnNumber) {
	const raws = allMetasOfKind(snapshot, turnNumber, "domery-artifact", ["html_report_fetch_artifact"]);
	const seen = /* @__PURE__ */ new Set();
	const items = [];
	for (const raw of raws) {
		const meta = domeryMetaFrom(raw);
		if (meta?.kind !== "domery-artifact") continue;
		if (meta.source && meta.source !== "ai-html-dashboard") continue;
		const key$2 = `${meta.conversationId}:${meta.fileName}`;
		if (seen.has(key$2)) continue;
		seen.add(key$2);
		items.push(meta);
	}
	return items;
}
/** 回答结束后汇总本轮生成的产物：预览 + 去Axirow，不受工作步骤折叠影响。 */
function ArtifactsTurnTail({ turn, useChat, openPreview, t, lang }) {
	const items = useChat((snapshot) => artifactsOfTurn(snapshot, turn.turn));
	if (items.length === 0) return null;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Shell, {
		title: t("titleArtifacts", { total: items.length }),
		children: [items.map((meta) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			style: row,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: { minWidth: 0 },
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						alignItems: "center",
						gap: 6,
						flexWrap: "wrap"
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: badge,
						children: t("artifactTypeHtml")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: {
							fontWeight: 600,
							wordBreak: "break-all"
						},
						children: meta.fileName || meta.sourcePath
					})]
				}), meta.sourcePath && meta.sourcePath !== meta.fileName && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						...muted,
						wordBreak: "break-all"
					},
					children: meta.sourcePath
				})]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: 8,
					flexShrink: 0
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					style: button,
					onClick: () => openPreview({
						conversationId: meta.conversationId,
						artifactType: "html",
						fileName: meta.fileName
					}),
					children: t("artifactPreview")
				}), meta.platformUrl && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
					style: link,
					href: meta.platformUrl,
					target: "_blank",
					rel: "noreferrer",
					children: t("artifactOpenInPlatform")
				})]
			})]
		}, `${meta.conversationId}:${meta.fileName}`)), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Version, { t: { lang } })]
	});
}
const ARTIFACT_TAB_ID = "ai-html-dashboard/artifact-preview";
const ARTIFACT_TAB_KIND = "ai-html-dashboard-artifact-preview";
const ARTIFACT_RESOURCE_PREFIX = "dsh-resource://ai-html-dashboard-artifact/";
function artifactTargetFromTab(info) {
	const params = info.tab.navigation.params;
	if (!params) return void 0;
	const { conversationId, fileName, artifactType } = params;
	if (typeof conversationId !== "string" || !conversationId) return void 0;
	if (typeof fileName !== "string" || !fileName) return void 0;
	if (artifactType !== "html") return void 0;
	return {
		conversationId,
		artifactType: "html",
		fileName
	};
}
/**
* 先探测预览接口，再由同源 iframe 加载 HTML（保留服务端为产物设置的 CSP）：
* - Axirow登录失效（401）时展示可重新登录的面板，而不是把“code=131202…”直接渲染成页面；
* - 重新登录成功后自动重试并加载原 HTML。
*/
function ArtifactPreviewFrame({ src, title, t }) {
	usePluginView(true);
	const [state, setState] = (0, react.useState)({ kind: "loading" });
	const [reload, setReload] = (0, react.useState)(0);
	const [login, setLogin] = (0, react.useState)();
	const [loginError, setLoginError] = (0, react.useState)();
	(0, react.useEffect)(() => {
		const controller = new AbortController();
		setState({ kind: "loading" });
		fetchWithRetry(`${src}${src.includes("?") ? "&" : "?"}probe=1`, {
			signal: controller.signal,
			cache: "no-store"
		}).then(async (response) => {
			if (response.status === 401) {
				if (!controller.signal.aborted) setState({ kind: "auth" });
				return;
			}
			if (!response.ok) {
				const detail = (await response.text().catch(() => "")).trim();
				throw new Error(detail || `HTTP ${response.status}`);
			}
			if (controller.signal.aborted) return;
			setState({ kind: "ready" });
		}).catch((reason) => {
			if (controller.signal.aborted) return;
			setState({
				kind: "error",
				message: reason instanceof Error ? reason.message : String(reason)
			});
		});
		return () => controller.abort();
	}, [src, reload]);
	(0, react.useEffect)(() => {
		if (state.kind !== "auth") return void 0;
		const controller = new AbortController();
		setLoginError(void 0);
		domeryLoginApi("start", controller.signal).then((result) => {
			if (controller.signal.aborted) return;
			setLogin(result);
		}).catch((reason) => {
			if (controller.signal.aborted) return;
			setLoginError(loginFailureState(reason, "loginStartError"));
		});
		return () => controller.abort();
	}, [state.kind]);
	(0, react.useEffect)(() => {
		if (state.kind !== "auth") return void 0;
		const controller = new AbortController();
		const timer = window.setInterval(() => {
			domeryLoginApi("check", controller.signal).then((result) => {
				if (controller.signal.aborted) return;
				setLogin(result);
				if (result.signedIn || result.status === "signed_in") {
					setLoginError(void 0);
					setReload((value) => value + 1);
				}
			}).catch(() => void 0);
		}, 2e3);
		return () => {
			window.clearInterval(timer);
			controller.abort();
		};
	}, [state.kind]);
	if (state.kind === "ready") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("iframe", {
		title,
		src,
		sandbox: "allow-scripts allow-popups allow-forms",
		referrerPolicy: "no-referrer",
		style: {
			flex: 1,
			width: "100%",
			height: "100%",
			minHeight: 0,
			border: 0,
			display: "block",
			background: "#fff"
		}
	});
	if (state.kind === "loading") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
		style: {
			flex: 1,
			width: "100%",
			height: "100%",
			minHeight: 0,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			...muted
		},
		children: t("previewLoading")
	});
	if (state.kind === "error") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
		style: {
			flex: 1,
			width: "100%",
			height: "100%",
			minHeight: 0,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			padding: 24
		},
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			style: {
				...card,
				maxWidth: 460,
				textAlign: "center"
			},
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						fontWeight: 600,
						marginBottom: 6
					},
					children: t("previewLoadError")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						...muted,
						whiteSpace: "pre-wrap",
						wordBreak: "break-word"
					},
					children: state.message
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					style: {
						...outlineButton,
						marginTop: 12
					},
					onClick: () => setReload((value) => value + 1),
					children: t("previewRetry")
				})
			]
		})
	});
	const authorizeUrl = login?.authorizeUrl;
	const errorText = loginErrorText(loginError, t);
	const waiting$1 = login?.status === "pending";
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
		style: {
			flex: 1,
			width: "100%",
			height: "100%",
			minHeight: 0,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			padding: 24
		},
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			style: {
				...card,
				maxWidth: 460,
				textAlign: "center"
			},
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						fontWeight: 600,
						marginBottom: 6
					},
					children: t("previewAuthTitle")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						...muted,
						lineHeight: 1.7
					},
					children: t("previewAuthMessage")
				}),
				authorizeUrl && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: { marginTop: 14 },
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
						style: primaryButton,
						href: authorizeUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						children: t("loginOpenAuthorize")
					})
				}),
				!authorizeUrl && !errorText && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						...muted,
						marginTop: 12
					},
					children: t("loginStarting")
				}),
				waiting$1 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						...muted,
						marginTop: 8
					},
					children: t("previewAuthWaiting")
				}),
				errorText && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						marginTop: 8,
						color: "var(--dsw-alias-state-error-primary, #dc2626)"
					},
					children: errorText
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: { marginTop: 12 },
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						style: outlineButton,
						onClick: () => setReload((value) => value + 1),
						children: t("previewRetry")
					})
				})
			]
		})
	});
}
function ArtifactTabBody({ useTabInfo, t }) {
	const target = artifactTargetFromTab(useTabInfo());
	if (!target) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
		style: {
			boxSizing: "border-box",
			height: "100%",
			padding: 16,
			...muted
		},
		children: t("previewReopen")
	});
	const platformUrl = `${PLATFORM_URL_PREFIX}${encodeURIComponent(target.conversationId)}`;
	const htmlSrc = `/api/ai-html-dashboard/artifact/html?conversationId=${encodeURIComponent(target.conversationId)}&fileName=${encodeURIComponent(target.fileName)}`;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		style: {
			boxSizing: "border-box",
			height: "100%",
			display: "flex",
			flexDirection: "column"
		},
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			style: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: 10,
				padding: "10px 14px",
				borderBottom: "1px solid var(--dsw-alias-border-l1)"
			},
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				style: {
					fontWeight: 600,
					minWidth: 0,
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap"
				},
				children: target.fileName
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
				style: outlineButton,
				href: platformUrl,
				target: "_blank",
				rel: "noreferrer",
				children: t("artifactOpenInPlatform")
			})]
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			style: {
				flex: 1,
				minHeight: 0,
				position: "relative"
			},
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArtifactPreviewFrame, {
				src: htmlSrc,
				title: target.fileName,
				t
			})
		})]
	});
}
function ArtifactTabTitle({ useTabInfo, t }) {
	const target = artifactTargetFromTab(useTabInfo());
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
		title: target?.fileName,
		children: target?.fileName || t("artifactPreview")
	});
}
var DomeryLoginApiError = class extends Error {
	code;
	constructor(code) {
		super(code);
		this.name = "DomeryLoginApiError";
		this.code = code;
	}
};
async function domeryLoginApi(action, signal, locale$1) {
	const response = await fetchWithRetry("/api/ai-html-dashboard/oauth/login", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(locale$1 ? {
			action,
			locale: locale$1
		} : { action }),
		signal
	});
	const payload = await response.json().catch(() => null);
	if (!response.ok) throw new DomeryLoginApiError(typeof payload?.error === "string" ? payload.error : `http_${response.status}`);
	const status = payload?.status;
	return {
		signedIn: payload?.signedIn === true,
		status: status === "signed_in" || status === "signed_out" || status === "pending" || status === "failed" || status === "expired" ? status : "signed_out",
		authorizeUrl: typeof payload?.authorizeUrl === "string" ? payload.authorizeUrl : void 0,
		detail: typeof payload?.detail === "string" ? payload.detail : void 0
	};
}
function loginApiErrorCodeText(code, t) {
	switch (code) {
		case "invalid_request": return t("loginApiInvalidRequest");
		case "invalid_action": return t("loginApiInvalidAction");
		case "start_failed": return t("loginApiFailed");
		default: return code.startsWith("http_") ? t("loginApiHttpError", { status: code.slice(5) }) : t("loginApiFailed");
	}
}
function loginFailureState(reason, fallbackKey) {
	if (reason instanceof DomeryLoginApiError) return {
		kind: "api",
		code: reason.code
	};
	if (reason instanceof Error && reason.message) return {
		kind: "message",
		message: reason.message
	};
	return {
		kind: "key",
		key: fallbackKey
	};
}
function loginErrorText(error, t) {
	if (!error) return void 0;
	if (error.kind === "api") return loginApiErrorCodeText(error.code, t);
	if (error.kind === "message") return error.message;
	return t(error.key);
}
function loginStatusText(state, t) {
	if (!state) return t("loginCheckingStatus");
	if (state.status === "pending") return state.signedIn ? t("loginReauthorizing") : t("loginWaiting");
	if (state.status === "signed_in" || state.signedIn) return t("loginSignedIn");
	if (state.status === "failed") return t("loginFailed");
	if (state.status === "expired") return t("loginExpired");
	return t("loginSignedOut");
}
function loginStatusColor(state) {
	if (!state) return "var(--dsw-alias-state-idle-primary, #9ca3af)";
	if (state.status === "failed" || state.status === "expired") return "var(--dsw-alias-state-error-primary, #dc2626)";
	if (state.signedIn) return "var(--dsw-alias-state-success-primary, #16a34a)";
	return "var(--dsw-alias-state-idle-primary, #9ca3af)";
}
const DOMERY_ACCOUNT_STYLES = `
.domery-account-primary{display:inline-flex;align-items:center;justify-content:center;flex:none;margin-inline-start:auto;height:28px;padding:0 12px;border:none;border-radius:var(--dsw-radius-sm,8px);background:var(--dsw-alias-button-primary-fill,var(--dsw-alias-brand-primary));color:var(--dsw-alias-label-primary-foreground,#fff);font-family:inherit;font-size:12px;line-height:18px;font-weight:500;text-decoration:none;cursor:pointer}
.domery-account-primary:disabled{opacity:.6;cursor:default}
.domery-account-primary:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
@media(hover:hover){.domery-account-primary:hover:not(:disabled){opacity:.9}}
`;
/** 插件首页上的Axirow账号状态与登录按钮。 */
function DomeryAccountSettings({ t, getLocaleId, onState }) {
	const [state, setState] = (0, react.useState)();
	const [error, setError] = (0, react.useState)();
	const [starting, setStarting] = (0, react.useState)(false);
	(0, react.useEffect)(() => {
		if (state) onState?.(state);
	}, [state, onState]);
	(0, react.useEffect)(() => {
		const controller = new AbortController();
		domeryLoginApi("check", controller.signal).then((result) => {
			if (controller.signal.aborted) return;
			setState(result);
			setError(void 0);
		}).catch((reason) => {
			if (controller.signal.aborted) return;
			setState({
				signedIn: false,
				status: "signed_out"
			});
			setError(loginFailureState(reason, "loginStatusReadError"));
		});
		return () => controller.abort();
	}, []);
	(0, react.useEffect)(() => {
		if (state?.status !== "pending") return;
		const controller = new AbortController();
		const timer = window.setInterval(() => {
			domeryLoginApi("check", controller.signal).then((result) => {
				if (controller.signal.aborted) return;
				setState(result);
				setError(void 0);
			}).catch((reason) => {
				if (controller.signal.aborted) return;
				setError(loginFailureState(reason, "loginStatusReadError"));
			});
		}, 2e3);
		return () => {
			window.clearInterval(timer);
			controller.abort();
		};
	}, [state?.status]);
	(0, react.useEffect)(() => {
		const controller = new AbortController();
		const recheck = () => {
			if (controller.signal.aborted) return;
			domeryLoginApi("check", controller.signal).then((result) => {
				if (controller.signal.aborted) return;
				setState(result);
				setError(void 0);
			}).catch((reason) => {
				if (controller.signal.aborted) return;
				setError(loginFailureState(reason, "loginStatusReadError"));
			});
		};
		const onVisibilityChange = () => {
			if (document.visibilityState === "visible") recheck();
		};
		window.addEventListener("focus", recheck);
		document.addEventListener("visibilitychange", onVisibilityChange);
		return () => {
			controller.abort();
			window.removeEventListener("focus", recheck);
			document.removeEventListener("visibilitychange", onVisibilityChange);
		};
	}, []);
	async function startLogin() {
		const desktop = "dshDesktop" in window;
		const tab = desktop ? null : window.open("about:blank", "_blank");
		if (tab) tab.opener = null;
		setStarting(true);
		setError(void 0);
		try {
			const result = await domeryLoginApi("start", void 0, getLocaleId());
			setState(result);
			if (!result.authorizeUrl) {
				tab?.close();
				setError({
					kind: "key",
					key: "loginNoAuthorizeUrl"
				});
				return;
			}
			if (desktop) window.open(result.authorizeUrl, "_blank", "noopener,noreferrer");
			else if (tab && !tab.closed) tab.location.replace(result.authorizeUrl);
			else window.open(result.authorizeUrl, "_blank", "noopener,noreferrer");
		} catch (reason) {
			tab?.close();
			setError(loginFailureState(reason, "loginStartError"));
		} finally {
			setStarting(false);
		}
	}
	const statusText = loginStatusText(state, t);
	const statusColor = loginStatusColor(state);
	const pendingWithUrl = state?.status === "pending" && !!state.authorizeUrl;
	const statusErrorKey = state?.status === "failed" ? "loginFailedHint" : state?.status === "expired" ? "loginExpiredHint" : void 0;
	const errorText = loginErrorText(error, t) ?? (statusErrorKey ? t(statusErrorKey) : void 0);
	const detailText = state && (state.status === "failed" || state.status === "expired") ? state.detail : void 0;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: DOMERY_ACCOUNT_STYLES }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
		"aria-label": t("accountLabel"),
		style: {
			display: "grid",
			gap: 12,
			minWidth: 0
		},
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: 8,
					minHeight: 28,
					flexWrap: "wrap"
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					role: "status",
					"aria-live": "polite",
					style: {
						display: "flex",
						alignItems: "center",
						gap: 8,
						flex: "1 1 auto",
						minWidth: 0,
						fontSize: 13,
						lineHeight: "20px",
						color: "var(--dsw-alias-label-primary, inherit)"
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: {
						width: 8,
						height: 8,
						borderRadius: "50%",
						flex: "none",
						background: statusColor
					} }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: statusText })]
				}), pendingWithUrl ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
					className: "domery-account-primary",
					href: state?.authorizeUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					children: t("loginOpenAuthorize")
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "domery-account-primary",
					disabled: starting || !state,
					onClick: () => void startLogin(),
					children: !state ? t("loginChecking") : starting ? t("loginStarting") : state.signedIn ? t("loginReauthorize") : t("loginSignIn")
				})]
			}),
			errorText && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				role: "alert",
				style: {
					fontSize: 13,
					lineHeight: "20px",
					color: "var(--dsw-alias-state-error-primary, #dc2626)",
					whiteSpace: "pre-wrap",
					wordBreak: "break-word"
				},
				children: errorText
			}),
			detailText && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: {
					...muted,
					whiteSpace: "pre-wrap",
					wordBreak: "break-word"
				},
				children: detailText
			})
		]
	})] });
}
/**
* 启用插件后的登录引导：复用账号面板的状态与登录按钮，
* 已登录时自动收起，未登录时把“登录”摆在用户面前。
*/
function DomeryLoginPrompt({ t, getLocaleId, onDismiss, packageName }) {
	const [state, setState] = (0, react.useState)();
	(0, react.useEffect)(() => {
		const controller = new AbortController();
		domeryLoginApi("check", controller.signal).then((result) => {
			if (!controller.signal.aborted) setState(result);
		}).catch(() => {
			if (!controller.signal.aborted) setState({
				signedIn: false,
				status: "signed_out"
			});
		});
		return () => controller.abort();
	}, []);
	(0, react.useEffect)(() => {
		if (!state?.signedIn) return;
		const timer = window.setTimeout(onDismiss, 1e3);
		return () => window.clearTimeout(timer);
	}, [state?.signedIn, onDismiss]);
	if (!state || state.signedIn) return null;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
		"aria-label": t("loginPromptTitle"),
		style: {
			display: "grid",
			gap: 10,
			minWidth: 0,
			padding: "12px 14px",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "var(--dsw-radius-md, 10px)",
			background: "var(--dsw-alias-bg-layer-1)",
			color: "var(--dsw-alias-label-primary, inherit)"
		},
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: 8,
					minWidth: 0
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
						style: {
							fontSize: 13,
							lineHeight: "20px"
						},
						children: t("loginPromptTitle")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: {
							...muted,
							overflow: "hidden",
							textOverflow: "ellipsis",
							whiteSpace: "nowrap"
						},
						children: packageName
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onDismiss,
						style: {
							...outlineButton,
							marginInlineStart: "auto"
						},
						children: t("loginLater")
					})
				]
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				style: {
					margin: 0,
					fontSize: 12,
					lineHeight: "18px",
					color: "var(--dsw-alias-label-secondary, inherit)"
				},
				children: t("loginPromptBody")
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DomeryAccountSettings, {
				t,
				getLocaleId,
				onState: setState
			})
		]
	});
}
const PANEL_ID = "ai-html-dashboard";
/** dsh-ai-data-dashboard 的「看板」主面板提供的 HTML 报告来源子槽位。 */
const DASHBOARD_REPORT_SLOT = "ai-dashboard.dashboards.html-report";
/** dashboard 1.3.18+ 声明此槽位，表示它的「看板」菜单会把样式同步到本插件 Host。 */
const DASHBOARD_STYLE_SYNC_SLOT = "ai-dashboard.dashboards.shared-style";
function isStoredArtifact(value) {
	if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
	const item = value;
	return typeof item.conversationId === "string" && item.conversationId !== "" && typeof item.fileName === "string" && item.fileName !== "";
}
async function fetchStoredArtifacts(signal) {
	const response = await fetchWithRetry("/api/ai-html-dashboard/artifacts", { signal });
	const payload = await response.json().catch(() => null);
	if (!response.ok) throw new Error(typeof payload?.message === "string" ? payload.message : `HTTP ${response.status}`);
	if (!Array.isArray(payload?.artifacts)) return [];
	return payload.artifacts.filter(isStoredArtifact).map((item) => ({
		conversationId: item.conversationId,
		fileName: item.fileName,
		sourcePath: typeof item.sourcePath === "string" ? item.sourcePath : "",
		platformUrl: typeof item.platformUrl === "string" ? item.platformUrl : "",
		title: typeof item.title === "string" ? item.title : "",
		createdAt: typeof item.createdAt === "string" ? item.createdAt : ""
	}));
}
async function removeStoredArtifact(item) {
	const response = await fetchWithRetry(`/api/ai-html-dashboard/artifacts?${`conversationId=${encodeURIComponent(item.conversationId)}&fileName=${encodeURIComponent(item.fileName)}`}`, { method: "DELETE" });
	if (!response.ok) {
		const payload = await response.json().catch(() => null);
		throw new Error(typeof payload?.message === "string" ? payload.message : `HTTP ${response.status}`);
	}
}
function formatArtifactTime(value) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "";
	try {
		return date.toLocaleString();
	} catch {
		return value;
	}
}
const OVERVIEW_TAB = "__overview__";
function artifactTabKey(item) {
	return `${item.conversationId}:${item.fileName}`;
}
function artifactTitle(item) {
	return item.title.trim() || item.fileName;
}
function artifactsTabStyle(isActive) {
	return {
		border: "none",
		borderBottom: isActive ? "2px solid var(--dsw-alias-brand-primary)" : "2px solid transparent",
		borderRadius: 0,
		background: "transparent",
		color: isActive ? "var(--dsw-alias-label-primary, #1f2329)" : "var(--dsw-alias-label-secondary, #6b7280)",
		cursor: "pointer",
		fontFamily: "inherit",
		fontSize: 13,
		fontWeight: isActive ? 600 : 400,
		lineHeight: "20px",
		padding: "8px 12px",
		whiteSpace: "nowrap",
		maxWidth: 260,
		overflow: "hidden",
		textOverflow: "ellipsis",
		flex: "none"
	};
}
/** HTML 报告产物页：顶部为「总览 + 每个产物一个 tab」，点开 tab 直接内嵌预览。 */
function ArtifactsPage({ t, active = true }) {
	const [artifacts, setArtifacts] = (0, react.useState)([]);
	const [loading, setLoading] = (0, react.useState)(true);
	const [error, setError] = (0, react.useState)("");
	const [reload, setReload] = (0, react.useState)(0);
	const [activeTab, setActiveTab] = (0, react.useState)(OVERVIEW_TAB);
	(0, react.useEffect)(() => {
		if (!active) return void 0;
		const controller = new AbortController();
		setLoading(true);
		setError("");
		fetchStoredArtifacts(controller.signal).then((list) => {
			if (controller.signal.aborted) return;
			setArtifacts(list);
			setLoading(false);
		}).catch((reason) => {
			if (controller.signal.aborted) return;
			setError(reason instanceof Error ? reason.message : String(reason));
			setLoading(false);
		});
		return () => controller.abort();
	}, [active, reload]);
	(0, react.useEffect)(() => {
		if (activeTab !== OVERVIEW_TAB && !artifacts.some((item) => artifactTabKey(item) === activeTab)) setActiveTab(OVERVIEW_TAB);
	}, [artifacts, activeTab]);
	async function remove(item) {
		setError("");
		try {
			await removeStoredArtifact(item);
			setArtifacts((current$1) => current$1.filter((entry) => !(entry.conversationId === item.conversationId && entry.fileName === item.fileName)));
		} catch (reason) {
			setError(reason instanceof Error ? reason.message : String(reason));
		}
	}
	const current = activeTab === OVERVIEW_TAB ? void 0 : artifacts.find((item) => artifactTabKey(item) === activeTab);
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		style: {
			boxSizing: "border-box",
			height: "100%",
			display: "flex",
			flexDirection: "column",
			color: "var(--dsw-alias-label-primary, #1f2329)"
		},
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			style: {
				display: "flex",
				alignItems: "center",
				gap: 2,
				padding: "8px 14px 0",
				borderBottom: "1px solid var(--dsw-alias-border-l1)",
				overflowX: "auto",
				flex: "none"
			},
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					style: artifactsTabStyle(activeTab === OVERVIEW_TAB),
					onClick: () => setActiveTab(OVERVIEW_TAB),
					children: t("artifactsTabOverview")
				}),
				artifacts.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					title: artifactTitle(item),
					style: artifactsTabStyle(activeTab === artifactTabKey(item)),
					onClick: () => setActiveTab(artifactTabKey(item)),
					children: artifactTitle(item)
				}, artifactTabKey(item))),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					style: {
						...button,
						marginInlineStart: "auto",
						flex: "none"
					},
					disabled: loading,
					onClick: () => setReload((value) => value + 1),
					children: loading ? t("artifactsLoading") : t("artifactsRefresh")
				})
			]
		}), current ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			style: {
				flex: 1,
				minHeight: 0,
				display: "flex",
				flexDirection: "column"
			},
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: 10,
					padding: "8px 14px",
					borderBottom: "1px solid var(--dsw-alias-border-l1)",
					flex: "none"
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: {
							fontWeight: 600,
							minWidth: 0,
							overflow: "hidden",
							textOverflow: "ellipsis",
							whiteSpace: "nowrap"
						},
						children: artifactTitle(current)
					}),
					current.sourcePath && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: {
							...mono,
							...muted,
							minWidth: 0,
							overflow: "hidden",
							textOverflow: "ellipsis",
							whiteSpace: "nowrap"
						},
						children: current.sourcePath
					}),
					current.platformUrl && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
						style: {
							...outlineButton,
							marginInlineStart: "auto"
						},
						href: current.platformUrl,
						target: "_blank",
						rel: "noreferrer",
						children: t("artifactOpenInPlatform")
					})
				]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArtifactPreviewFrame, {
				src: `/api/ai-html-dashboard/artifact/html?conversationId=${encodeURIComponent(current.conversationId)}&fileName=${encodeURIComponent(current.fileName)}`,
				title: artifactTitle(current),
				t
			}, artifactTabKey(current))]
		}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			style: {
				flex: 1,
				minHeight: 0,
				overflowY: "auto",
				padding: "24px 32px"
			},
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					maxWidth: 880,
					margin: "0 auto"
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", {
						style: {
							margin: "0 0 6px",
							fontSize: 20,
							fontWeight: 600
						},
						children: t("artifactsPageTitle")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							...muted,
							marginBottom: 14
						},
						children: [t("artifactsPageHint"), artifacts.length > 0 ? ` · ${t("artifactsCount", { total: artifacts.length })}` : ""]
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							...card,
							marginBottom: 10,
							color: "var(--dsw-alias-state-error-primary, #dc2626)"
						},
						children: [
							t("artifactsLoadError"),
							": ",
							error
						]
					}),
					!loading && !error && artifacts.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: card,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							style: muted,
							children: t("artifactsEmpty")
						})
					}),
					artifacts.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							...card,
							marginBottom: 10
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									alignItems: "center",
									gap: 8,
									flexWrap: "wrap"
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									style: badge,
									children: t("artifactTypeHtml")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									style: {
										fontWeight: 600,
										wordBreak: "break-all"
									},
									children: artifactTitle(item)
								})]
							}),
							item.fileName && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								style: {
									...muted,
									marginTop: 4
								},
								children: item.fileName
							}),
							item.sourcePath && item.sourcePath !== item.fileName && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								style: {
									...mono,
									...muted,
									marginTop: 4
								},
								children: item.sourcePath
							}),
							item.createdAt && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								style: {
									...muted,
									marginTop: 4
								},
								children: formatArtifactTime(item.createdAt)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									gap: 8,
									flexWrap: "wrap",
									marginTop: 10
								},
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										style: button,
										onClick: () => setActiveTab(artifactTabKey(item)),
										children: t("artifactPreview")
									}),
									item.platformUrl && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
										style: outlineButton,
										href: item.platformUrl,
										target: "_blank",
										rel: "noreferrer",
										children: t("artifactOpenInPlatform")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										style: {
											...button,
											marginInlineStart: "auto"
										},
										onClick: () => void remove(item),
										children: t("artifactsRemove")
									})
								]
							})
						]
					}, artifactTabKey(item)))
				]
			})
		})]
	});
}
/** 独立安装时，产物页占用主面板并读取当前激活的面板状态。 */
function StandaloneArtifactsPage({ t, usePanelInfo }) {
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArtifactsPage, {
		t,
		active: usePanelInfo ? usePanelInfo((info) => info.activePanelId === PANEL_ID) : true
	});
}
function ArtifactsPanelIcon({ size }) {
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
				x: "3",
				y: "4",
				width: "18",
				height: "16",
				rx: "3",
				stroke: "currentColor",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
				d: "M3 9h18",
				stroke: "currentColor",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
				d: "M8 16v-3M12 16v-5M16 16v-2",
				stroke: "currentColor",
				strokeWidth: "1.6",
				strokeLinecap: "round"
			})
		]
	});
}
const REPORT_STYLE_STORAGE_KEY = "ai-html-dashboard.report-style.v1";
/** 与 dsh-ai-data-dashboard 共用「看板」菜单时，以它的样式存储作为客户端唯一来源。 */
const SHARED_REPORT_STYLE_STORAGE_KEY = "ai-dashboard.report-style.v1";
function readStoredReportStyle() {
	try {
		if (typeof localStorage === "undefined") return "";
		return normalizeReportStyle(localStorage.getItem(REPORT_STYLE_STORAGE_KEY));
	} catch {
		return "";
	}
}
function readSharedReportStyle() {
	try {
		if (typeof localStorage === "undefined") return "";
		return normalizeReportStyle(localStorage.getItem(SHARED_REPORT_STYLE_STORAGE_KEY));
	} catch {
		return "";
	}
}
async function reportStyleToHost(style) {
	try {
		await fetchWithRetry("/api/ai-html-dashboard/style", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({ style })
		});
	} catch {}
}
/** 聊天输入框工具行里的「报告风格」选择器：选中值会随 html_report_generate 拼进请求。 */
function ReportStyleSelect({ t }) {
	const [style, setStyle] = (0, react.useState)(readStoredReportStyle);
	(0, react.useEffect)(() => {
		reportStyleToHost(style);
	}, [style]);
	function change(next) {
		const normalized = normalizeReportStyle(next);
		setStyle(normalized);
		try {
			if (typeof localStorage !== "undefined") localStorage.setItem(REPORT_STYLE_STORAGE_KEY, normalized);
		} catch {}
	}
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
		title: t("styleSelectHint"),
		style: {
			display: "inline-flex",
			alignItems: "center",
			gap: 4,
			height: 24,
			padding: "0 4px 0 8px",
			borderRadius: 999,
			border: "0.5px solid var(--dsw-alias-border-l2)",
			background: "var(--dsw-alias-bg-layer-2)",
			color: "var(--dsw-alias-label-secondary, #5c6572)",
			fontSize: 12,
			lineHeight: "20px",
			whiteSpace: "nowrap",
			flex: "none"
		},
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("styleLabel") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
			"aria-label": t("styleLabel"),
			title: t("styleSelectHint"),
			value: style,
			onChange: (event) => change(event.target.value),
			style: {
				border: "none",
				outline: "none",
				background: "transparent",
				color: "var(--dsw-alias-label-primary, #1f2329)",
				fontFamily: "inherit",
				fontSize: 12,
				lineHeight: "20px",
				cursor: "pointer",
				maxWidth: 180
			},
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
				value: "",
				children: t("styleDefault")
			}), REPORT_STYLES.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
				value: item.id,
				children: t(item.id)
			}, item.id))]
		})]
	});
}
function apply(ctx) {
	registerHome(ctx);
	ctx.effect(startUpdates, name + ".updates");
	const sidebarRight = ctx.sidebarRight;
	const sidebarRightTabs = ctx.sidebarRightTabs;
	const locale$1 = ctx.locale;
	ctx.effect(() => locale$1.register(LOCALE_NAMESPACE, {
		zh: ZH_MESSAGES,
		en: EN_MESSAGES
	}), "ai-html-dashboard.locale");
	const boundT = locale$1.bind(LOCALE_NAMESPACE);
	const language = () => locale(locale$1.getSnapshot?.()?.active ?? locale$1.getLocale().active);
	const reportLocale = () => {
		try {
			const active = (locale$1.getSnapshot?.() ?? locale$1.getLocale())?.active;
			if (!active) return;
			fetchWithRetry("/api/ai-html-dashboard/locale", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ locale: active })
			}).catch(() => void 0);
		} catch {}
	};
	ctx.effect(() => {
		const unsubscribe = locale$1.subscribe?.(reportLocale);
		reportLocale();
		return () => {
			unsubscribe?.();
		};
	}, "ai-html-dashboard.locale-report");
	const openPreview = (target) => {
		if (!target.conversationId || !target.fileName) return;
		const address = `${ARTIFACT_RESOURCE_PREFIX}${encodeURIComponent(target.conversationId)}/${encodeURIComponent(target.fileName)}`;
		sidebarRight.openResource(address, {
			kind: ARTIFACT_TAB_KIND,
			params: target
		});
	};
	const toolViewSlots = ctx.slots;
	toolViewSlots.inject("tool.call.toolview", function* () {
		for (const view of VIEWS) yield toolViewSlots.register({
			name: "tool.call.toolview",
			key: view.key,
			locale: LOCALE_NAMESPACE,
			priority: -1
		}, makeView(view.titleKey, openPreview));
	});
	const slots = ctx.slots;
	slots.inject("conversation.chat.turnTail", () => slots.register({
		name: "conversation.chat.turnTail",
		id: "ai-html-dashboard/auth",
		locale: LOCALE_NAMESPACE
	}, (props) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AuthTurnTail, { ...props })));
	slots.inject("conversation.chat.turnTail", () => slots.register({
		name: "conversation.chat.turnTail",
		id: "ai-html-dashboard/artifacts",
		locale: LOCALE_NAMESPACE
	}, (props) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArtifactsTurnTail, {
		...props,
		openPreview,
		lang: language()
	})));
	ctx.effect(() => sidebarRightTabs.register({
		id: ARTIFACT_TAB_ID,
		kind: ARTIFACT_TAB_KIND,
		patterns: [`${ARTIFACT_RESOURCE_PREFIX}**`],
		keepMounted: true,
		title: () => boundT("artifactPreview")
	}), "ai-html-dashboard.artifact-tab");
	const sidebarSlots = ctx.slots;
	sidebarSlots.inject("sidebar.right.pane.tab", () => sidebarSlots.register({
		name: "sidebar.right.pane.tab",
		key: ARTIFACT_TAB_ID,
		locale: LOCALE_NAMESPACE
	}, ArtifactTabBody));
	sidebarSlots.inject("sidebar.right.pane.tab.title", () => sidebarSlots.register({
		name: "sidebar.right.pane.tab.title",
		key: ARTIFACT_TAB_ID,
		locale: LOCALE_NAMESPACE
	}, ArtifactTabTitle));
	const composerInputSlots = ctx.slots;
	const pluginSlots = ctx.slots;
	ctx.effect(() => {
		let disposed = false;
		let workbenchActive = false;
		let styleSyncActive = false;
		let standaloneDispose;
		let embeddedDispose;
		let styleDispose;
		const stopStandalone = () => {
			const stop = standaloneDispose;
			standaloneDispose = void 0;
			stop?.();
		};
		const startStandalone = () => {
			if (disposed || workbenchActive || standaloneDispose) return;
			const stopMain = pluginSlots.inject("main", () => pluginSlots.register({
				name: "main",
				key: PANEL_ID,
				locale: LOCALE_NAMESPACE
			}, (props) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StandaloneArtifactsPage, { ...props })));
			const stopSidebar = pluginSlots.inject("sidebar.panellist", () => pluginSlots.register({
				name: "sidebar.panellist",
				id: PANEL_ID,
				order: 20,
				locale: LOCALE_NAMESPACE,
				label: () => boundT("panelLabel")
			}, ArtifactsPanelIcon));
			standaloneDispose = () => {
				stopMain();
				stopSidebar();
			};
		};
		const stopStyleSelector = () => {
			const stop = styleDispose;
			styleDispose = void 0;
			stop?.();
		};
		const startStyleSelector = () => {
			if (disposed || styleSyncActive || styleDispose) return;
			styleDispose = composerInputSlots.inject("conversation.input.left", () => composerInputSlots.register({
				name: "conversation.input.left",
				id: "ai-html-dashboard-report-style",
				order: 20,
				locale: LOCALE_NAMESPACE
			}, (props) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ReportStyleSelect, { t: props.t })));
		};
		const stopWorkbench = pluginSlots.inject(DASHBOARD_REPORT_SLOT, () => {
			workbenchActive = true;
			stopStandalone();
			embeddedDispose = pluginSlots.register({
				name: DASHBOARD_REPORT_SLOT,
				locale: LOCALE_NAMESPACE
			}, (props) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArtifactsPage, {
				t: props.t,
				active: props.active !== false
			}));
			return () => {
				embeddedDispose?.();
				embeddedDispose = void 0;
				workbenchActive = false;
				startStandalone();
			};
		});
		const stopStyleSync = pluginSlots.inject(DASHBOARD_STYLE_SYNC_SLOT, () => {
			styleSyncActive = true;
			stopStyleSelector();
			reportStyleToHost(readSharedReportStyle());
			return () => {
				styleSyncActive = false;
				startStyleSelector();
			};
		});
		if (!workbenchActive) startStandalone();
		if (!styleSyncActive) startStyleSelector();
		return () => {
			disposed = true;
			stopWorkbench();
			stopStyleSync();
			embeddedDispose?.();
			embeddedDispose = void 0;
			stopStandalone();
			stopStyleSelector();
		};
	}, "ai-html-dashboard.shared-workbench");
	const pluginConfigSlots = ctx.slots;
	pluginConfigSlots.inject("plugins.bundle.config", () => pluginConfigSlots.register({
		name: "plugins.bundle.config",
		key: "dsh-ai-html-report",
		locale: LOCALE_NAMESPACE
	}, (props) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DomeryAccountSettings, {
		t: props.t,
		getLocaleId: () => {
			try {
				return locale$1.getLocale().active;
			} catch {
				return;
			}
		}
	}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Preferences, { t: { lang: language() } })] })));
	const activationSlots = ctx.slots;
	activationSlots.inject("plugins.bundle.activation", () => activationSlots.register({
		name: "plugins.bundle.activation",
		key: "dsh-ai-html-report",
		locale: LOCALE_NAMESPACE
	}, (props) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DomeryLoginPrompt, {
		t: props.t,
		onDismiss: props.onDismiss,
		packageName: props.packageName,
		getLocaleId: () => {
			try {
				return locale$1.getLocale().active;
			} catch {
				return;
			}
		}
	})));
}

//#endregion
exports.apply = apply;
exports.inject = inject;
exports.name = name;
return module.exports; } });