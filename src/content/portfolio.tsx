import type { ReactNode } from "react";
import { MagneticLink } from "@/components/MagneticLink";
import aittaThroughput from "@/assets/aitta/aitta-throughput.webp";
import aittaPrefixCaching from "@/assets/aitta/aitta-prefix-caching.webp";
import aittaPrefillVsGeneration from "@/assets/aitta/aitta-prefill-vs-generation.webp";

export const skills = {
  "AI & Machine Learning": [
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "LLM performance evaluation",
    "Information Retrieval",
    "Machine Translation",
    "PyTorch & Neural Networks",
    "Coding agents",
  ],
  "HPC & Software Engineering": [
    "Python",
    "Git · Linux Command Line",
    "running things on AMD GPUs",
  ],
  "Linguistics & Communication": [
    "Theoretical Linguistics",
    "Computational Linguistics",
    "Technical Writing",
    "Mentoring",
  ],
};

export type Figure = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: ReactNode;
};

/** Selected achievements shown near the top of the page. `href`, `note` and `figures` are optional. */
export const highlights: {
  title: string;
  tag: string;
  when: string;
  blurb: ReactNode;
  note?: string;
  href?: string;
  figures?: Figure[];
}[] = [
  {
    title: "Optimising long-context LLM inference on Aitta",
    tag: "Adopted in Aitta",
    when: "Nov 2026 · vLLM · AMD MI250X",
    blurb: (
      <>
        Long prompts were making coding-agent workflows on Aitta impractically slow. I traced the
        problem to the attention path vLLM was selecting by default on AMD MI250X GPUs, then built a
        reproducible Slurm benchmark comparing it with explicitly selecting{" "}
        <code className="font-mono text-xs">TRITON_ATTN</code>. At 64k-token inputs, end-to-end
        output throughput (including prefill) was{" "}
        <strong className="font-medium text-foreground">3.2× higher</strong> for single requests and{" "}
        <strong className="font-medium text-foreground">2.9× higher</strong> at concurrency 16. vLLM
        also leaves prefix caching off by default for hybrid models like these, so I benchmarked
        turning it on: for follow-up turns that reuse a cached 126k-token conversation, median time
        to first token fell from about 36 s to 0.57 s.{" "}
        <strong className="font-medium text-foreground">
          Both recommendations were adopted in Aitta.
        </strong>
      </>
    ),
    note: "Controlled tests with Qwen models on one MI250X, synthetic prompts and short outputs. The figures compare configurations under these conditions; they are not production-wide measurements, and the caching gain applies to requests that hit a cached prefix.",
    figures: [
      {
        src: aittaThroughput,
        width: 1582,
        height: 988,
        alt: "Line chart of output throughput per request against input length from 1,000 to 250,000 tokens. TRITON_ATTN (solid lines) stays above the default attention backend (dashed lines) at both concurrency 1 and 16, and the gap widens with input length; at 64,000 tokens the measured ratio is 3.2× at concurrency 1 and 2.9× at concurrency 16. Only TRITON_ATTN has a result at 250,000 tokens.",
        caption: (
          <>
            End-to-end output throughput per request, including prefill (output tokens divided by
            median request time). Qwen3.6-35B-A3B on one MI250X (two GCDs), 256 output tokens,
            default attention backend (dashed) versus <code className="font-mono">TRITON_ATTN</code>{" "}
            (solid). The default backend has no result at 250k tokens, so no ratio is claimed there.
          </>
        ),
      },
      {
        src: aittaPrefixCaching,
        width: 1800,
        height: 720,
        alt: "Grouped bar chart on a log scale for Qwen3.6-35B-A3B and Qwen3.8-27B at 8k, 31k, 63k and 126k prompt tokens. Bars for caching off and caching on with a new prompt are similar, for example 36 and 40 seconds at 126k on Qwen3.6. Bars for follow-up turns with caching on are far lower: 0.57 seconds at 126k on Qwen3.6 and 1.3 seconds versus 118 on Qwen3.8.",
        caption: (
          <>
            Median time to first token (log scale) with prefix caching off, on for a new prompt, and
            on for a follow-up turn that reuses the cached conversation. Follow-ups become 6 to 94×
            faster; brand-new prompts do not benefit, and are slightly slower on the MoE model. vLLM
            0.26.0, <code className="font-mono">TRITON_ATTN</code>, one MI250X.
          </>
        ),
      },
      {
        src: aittaPrefillVsGeneration,
        width: 1585,
        height: 661,
        alt: "Two-panel chart. Left: median time to first token on a log scale rising with input length, lower for TRITON_ATTN than for the default backend at long inputs. Right: generation speed after the first token, which stays high for TRITON_ATTN at concurrency 1 (about 59 tokens per second at 64k) but falls to about 8 tokens per second with the default backend.",
        caption: (
          <>
            The same runs split in two: time to first token (left, log scale) and generation speed
            after the first token (right). With one request at 64k tokens,{" "}
            <code className="font-mono">TRITON_ATTN</code> generates about 59 tokens/s after prefill
            versus about 8 with the default backend. At concurrency 16, time to first token includes
            waiting for the other prompts in the batch.
          </>
        ),
      },
    ],
  },
  {
    title: "Industry onboarding guide, in use with every new customer",
    tag: "Adopted",
    when: "2026 · LUMI AI Factory",
    blurb:
      "Independently conceived, designed and wrote LUMI AI Factory's onboarding guide for industry teams new to HPC, from SSH and storage to containers, Slurm and billing. It is now published on the official LUMI AI Factory website and introduced to every new industry customer at their first meeting.",
    href: "https://arbruiser.github.io/LUMI_AIF_Onboarding/",
  },
  {
    title: "Technical lead, Agents on LUMI workshop",
    tag: "Workshop lead",
    when: "Oct 2026 · Nordic AI Factory Summit, Stockholm",
    blurb:
      "Led the technical side of a hands-on workshop co-delivered with a colleague: designed the content, structure and exercises, made the technical calls (including fallback inference), taught the sessions and troubleshot live for an international audience of AI Factory staff and practitioners.",
  },
  {
    title: "Staff exchange at NCHC, Taiwan",
    tag: "CSC Fellowship",
    when: "Dec 2026 · National Center for High-performance Computing",
    blurb:
      "Spent a staff exchange at NCHC through the CSC Fellowship Programme, learning how they run a large-scale LLM inference platform serving larger, more capable models, and discussing LUMI AI Factory and CSC with their teams. I came back with concrete ideas for making LLM inference at CSC faster and more capable.",
  },
];

