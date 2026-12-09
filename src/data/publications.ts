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
		title: "Form, Meaning, or Use? What a Pretrained Translation Model Needs to Learn a Character It Cannot Read",
		description:
			"NLLB cannot read 1,048 of the 3,500 most common Chinese characters, which affects 32% of test sentences. Adding one embedding row per character and training only that row on ten LLM-written example sentences recovers most of the gain from real parallel data. A character's parts don't help, and its dictionary definition recovers only about half: what teaches the model is seeing the character used.",
		role: "First author",
		venue: "In preparation",
		status: "in-progress",
		code: "https://github.com/imthomp/drawing-legs-on-a-snake",
	},
	{
		title: "Right Answer, Wrong Language: How Span F1 Changes Conclusions in Cross-Lingual QA Evaluation",
		description:
			"Span F1 gives no credit to answers in the question's language, even when they match a parallel reference. Rescoring published cross-lingual QA comparisons changes their conclusions: a reported English-passage advantage shrinks or reverses for nearly all open models, and a published post-training-versus-scale result traces to a prompt bug. Across 33 models in lm-evaluation-harness, language-aware scoring reorders MLQA rankings; we release drop-in tasks for it.",
		role: "First author",
		venue: "In preparation",
		status: "in-progress",
		code: "https://github.com/imthomp/right-answer-wrong-language",
		featured: true,
	},
	{
		title: "Auditing Translation Rewards Before Reinforcement Learning: What a Cheap Probe Clears, and What It Misses",
		description:
			"Reinforcement learning on quality-estimation rewards teaches translation models to exploit them, for example by answering in the wrong language. A cheap audit before training flags these exploits: it called MetricX-24's wrong-language collapse in Swahili and Zulu, and audit-guided guards beat the best single reward in a preregistered comparison. A preregistered confirmation on a new model family passed, though guarding every known failure works about as well.",
		role: "First author",
		venue: "In preparation",
		status: "in-progress",
		code: "https://github.com/imthomp/mt-rl-policy-effects",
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
