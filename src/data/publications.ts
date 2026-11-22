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
			"Published a 730,748-segment study of 10 automatic MT metrics across 33 languages and three annotation tiers. A correction in progress recomputes 725,566 segments with eight metrics and withdraws the headline direction claim: expert-MQM controls show that annotation protocol and label quality explain much of the apparent effect.",
		role: "First author",
		venue: "WMT 2026 @ EMNLP",
		status: "published",
		url: "https://aclanthology.org/2026.wmt-main.42/",
		code: "https://github.com/byu-matrix-lab/amana-mt",
		featured: true,
	},
	{
		title: "Bringing Mapudungun into the Modern MT Ecosystem",
		description:
			"Trained and released 48 NLLB models for Mapudungun–Spanish across eight tokenization conditions, three model sizes, and both translation directions. A correction in progress restores dropped target-language tags and finds that morphology-aware tokenization does not reliably outperform Standard BPE.",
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
			"Built frozen policy-relative audits for MT rewards across controlled best-of-N and contextual-bandit studies plus generative GRPO. In 7B language-generalization runs, hack calls held in 4/4 tasks (12/12 cells) and safe calls in 27/34 tasks after correcting and rerunning a rollout-padding artifact.",
		role: "First author",
		venue: "In preparation",
		status: "in-progress",
		code: "https://github.com/imthomp/mt-rl-policy-effects",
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
