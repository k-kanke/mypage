import type { Locale } from './config';

export type Messages = {
	meta: {
		title: string;
		description: string;
	};
	layout: {
		languageSwitcherLabel: string;
		languageName: Record<Locale, string>;
	};
	hero: {
		eyebrow: string;
		affiliation: string;
		hobbies: string;
		techInterests: string;
		primaryAction: string;
		linksAriaLabel: string;
	};
	nav: {
		ariaLabel: string;
		themeToggle: string;
	};
	timeline: {
		title: string;
		groups: Record<'work' | 'community' | 'education', string>;
		present: string;
		scrollHint: string;
	};
	articles: {
		title: string;
		empty: string;
		showMore: string;
		showLess: string;
	};
};

export const messages: Record<Locale, Messages> = {
	ja: {
		meta: {
			title: 'kanke | Portfolio',
			description: 'kankeのプロフィール、経歴、技術記事。',
		},
		layout: {
			languageSwitcherLabel: '言語切り替え',
			languageName: {
				ja: '日本語',
				en: 'English',
			},
		},
		hero: {
			eyebrow: 'Product Engineer',
			affiliation: '所属',
			hobbies: '趣味',
			techInterests: '興味ある技術',
			primaryAction: '経歴を見る',
			linksAriaLabel: 'リンク',
		},
		nav: { ariaLabel: 'ページ内ナビゲーション', themeToggle: 'ライト / ダークを切り替え' },
		timeline: {
			title: 'Experience',
			groups: { work: 'インターン', community: '登壇・受賞・イベント', education: '学歴' },
			present: '現在',
			scrollHint: 'スクロールで続きを見る',
		},
		articles: {
			title: 'Articles',
			empty: '`src/content/articles` に記事を追加するとここに表示されます。',
			showMore: 'もっと見る',
			showLess: '閉じる',
		},
	},
	en: {
		meta: {
			title: 'kanke | Portfolio',
			description: 'Profile, experience and writing by kanke.',
		},
		layout: {
			languageSwitcherLabel: 'Language switcher',
			languageName: {
				ja: 'Japanese',
				en: 'English',
			},
		},
		hero: {
			eyebrow: 'Product Engineer',
			affiliation: 'Affiliation',
			hobbies: 'Interests',
			techInterests: 'Tech interests',
			primaryAction: 'View experience',
			linksAriaLabel: 'Links',
		},
		nav: { ariaLabel: 'Page sections', themeToggle: 'Toggle light / dark theme' },
		timeline: {
			title: 'Experience',
			groups: { work: 'Internships', community: 'Talks, awards & events', education: 'Education' },
			present: 'Present',
			scrollHint: 'Scroll for more',
		},
		articles: {
			title: 'Articles',
			empty: 'Articles will appear here when you add markdown files to `src/content/articles`.',
			showMore: 'Show more',
			showLess: 'Show less',
		},
	},
};