export const experience = [
  {
    when: "Feb 2026 — present",
    title: "Junior Machine Learning Specialist · LUMI AI Factory",
    subtitle: "CSC — IT Center for Science",
    body: "Working across the full LLM lifecycle: fine-tuning, evaluation, LLM-as-a-judge, technical writing, user-guide creation, mentoring, and hands-on support to help industry teams get production value out of LUMI.",
  },
  {
    when: "Sep — Nov 2025",
    title: "Intern · Kielipankki",
    subtitle: "CSC — IT Center for Science",
    body: "Set up Federated Content Search for local corpora — refactored a Java Clarin FCS endpoint so the European search engine can query corpora hosted at CSC. Shipped despite a complex codebase and no prior Java experience.",
  },
];

/** `over` is the day after the event; the "upcoming" marker clears itself once that date passes. */
export const events = [
  {
    when: "Oct 2026",
    over: "2026-11-01",
    title: "Workshop: Agents on LUMI",
    subtitle: "Nordic AI Factory Summit · Stockholm",
    body: "Technical lead for a hands-on workshop on running coding and research agents against LLMs hosted on the LUMI supercomputer: designed the content and exercises, taught, and troubleshot live.",
  },
  {
    when: "Sep 2026",
    title: "Hackathon: An agent for HPC clusters",
    subtitle: "LRZ · Munich",
    body: "Built an agent that inspects an HPC system (hardware, modules, environment) and conditionally optimises code for whatever it finds it is running on.",
  },
  {
    when: "Jun 2026",
    title: "Talk: Aitta, the LUMI AI Factory inference platform",
    subtitle: "TPC Satellite Event 2026 · LRZ, Munich",
    body: "Presented Aitta, the inference platform developed by the LUMI AI Factory, and how it serves models on European HPC infrastructure.",
  },
];

