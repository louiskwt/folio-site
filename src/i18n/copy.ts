export const locales = ['en', 'zh-Hant'] as const;

export type Locale = (typeof locales)[number];

export type WhyItem = {
	title: string;
	body: string;
};

export type Copy = {
	metaTitle: string;
	metaDescription: string;
	homeLabel: string;
	langSwitchLabel: string;
	langSwitchHref: string;
	navHow: string;
	navCta: string;
	themeToggleLabel: string;
	navLabel: string;
	heroLead: string;
	statusHiddenTitle: string;
	statusLabel: string;
	statusLine: string;
	statusLink: string;
	whyTitle: string;
	why: WhyItem[];
	seedTitle: string;
	seedSupport: string;
	seedDisclaimer: string;
	footerTagline: string;
	footerNote: string;
	footerCopy: string;
};

export const copy: Record<Locale, Copy> = {
	en: {
		metaTitle: 'Folio — private study decks on your phone',
		metaDescription:
			'Build private decks, practise offline, and export to Anki or Quizlet. Studying never needs the network.',
		homeLabel: 'Home',
		langSwitchLabel: '中文',
		langSwitchHref: '/zh-hant/',
		navHow: 'How it works',
		navCta: 'Coming soon',
		themeToggleLabel: 'Toggle light and dark',
		navLabel: 'Primary',
		heroLead: 'Your private study decks, on this phone.',
		statusHiddenTitle: 'Get Folio',
		statusLabel: 'Coming soon',
		statusLine: 'private decks, offline practice, portable files.',
		statusLink: 'See how a deck works',
		whyTitle: 'Why Folio?',
		why: [
			{
				title: 'Private',
				body: 'Decks stay on this phone. Studying does not use the network.',
			},
			{
				title: 'Offline',
				body: 'Practise recall or spelling without an account or connection.',
			},
			{
				title: 'Yours',
				body: 'Name the fields, fill the cards, set the recipe.',
			},
			{
				title: 'Remix',
				body: 'Start blank, or remix a seed onto this phone. Edits stay on your deck.',
			},
			{
				title: 'Review',
				body: 'Drill misses — only cards whose latest attempt was wrong.',
			},
			{
				title: 'Portable',
				body: 'Export Folio JSON, Markdown, CSV, Anki, or Quizlet when you share a file.',
			},
		],
		seedTitle: 'Start from exam-prep writing lexis',
		seedSupport:
			'Remix a seed of formal and argument writing headwords — sense, pattern, and blanked example — then reshape it for your own prep.',
		seedDisclaimer: 'Original study material. Not an official or endorsed exam pack.',
		footerTagline: 'Private study decks for writing lexis.',
		footerNote: 'Original study material. Not affiliated with any exam board.',
		footerCopy: '© Folio',
	},
	'zh-Hant': {
		metaTitle: 'Folio — 手機上的私人溫習 deck',
		metaDescription:
			'建立私人 deck、離線練習，並匯出至 Anki 或 Quizlet。溫習過程不需網絡。',
		homeLabel: '首頁',
		langSwitchLabel: 'English',
		langSwitchHref: '/',
		navHow: '運作方式',
		navCta: '即將推出',
		themeToggleLabel: '切換淺色與深色',
		navLabel: '導覽',
		heroLead: '你的私人 deck，就在這部手機上。',
		statusHiddenTitle: '取得 Folio',
		statusLabel: '即將推出',
		statusLine: '私人 deck、離線練習、可帶走的檔案。',
		statusLink: '看看 deck 怎樣運作',
		whyTitle: '為何選擇 Folio？',
		why: [
			{
				title: '私人',
				body: 'Deck 留在這部手機。溫習過程不需網絡。',
			},
			{
				title: '離線',
				body: '練習回憶或拼寫，無需帳戶或連線。',
			},
			{
				title: '自訂',
				body: '自訂欄位、填入 card，再設定 recipe。',
			},
			{
				title: '改編',
				body: '可從空白開始，或把 seed 改編到這部手機。改動只留在你的 deck。',
			},
			{
				title: '重溫',
				body: '只練錯題——上次答錯的 card。',
			},
			{
				title: '可帶走',
				body: '分享時可匯出 Folio JSON、Markdown、CSV、Anki 或 Quizlet。',
			},
		],
		seedTitle: '由考試寫作詞彙開始',
		seedSupport:
			'改編一份正式與議論寫作用詞的 seed——詞義、句式、挖空例句——再改成你自己的溫習版本。',
		seedDisclaimer: '原創溫習材料，並非官方或認可考試教材。',
		footerTagline: '寫作詞彙的私人 deck。',
		footerNote: '原創溫習材料，與任何考試機構無關。',
		footerCopy: '© Folio',
	},
};

/** Prefer zh-Hant when the browser language is Traditional Chinese / Hong Kong; otherwise English. */
export function preferZhHant(languages: readonly string[]): boolean {
	for (const raw of languages) {
		const tag = raw.toLowerCase();
		if (tag.startsWith('zh-hant') || tag.startsWith('zh-hk') || tag.startsWith('zh-tw') || tag === 'zh-mo') {
			return true;
		}
	}
	return false;
}
