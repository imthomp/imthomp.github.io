import type { Links } from "./publications";

export interface Project extends Links {
	title: string;
	description: string;
	kind: string;
	featured?: boolean;
}

export const projects: Project[] = [
	{
		title: "vLLM Batch Invariance",
		description:
			"Measures whether vLLM returns the same output for a request regardless of its batch neighbors and prefix-cache state, and what vLLM's batch-invariant mode costs to guarantee it. Routing Linear layers to plain cuBLAS on Hopper kept 0 of 2,800 token mismatches while cutting the batch-32 throughput loss for Qwen2.5-7B-Instruct from 62.3% to 0.7% on an H100. The fix relies on cuBLAS behavior NVIDIA does not document as batch-invariant, so it may not carry over to future releases.",
		kind: "Systems research",
		code: "https://github.com/imthomp/vllm-batch-invariance",
		featured: true,
	},
	{
		title: "GLM-5.2/5.3 Research Review and Model Serving",
		description:
			"Serves roughly 700 GB GLM-5.2/5.3 checkpoints through an OpenAI-compatible vLLM API with eight-GPU tensor parallelism on SLURM, and orchestrates ten reviewer roles for paper review and pre-experiment red-teaming, with response validation, conditional retries, resumable execution, unit tests, and CI.",
		kind: "Engineering project",
		code: "https://github.com/imthomp/glm-research-review",
		featured: true,
	},
	{
		title: "Agentic MT",
		description:
			"Controlled study of when retrieval, multi-step reasoning, quality estimation, and iterative refinement help multilingual MT. Combines LaBSE/FAISS translation-memory retrieval, COMET-KIWI threshold routing, a translate, estimate, and refine loop, prompt traces, and cached outputs. Retrieval alone was the strongest condition for en→de and en→ha.",
		kind: "Research software",
		code: "https://github.com/imthomp/agentic-mt",
	},
];