export const lumiWork = [
  {
    title: "LUMI SSH Tunnel Coding Agent",
    blurb:
      "Built tooling that connects a local coding agent to an LLM running on LUMI via an SSH tunnel: your machine runs the agent while the model lives on the supercomputer.",
    href: "https://github.com/Arbruiser/LUMI-ssh-tunnel-coding-agent",
    extraLink: {
      label: "Companion blog: Connecting opencode to LUMI",
      href: "https://lumi-supercomputer.eu/connecting-opencode-to-lumi/",
    },
  },
  {
    title: "LUMI AI Guide: 10-LLM-inference",
    blurb:
      "Authored Chapter 10 for the official LUMI AI Guide: a practical walkthrough of vLLM inference on LUMI.",
    href: "https://github.com/Lumi-supercomputer/LUMI-AI-Guide",
  },
  {
    title: "LUMI AI Factory Onboarding",
    blurb:
      "Wrote a practical survival guide for industry teams (startups, SMEs, and enterprises) stepping onto LUMI for the first time. Covers SSH, the command line, CPUs vs. GPUs and storage tiers, Apptainer containers, Git, and Slurm, with no prior HPC experience assumed.",
    href: "https://github.com/Arbruiser/LUMI_AIF_Onboarding",
    extraLink: {
      label: "Onboarding website",
      href: "https://arbruiser.github.io/LUMI_AIF_Onboarding/",
    },
  },
  {
    title: "The Pragmatic Guide to LLMs",
    blurb:
      "Authored a pragmatic guide and deep-dive into LLM performance: how data moves between disk, VRAM and GPU cores, how KV-cache and context length actually cost you, and how to reason about prefill vs. decode throughput when serving LLMs.",
    href: "https://arbruiser.github.io/The-Pragmatic-Guide-to-LLMs/",
  },
  {
    title: "LUMI to Cloud Migration Guide (WIP)",
    blurb:
      "Drafted a comprehensive guide for migrating AI workloads from the LUMI supercomputer to cloud providers, detailing best practices and technical workflows.",
    href: "https://lumi-ai-factory.github.io/LUMI_to_Cloud/",
  },
  {
    title: "LUMI AIF Template",
    blurb:
      "Designed a page template for learning materials: experts only need to edit a Markdown file and host it on GitHub to get a ready-to-share website in LUMI AI Factory colours. Vibe-coded with Lovable.",
    href: "https://github.com/Arbruiser/LUMI_AIF_template",
  },
];

export const projects = [
  {
    title: "Retrieval-Augmented Generation in Phonology",
    blurb:
      "Built a RAG QA system in the specialised domain of phonology with LlamaIndex and OpenAI models, plus a custom benchmark dataset. Significantly outperforms non-RAG baselines.",
    tag: "MA Thesis",
    href: "https://helda.helsinki.fi/items/d71a36a2-50fe-46e8-8b35-110b416cd33f",
  },
  {
    title: "Kielipankki FCS Endpoint: European Search",
    blurb: (
      <>
        Refactored and shipped a Clarin Federated Content Search endpoint in Java for Kielipankki
        during my internship on the Kielipankki team at CSC, so Finnish language corpora are now
        queryable from the European federated search at{" "}
        <MagneticLink
          href="https://contentsearch.clarin.eu/"
          target="_blank"
          rel="noreferrer"
          className="items-center gap-1 text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
        >
          contentsearch.clarin.eu
        </MagneticLink>
        , despite a complex existing codebase and no prior Java experience.
      </>
    ),
    tag: "CSC internship",
    href: "https://github.com/CSCfi/Kielipankki-fcs-endpoint-ansible",
  },
  {
    title: "Medical-Domain Search Engine",
    blurb:
      "Led a team building a search engine over medical text — preprocessing, TF-IDF, Hugging Face medical NER, plotting and frontend integration.",
    tag: "Course project",
  },
  {
    title: "Russian → English Neural Machine Translation",
    blurb:
      "Trained a state-of-the-art NMT system from Russian to English for the Machine Translation course at the University of Helsinki.",
    tag: "Course project",
  },
  {
    title: "Cross-lingual Embedding Clustering",
    blurb:
      "Used a state-of-the-art LLM and an NMT model to produce and cluster multilingual embeddings, comparing semantic structure across languages.",
    tag: "Course project",
  },
  {
    title: "Annotated News Corpus: Biden vs Trump",
    blurb:
      "Coordinated a team that designed an annotation schema for references and evaluative language toward Biden and Trump in news articles.",
    tag: "Course project",
  },
];

export const education = [
  {
    when: "2023 - 2025",
    title: "University of Helsinki",
    subtitle: "MA, Linguistic Diversity & Digital Humanities (Language Technology)",
    note: "100% tuition fee waiver · GPA 4.3 / 5.0",
  },
  {
    when: "2022 - 2023",
    title: "Eötvös Loránd University",
    subtitle: "MA, English Studies (Theoretical Linguistics)",
    note: "Stipendium Hungaricum · GPA 4.57 / 5.0",
  },
  {
    when: "2019 - 2022",
    title: "Eötvös Loránd University",
    subtitle: "BA, Pedagogy (Organising & Developing Education)",
    note: "Stipendium Hungaricum · GPA 4.8 / 5.0",
  },
  {
    when: "2016 - 2018",
    title: "Odessa National University",
    subtitle: "BA, Philology (Germanic Languages & Literatures)",
    note: "Full Ukrainian government scholarship · GPA 91 / 100",
  },
];

export const languages = [
  { name: "Ukrainian 🇺🇦", level: "Native" },
  { name: "English 🇬🇧", level: "C2 (near-native)" },
  { name: "Hungarian 🇭🇺", level: "B2 (upper-intermediate)" },
];
