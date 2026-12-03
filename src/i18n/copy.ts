export const locales = ['en', 'zh-Hant'] as const;

export type Locale = (typeof locales)[number];

export type Copy = {
	metaTitle: string;
	metaDescription: string;
	langSwitchLabel: string;
	langSwitchHref: string;
	navHow: string;
	navCta: string;
	heroHeadline: string;
	heroSupport: string;
	heroPrimary: string;
	heroSecondary: string;
	pieceTitle: string;
	pieceSupport: string;
	pieceDetail1: string;
	pieceDetail2: string;
	practiceTitle: string;
	practiceSupport: string;
	practiceModes: string;
	privateTitle: string;
	privateSupport: string;
	privateProof: string;
	seedTitle: string;
	seedSupport: string;
	seedDisclaimer: string;
	exportTitle: string;
	exportSupport: string;
	exportFormats: string;
	closingTitle: string;
	closingSupport: string;
	closingCta: string;
	footerTagline: string;
	footerNote: string;
	footerCopy: string;
};

export const copy: Record<Locale, Copy> = {
	en: {
		metaTitle: 'Folio — private study copies on your phone',
		metaDescription:
			'Build private pieces, practise offline, and export to Anki or Quizlet. Studying never needs the network.',
		langSwitchLabel: '中文',
		langSwitchHref: '/zh-hant/',
		navHow: 'How it works',
		navCta: 'Coming soon',
		heroHeadline: 'Your private study copy, on this phone.',
		heroSupport:
			'Build a piece, practise recall or spelling offline, then export when you want a file — studying never needs the network.',
		heroPrimary: 'Coming soon',
		heroSecondary: 'See how a piece works',
		pieceTitle: 'A piece is your study copy',
		pieceSupport:
			'Name the fields you need. Fill rows. Set a recipe: what to ask, what to check, recall or spelling.',
		pieceDetail1: 'Start blank, or remix a seed onto this phone.',
		pieceDetail2: 'Edits stay on your copy. Remixing does not change the original.',
		practiceTitle: 'Practise without leaving the phone',
		practiceSupport:
			'Folio walks each row with your recipe. Check a response, show it without scoring, or move on. Turn on review misses to drill only what you got wrong last time.',
		practiceModes: 'Recall · Spelling',
		privateTitle: 'Studying stays on this phone',
		privateSupport:
			'Pieces are private. Studying and export do not use the network. A file leaves the device only when you share it.',
		privateProof: 'No account required to study or export.',
		seedTitle: 'Start from exam-prep writing lexis',
		seedSupport:
			'Remix a seed of formal and argument writing headwords — sense, pattern, and blanked example — then reshape it for your own prep.',
		seedDisclaimer: 'Original study material. Not an official or endorsed exam pack.',
		exportTitle: 'Leave with a file',
		exportSupport:
			'Share Folio JSON, Markdown, CSV, Anki text, or Quizlet text from the phone. Nothing is uploaded for you.',
		exportFormats: 'Folio · Markdown · CSV · Anki · Quizlet',
		closingTitle: 'Keep the piece on your phone',
		closingSupport: 'Folio is built for private study sessions first. The app is on the way.',
		closingCta: 'Coming soon',
		footerTagline: 'Private study copies for writing lexis.',
		footerNote: 'Original study material. Not affiliated with any exam board.',
		footerCopy: '© Folio',
	},
	'zh-Hant': {
		metaTitle: 'Folio — 手機上的私人溫習本',
		metaDescription:
			'建立私人 piece、離線練習，並匯出至 Anki 或 Quizlet。溫習過程不需網絡。',
		langSwitchLabel: 'English',
		langSwitchHref: '/',
		navHow: '運作方式',
		navCta: '即將推出',
		heroHeadline: '你的私人溫習本，就在這部手機上。',
		heroSupport:
			'建立一份 piece、離線練習回憶或拼寫，有需要再匯出檔案——溫習過程不需網絡。',
		heroPrimary: '即將推出',
		heroSecondary: '看看 piece 怎樣運作',
		pieceTitle: 'Piece 就是你的溫習本',
		pieceSupport: '自訂欄位、填入列，再設定 recipe：問甚麼、核對甚麼，回憶或拼寫。',
		pieceDetail1: '可從空白開始，或把 seed 改編到這部手機。',
		pieceDetail2: '改動只留在你這份副本；改編不會改動原文。',
		practiceTitle: '練習不必離開手機',
		practiceSupport:
			'Folio 按你的 recipe 逐列練習。核對答案、顯示但不計分，或直接下一題。開啟「重溫錯題」，只練上次答錯的列。',
		practiceModes: '回憶 · 拼寫',
		privateTitle: '溫習內容留在這部手機',
		privateSupport:
			'Piece 預設私人。溫習與匯出不需網絡；只有你主動分享時，檔案才會離開裝置。',
		privateProof: '溫習或匯出無需帳戶。',
		seedTitle: '由考試寫作詞彙開始',
		seedSupport:
			'改編一份正式與議論寫作用詞的 seed——詞義、句式、挖空例句——再改成你自己的溫習版本。',
		seedDisclaimer: '原創溫習材料，並非官方或認可考試教材。',
		exportTitle: '帶走一份檔案',
		exportSupport:
			'從手機分享 Folio JSON、Markdown、CSV、Anki 或 Quizlet 文字檔。系統不會代你上載。',
		exportFormats: 'Folio · Markdown · CSV · Anki · Quizlet',
		closingTitle: '把 piece 留在你的手機',
		closingSupport: 'Folio 先為私人溫習而設。應用程式即將推出。',
		closingCta: '即將推出',
		footerTagline: '寫作詞彙的私人溫習本。',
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
