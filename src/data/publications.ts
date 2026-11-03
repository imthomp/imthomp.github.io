export interface Links {
	url?: string;
	code?: string;
	models?: string;
}

export interface Publication extends Links {
	title: string;
	description: string;
	role: "First author" | "Equal-contribution co-lead" | "Contributor";
	venue: string;
	status: "published" | "in-progress";
	featured?: boolean;
}

// Array order is display order within each status group.
export const publications: Publication[] = [
	{
		title: "AmanaMT: Translation Direction Predicts Automatic Metric Reliability",
		description:
			"Built a 730,748-segment study of 10 automatic MT metrics spanning 33 languages and three evaluation tiers, then audited the headline interpretation against expert MQM and crowd-DA evidence.",
		role: "First author",
		venue: "WMT 2026 @ EMNLP",
		status: "published",
		url: "https://www2.statmt.org/wmt26/pdf/2026.wmt-1.42.pdf",
		code: "https://github.com/byu-matrix-lab/amana-mt",
		featured: true,
	},
	{
		title: "Bringing Mapudungun into the Modern MT Ecosystem",
		description:
			"Trained and released 48 NLLB models for Mapudungun–Spanish across eight tokenization conditions, three model sizes, and both translation directions; later diagnosed a baseline language-tag confound and began corrective analysis.",
		role: "First author",
		venue: "AmericasNLP 2026 @ ACL",
		status: "published",
		url: "https://aclanthology.org/2026.americasnlp-6.16/",
		code: "https://github.com/byu-matrix-lab/mapudungun-nllb",
		models: "https://huggingface.co/collections/byumatrixlab/mapudungun-nllb",
	},
	{
		title: "Drawing Legs on a Snake: Meaning, Not Structure, for Chinese Characters a Pretrained MT Model Cannot Read",
		description:
			"Found that pretrained MT models can't represent many Chinese characters, and showed that a new embedding per missing character fixes names and ordinary words while radical-based decomposition never helps; proposed a dictionary-plus-pronunciation initialization for characters with no training data.",
		role: "First author",
		venue: "In preparation",
		status: "in-progress",
		code: "https://github.com/imthomp/subchar-mt",
	},
	{
		title: "Right Answer, Wrong Language: How Span F1 Changes Conclusions in Cross-Lingual QA Evaluation",
		description:
			"Multilingual needle-in-a-haystack tests score correct English answers as wrong. This artifact explains most of the non-Latin-script gap. It also manufactures cross-script transfer from fine-tuning and reshuffles MLQA rankings across 33 models in lm-evaluation-harness. We propose script-aware scoring as a drop-in fix.",
		role: "First author",
		venue: "In preparation",
		status: "in-progress",
		code: "https://github.com/imthomp/needle-in-a-haystack",
		featured: true,
	},
	{
		title: "Reward Reliability under Machine-Translation Optimization",
		description:
			"Audited MT reward models under best-of-N selection and offline contextual-bandit experiments, using expert MQM and cESA holdouts, frozen protocols, calibration checks, and source-traced statistics. A negative result: every tested reward eventually underperformed uniform selection in this setup.",
		role: "First author",
		venue: "In preparation",
		status: "in-progress",
	},
	{
		title: "Donor or Seed? Separating Donor Effects from Training Noise in Low-Resource Translation",
		description:
			"Shows that comparing donor languages for low-resource NLLB fine-tuning on single runs mostly measures seed noise. A donor × seed variance decomposition across six targets finds donor effects are real but small, and similarity proxies fail to predict them.",
		role: "Equal-contribution co-lead",
		venue: "In preparation",
		status: "in-progress",
	},
	{
		title: "Speech Registers for Multimodal MT",
		description:
			"Collaborative project applying source-token registration (Qu et al. 2025) to speech and text translation. My contribution: Whisper ASR and NLLB translation baselines on FLEURS and Europarl, COMET, BLEU, and WER scoring, and SLURM workflows for the experiments.",
		role: "Contributor",
		venue: "In preparation",
		status: "in-progress",
	},
];

export const published = publications.filter((p) => p.status === "published");
export const workingPapers = publications.filter((p) => p.status === "in-progress");
