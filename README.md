<h1 align="center">🔬 Awesome Auto Research</h1>

<p align="center">
  A curated list of open-source projects that automate scientific research — from literature review to idea generation, experiment execution, paper writing, and peer review.
</p>

<p align="center">
  <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
  &nbsp;·&nbsp; <a href="https://handsome-rich.github.io/Awesome-Auto-Research-Tools/"><b>Website</b></a>
  &nbsp;·&nbsp; <a href="README.md">English</a>
  &nbsp;·&nbsp; <a href="README_CN.md">中文</a>
  &nbsp;·&nbsp; <a href="#-table-of-contents">Browse tools</a>
  &nbsp;·&nbsp; <a href="#-contributing">Contribute</a>
</p>

<p align="center">
  <img src="fig/banner_research.jpg" alt="Illustrated scientific research workflow, from literature review to experiments and paper writing" width="800">
</p>

<sub>**📅 Star counts last verified: 2026-12-29**</sub>

---

## 📑 Table of Contents

<table width="100%">
  <tr>
    <td align="center" width="33%"><a href="#-autonomous-research-systems"><b>🧪 Autonomous Research Systems</b></a><br><sub>22 projects · Ideas, experiments & papers</sub></td>
    <td align="center" width="33%"><a href="#-deep-research--literature-synthesis"><b>📚 Deep Research & Literature Synthesis</b></a><br><sub>9 projects · Search, read & synthesize</sub></td>
    <td align="center" width="33%"><a href="#️-research-implementation--experimentation"><b>⚙️ Research Implementation & Experimentation</b></a><br><sub>13 projects · Code, run & optimize</sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="#️-academic-writing--communication"><b>✍️ Academic Writing & Communication</b></a><br><sub>5 projects · Write, illustrate & review</sub></td>
    <td align="center" width="33%"><a href="#-research-skills--plugin-collections"><b>🔧 Research Skills & Plugin Collections</b></a><br><sub>5 projects · Extend your research agent</sub></td>
    <td align="center" width="33%"><a href="#-awesome-lists--surveys"><b>📋 Awesome Lists & Surveys</b></a><br><sub>4 projects · Explore the research landscape</sub></td>
  </tr>
</table>

---

## 🧪 Autonomous Research Systems

> Multi-stage systems that autonomously handle several parts of the research loop, such as hypothesis generation, experimentation, analysis, and manuscript preparation.

| Project & Stars | Description | Framework & LLM APIs |
|---|---|---|
| [autoresearch](https://github.com/karpathy/autoresearch)<br><img src="https://img.shields.io/github/stars/karpathy/autoresearch?style=flat" alt="GitHub stars" height="20"> | By Andrej Karpathy. A minimal single-GPU research harness where an external coding agent repeatedly edits `train.py` and runs fixed five-minute nanochat experiments under instructions in `program.md`. | <b>Tools:</b> Custom (PyTorch, nanochat)<br><b>LLM APIs:</b> External coding agents such as Anthropic Claude Code and OpenAI Codex |
| [ARIS](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep)<br><img src="https://img.shields.io/github/stars/wanshuiyin/Auto-claude-code-research-in-sleep?style=flat" alt="GitHub stars" height="20"> | Research workflow skills with independent cross-model review loops, persistent research memory, idea discovery, experiment automation, proof audits, and paper writing; also available as a standalone CLI. [[paper]](https://arxiv.org/abs/2605.03042) | <b>Tools:</b> **Claude Code** / Codex CLI skills and plugins, ARIS-Code CLI, MCP, Zotero, Obsidian<br><b>LLM APIs:</b> Anthropic Claude, OpenAI Codex; alternative executors/reviewers via OpenAI-compatible APIs |
| [RD-Agent](https://github.com/microsoft/RD-Agent)<br><img src="https://img.shields.io/github/stars/microsoft/RD-Agent?style=flat" alt="GitHub stars" height="20"> | Microsoft. Research and development agents for data science, quant factor/model evolution, Kaggle automation, paper-to-code implementation, and LLM fine-tuning. [[paper]](https://arxiv.org/abs/2505.14738) | <b>Tools:</b> Custom + **LiteLLM**, Docker, Qlib<br><b>LLM APIs:</b> OpenAI, Azure OpenAI, DeepSeek; LiteLLM-supported providers |
| [AI-Scientist](https://github.com/SakanaAI/AI-Scientist)<br><img src="https://img.shields.io/github/stars/SakanaAI/AI-Scientist?style=flat" alt="GitHub stars" height="20"> | Sakana AI. Nature 2026. Template-based scientific discovery system that automates idea generation, coding, experiments, manuscript writing, and paper review. [[paper]](https://arxiv.org/abs/2408.06292) | <b>Tools:</b> Custom (templates, LaTeX pipeline)<br><b>LLM APIs:</b> OpenAI, Anthropic Claude, DeepSeek, Gemini, OpenRouter, open-weight models |
| [AutoResearchClaw](https://github.com/aiming-lab/AutoResearchClaw)<br><img src="https://img.shields.io/github/stars/aiming-lab/AutoResearchClaw?style=flat" alt="GitHub stars" height="20"> | UNC-Chapel Hill. 23-stage autonomous or human-in-the-loop research pipeline: idea → literature → domain-specific experiments → multi-agent review → LaTeX paper, with six intervention modes. [[paper]](https://arxiv.org/abs/2605.20025) | <b>Tools:</b> Custom pipeline, **OpenClaw** / ACP, Docker, LaTeX, OpenAlex, Semantic Scholar<br><b>LLM APIs:</b> OpenAI-compatible APIs (OpenRouter, DeepSeek, MiniMax); ACP-compatible coding agents |
| [AI-Scientist-v2](https://github.com/SakanaAI/AI-Scientist-v2)<br><img src="https://img.shields.io/github/stars/SakanaAI/AI-Scientist-v2?style=flat" alt="GitHub stars" height="20"> | Sakana AI. Nature 2026. Template-free scientific discovery system using progressive agentic tree search to generate hypotheses, run experiments, analyze results, and write manuscripts. [[paper]](https://arxiv.org/abs/2504.08066) | <b>Tools:</b> Custom (BFTS agentic tree search, AIDE)<br><b>LLM APIs:</b> OpenAI, Anthropic Claude (AWS Bedrock), Gemini |
| [claude-scholar](https://github.com/Galaxy-Dawn/claude-scholar)<br><img src="https://img.shields.io/github/stars/Galaxy-Dawn/claude-scholar?style=flat" alt="GitHub stars" height="20"> | Semi-automated academic research assistant covering literature review, coding, experiments, writing, publication, and project knowledge management, with separate coding-agent branches. | <b>Tools:</b> **Claude Code** / Codex CLI / Kimi Code CLI / OpenCode, Zotero MCP, Obsidian, LaTeX<br><b>LLM APIs:</b> Anthropic Claude, OpenAI (Codex), Moonshot Kimi; OpenCode-configured providers |
| [Agent Laboratory](https://github.com/SamuelSchmidgall/AgentLaboratory)<br><img src="https://img.shields.io/github/stars/SamuelSchmidgall/AgentLaboratory?style=flat" alt="GitHub stars" height="20"> | AMD and Johns Hopkins. EMNLP 2025 Findings. End-to-end autonomous research workflow with specialized agents for literature review, experimentation, and report writing. [[paper]](https://arxiv.org/abs/2501.04227) | <b>Tools:</b> Custom multi-agent (arXiv, HuggingFace, LaTeX)<br><b>LLM APIs:</b> OpenAI (o1/o3/GPT-4o), DeepSeek |
| [AI-Researcher](https://github.com/HKUDS/AI-Researcher)<br><img src="https://img.shields.io/github/stars/HKUDS/AI-Researcher?style=flat" alt="GitHub stars" height="20"> | HKU. NeurIPS 2025 Spotlight. Fully autonomous system covering literature review, hypothesis generation, algorithm implementation, and manuscript preparation. [[paper]](https://arxiv.org/abs/2505.18705) | <b>Tools:</b> Custom + **LiteLLM**, Docker, Gradio<br><b>LLM APIs:</b> OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter; LiteLLM-supported providers |
| [EvoScientist](https://github.com/EvoScientist/EvoScientist)<br><img src="https://img.shields.io/github/stars/EvoScientist/EvoScientist?style=flat" alt="GitHub stars" height="20"> | Self-evolving research assistant with six sub-agents for planning, research, coding, debugging, analysis, and writing; persistent memory and reusable skills across CLI/TUI, WebUI, and messaging channels. [[paper]](https://arxiv.org/abs/2603.08127) | <b>Tools:</b> **LangChain** + **LangGraph** + DeepAgents, MCP, Docker<br><b>LLM APIs:</b> Anthropic, OpenAI, Google Gemini, DeepSeek, MiniMax, NVIDIA NIM, OpenRouter; configurable providers |
| [OpenScience](https://github.com/synthetic-sciences/OpenScience)<br><img src="https://img.shields.io/github/stars/synthetic-sciences/OpenScience?style=flat" alt="GitHub stars" height="20"> | Synthetic Sciences. Open-source AI research workbench (desktop app and CLI) covering literature review, data analysis, code and experiments, and paper writing with built-in LaTeX; ships 250+ scientific skills and 30+ scientific databases. | <b>Tools:</b> Desktop app (macOS / Windows / Linux), npm CLI, scientific skills, built-in LaTeX<br><b>LLM APIs:</b> OpenScience Ace (20+ models); bring-your-own API keys or existing ChatGPT/Codex subscriptions; DeepSeek, GLM and local models |
| [Biomni](https://github.com/snap-stanford/Biomni)<br><img src="https://img.shields.io/github/stars/snap-stanford/Biomni?style=flat" alt="GitHub stars" height="20"> | Stanford. Science 2026. General-purpose biomedical AI agent that autonomously executes research tasks across biology and medicine, combining LLM reasoning, retrieval, and tool/code use. [[paper]](https://www.biorxiv.org/content/10.1101/2025.05.30.656746) | <b>Tools:</b> Custom biomedical agent + code execution, datalake, know-how library<br><b>LLM APIs:</b> Anthropic, OpenAI, Azure OpenAI, Gemini, Groq, AWS Bedrock, Ollama; custom OpenAI-compatible APIs |
| [DeepScientist](https://github.com/ResearAI/DeepScientist)<br><img src="https://img.shields.io/github/stars/ResearAI/DeepScientist?style=flat" alt="GitHub stars" height="20"> | Westlake University. ICLR 2026. Local-first autonomous research studio. Findings Memory + Bayesian optimization orchestrate baseline reproduction → branched experiments → LaTeX paper drafts. [[paper]](https://arxiv.org/abs/2509.26603) | <b>Tools:</b> Custom (Bayesian optimization, Findings Memory, Research Map), Git worktrees, LaTeX<br><b>LLM APIs:</b> Codex CLI, Claude Code, Kimi Code, OpenCode |
| [DATAGEN](https://github.com/zi-yue-1129/DATAGEN)<br><img src="https://img.shields.io/github/stars/zi-yue-1129/DATAGEN?style=flat" alt="GitHub stars" height="20"> | AI-driven multi-agent research assistant automating hypothesis generation, data analysis, visualization, and report writing. | <b>Tools:</b> **LangChain** + **LangGraph**, MCP, reusable skills, Firecrawl / fastCRW<br><b>LLM APIs:</b> OpenAI, Anthropic, Gemini, Ollama, Groq, Atlas Cloud, OrcaRouter |
| [AutoSci](https://github.com/PKU-DAIR/AutoSci)<br><img src="https://img.shields.io/github/stars/PKU-DAIR/AutoSci?style=flat" alt="GitHub stars" height="20"> | Peking University. Memory-centric research system spanning literature review, ideation, experiments, analysis, and writing, with guided method iteration and separate Codex/OpenCode preview branches. [[paper]](https://arxiv.org/abs/2605.31468) | <b>Tools:</b> Memory-centric agent framework, persistent knowledge graph, web dashboard<br><b>LLM APIs:</b> Claude Code; preview support for Codex and OpenCode |
| [K-Dense BYOK](https://github.com/K-Dense-AI/k-dense-byok)<br><img src="https://img.shields.io/github/stars/K-Dense-AI/k-dense-byok?style=flat" alt="GitHub stars" height="20"> | Local AI co-scientist for literature, data analysis, code execution, figures, and reports, with 177 scientific skills and a hash-chained lab notebook that records executed steps and artifacts. [[paper]](https://arxiv.org/abs/2610.00074) | <b>Tools:</b> Local-first workspace, Pi agent runtime, scientific skills, specialist agents, MCP, Ollama<br><b>LLM APIs:</b> OpenRouter; direct OpenAI, Anthropic, Gemini and other provider APIs; supported subscriptions; Ollama / OpenAI-compatible local servers |
| [InternAgent](https://github.com/InternScience/SageAgent)<br><img src="https://img.shields.io/github/stars/InternScience/SageAgent?style=flat" alt="GitHub stars" height="20"> | Shanghai AI Lab. InternAgent-1.5 coordinates hypothesis generation, experiments, scientific paper reproduction, and deep research, with persistent memory across discovery runs. [[paper]](https://arxiv.org/abs/2602.08990) | <b>Tools:</b> Custom discovery / deep-research pipeline, coding-agent experiment backends, persistent memory<br><b>LLM APIs:</b> OpenAI-compatible APIs, OpenRouter, Anthropic Claude |
| [Idea2Paper](https://github.com/AgentAlphaAGI/Idea2Paper)<br><img src="https://img.shields.io/github/stars/AgentAlphaAGI/Idea2Paper?style=flat" alt="GitHub stars" height="20"> | Its Idea2Story module builds a literature knowledge graph, retrieves research patterns, and refines raw ideas into structured research stories through anchored multi-agent review. [[paper]](https://arxiv.org/abs/2601.20833) | <b>Tools:</b> Custom multi-agent pipeline, knowledge graph, embedding retrieval, anchored review<br><b>LLM APIs:</b> Configurable LLM endpoints and OpenAI-compatible embeddings APIs |
| [NanoResearch](https://github.com/OpenRaiser/NanoResearch)<br><img src="https://img.shields.io/github/stars/OpenRaiser/NanoResearch?style=flat" alt="GitHub stars" height="20"> | End-to-end idea-to-paper pipeline with real local or SLURM experiments; Evo mode adapts reusable skills, memory, and routing across research runs. [[paper]](https://arxiv.org/abs/2605.10813) | <b>Tools:</b> Nine-stage pipeline, Evo skills/memory/policy loop, local/SLURM execution, LaTeX<br><b>LLM APIs:</b> OpenAI-compatible APIs; Claude Code |
| [AI-Scientist-v3](https://github.com/SakanaAI/AI-Scientist-v3)<br><img src="https://img.shields.io/github/stars/SakanaAI/AI-Scientist-v3?style=flat" alt="GitHub stars" height="20"> | Sakana AI. Treats coding agents as scientists: starting from a `task.md`, they propose ideas, run experiments, and iterate against the task rubric; the pipeline then runs baselines and ablations, a sealed final evaluation, and post-hoc analyses, and writes the paper. [[paper]](https://arxiv.org/abs/2610.18933) | <b>Tools:</b> `agsci` CLI, Hydra configs, Docker<br><b>LLM APIs:</b> Agent-dependent: Claude Code, Codex, Cursor, OpenCode, Gemini CLI, Pi |
| [data-to-paper](https://github.com/Technion-Kishony-lab/data-to-paper)<br><img src="https://img.shields.io/github/stars/Technion-Kishony-lab/data-to-paper?style=flat" alt="GitHub stars" height="20"> | Technion. NEJM AI 2025. Turns research datasets into transparent, traceable, and verifiable manuscripts, with agents for analysis, interpretation, literature search, and writing. [[paper]](https://arxiv.org/abs/2404.17605) | <b>Tools:</b> Multi-agent pipeline, code execution, LaTeX, Semantic Scholar<br><b>LLM APIs:</b> OpenAI API; optional DeepInfra |
| [Robin](https://github.com/Future-House/robin)<br><img src="https://img.shields.io/github/stars/Future-House/robin?style=flat" alt="GitHub stars" height="20"> | FutureHouse. Nature 2026. Multi-agent system for scientific discovery, coordinating literature research, data analysis, and experimental planning. [[paper]](https://arxiv.org/abs/2505.13400) | <b>Tools:</b> Multi-agent scientific discovery system, **LiteLLM**, Edison platform, Docker / Jupyter<br><b>LLM APIs:</b> LiteLLM-supported providers; Edison platform for literature and data-analysis agents |

[↑ Back to contents](#-table-of-contents)

## 📚 Deep Research & Literature Synthesis

> Projects focused on automated information gathering, literature review, and report generation.

| Project & Stars | Description | Framework & LLM APIs |
|---|---|---|
| [DeerFlow](https://github.com/bytedance/deer-flow)<br><img src="https://img.shields.io/github/stars/bytedance/deer-flow?style=flat" alt="GitHub stars" height="20"> | ByteDance. DeerFlow 2.0 super-agent harness for research, coding, and reports, with sub-agents, persistent memory, reusable skills, project workspaces, and scheduled tasks. | <b>Tools:</b> **LangChain** + **LangGraph**, MCP, extensible skills, sandboxes, InfoQuest<br><b>LLM APIs:</b> OpenAI-compatible APIs, OpenRouter, vLLM; Codex CLI and Claude Code-backed providers |
| [STORM](https://github.com/stanford-oval/storm)<br><img src="https://img.shields.io/github/stars/stanford-oval/storm?style=flat" alt="GitHub stars" height="20"> | Stanford. NAACL 2024. LLM-powered knowledge curation system that generates full-length Wikipedia-like articles with citations. Supports human-AI collaboration through Co-STORM (EMNLP 2024). [[paper]](https://arxiv.org/abs/2402.14207) | <b>Tools:</b> **DSPy** + **LiteLLM**, Streamlit<br><b>LLM APIs:</b> LiteLLM-supported providers; web search and custom document retrievers |
| [GPT Researcher](https://github.com/assafelovic/gpt-researcher)<br><img src="https://img.shields.io/github/stars/assafelovic/gpt-researcher?style=flat" alt="GitHub stars" height="20"> | Autonomous web and local-document research agent with source-tracked reports, PDF/Word/Markdown export, multi-agent workflows, and a coding-agent skill. | <b>Tools:</b> **LangGraph** / AG2, MCP, Claude Skill, FastAPI, NextJS<br><b>LLM APIs:</b> OpenAI, Anthropic Claude, Gemini; any OpenAI-compatible API |
| [Tongyi DeepResearch](https://github.com/Alibaba-NLP/DeepResearch)<br><img src="https://img.shields.io/github/stars/Alibaba-NLP/DeepResearch?style=flat" alt="GitHub stars" height="20"> | Alibaba. Open-weight Tongyi-DeepResearch-30B-A3B model for long-horizon information seeking, with ReAct and IterResearch-based heavy inference modes. [[paper]](https://arxiv.org/abs/2510.24701) | <b>Tools:</b> Custom (ReAct, IterResearch, GRPO RL); Serper, Jina, SandboxFusion<br><b>LLM APIs:</b> OpenAI-compatible, OpenRouter; Tongyi-30B-A3B, Dashscope/Bailian |
| [local-deep-research](https://github.com/LearningCircuit/local-deep-research)<br><img src="https://img.shields.io/github/stars/LearningCircuit/local-deep-research?style=flat" alt="GitHub stars" height="20"> | Local-first agentic research with dynamically selected web and academic search engines, a searchable document library, MCP integration, and per-user encrypted storage. | <b>Tools:</b> **LangChain** + **LangGraph**, FastAPI, FAISS, SQLCipher, SearXNG<br><b>LLM APIs:</b> Ollama, LM Studio, llama.cpp; OpenAI, Anthropic, Gemini, OpenRouter, Requesty; compatible endpoints |
| [PaperQA2](https://github.com/Future-House/paper-qa)<br><img src="https://img.shields.io/github/stars/Future-House/paper-qa?style=flat" alt="GitHub stars" height="20"> | FutureHouse. Agentic RAG for scientific literature and local documents, with iterative retrieval, contextual summarization, citations, and support for PDF text, tables, figures, and equations. [[paper]](https://arxiv.org/abs/2409.13740) | <b>Tools:</b> Custom agentic RAG + **LiteLLM**, Pydantic, tantivy, multimodal document readers<br><b>LLM APIs:</b> OpenAI, Anthropic, Gemini, Ollama, llama.cpp; any LiteLLM provider |
| [MiroThinker](https://github.com/MiroMindAI/MiroThinker)<br><img src="https://img.shields.io/github/stars/MiroMindAI/MiroThinker?style=flat" alt="GitHub stars" height="20"> | MiroMind AI. Open-weight deep research agent models (MiroThinker-1.7, 30B and 235B) with a 256K context window and up to 300 tool calls per task, released with the agent framework and benchmark evaluation code. [[paper]](https://arxiv.org/abs/2511.11793) | <b>Tools:</b> MiroFlow agent framework, SGLang / vLLM, Serper, Jina, E2B<br><b>LLM APIs:</b> MiroThinker open-weight models; OpenAI and Anthropic clients |
| [OpenScholar](https://github.com/AkariAsai/OpenScholar)<br><img src="https://img.shields.io/github/stars/AkariAsai/OpenScholar?style=flat" alt="GitHub stars" height="20"> | University of Washington and Ai2. Nature 2026. Retrieval-augmented scientific question answering with self-reflective generation and source-grounded citations; releases inference, retriever, and OpenScholar-8B training code. [[paper]](https://arxiv.org/abs/2411.14199) | <b>Tools:</b> Custom RAG, HuggingFace / PyTorch, torchtune training, retriever and reranker<br><b>LLM APIs:</b> OpenAI (GPT-4o), Llama 3.1 8B (self-hosted); Semantic Scholar API, You.com |
| [OpenResearcher](https://github.com/TIGER-AI-Lab/OpenResearcher)<br><img src="https://img.shields.io/github/stars/TIGER-AI-Lab/OpenResearcher?style=flat" alt="GitHub stars" height="20"> | University of Waterloo and Texas A&M. EMNLP 2026. Open deep-research training and inference recipe releasing the OpenResearcher-30B-A3B model, 96K agent trajectories, browser tools, and benchmark evaluation code. [[paper]](https://arxiv.org/abs/2603.20278) | <b>Tools:</b> Megatron-LM (training), vLLM (serving), HuggingFace, Tevatron, BM25 + Qwen3-Embedding, Serper<br><b>LLM APIs:</b> OpenResearcher-30B-A3B (open-weight release); OpenAI API (scoring) |

[↑ Back to contents](#-table-of-contents)

## ⚙️ Research Implementation & Experimentation

> Coding, orchestration, and experiment-optimization systems that implement research ideas and run iterative empirical loops.

| Project & Stars | Description | Framework & LLM APIs |
|---|---|---|
| [OpenHands](https://github.com/OpenHands/OpenHands)<br><img src="https://img.shields.io/github/stars/OpenHands/OpenHands?style=flat" alt="GitHub stars" height="20"> | Self-hosted developer control center for coding agents and automations. Agent Canvas runs agents across local, remote, and cloud backends and schedules reusable workflows. | <b>Tools:</b> Agent Canvas, OpenHands Agent Server / SDK, ACP, Docker<br><b>LLM APIs:</b> Configurable LLM providers; Claude Code, Codex, Gemini, and ACP-compatible agents |
| [Aider](https://github.com/Aider-AI/aider)<br><img src="https://img.shields.io/github/stars/Aider-AI/aider?style=flat" alt="GitHub stars" height="20"> | AI pair programming in your terminal. Uses repository maps for code context, edits multiple files, and integrates with Git, linting, and tests. | <b>Tools:</b> AI pair-programming CLI, **LiteLLM**, repository maps, Git integration<br><b>LLM APIs:</b> Anthropic, OpenAI, Gemini, DeepSeek, OpenRouter, Ollama; OpenAI-compatible APIs |
| [DeepCode](https://github.com/HKUDS/DeepCode)<br><img src="https://img.shields.io/github/stars/HKUDS/DeepCode?style=flat" alt="GitHub stars" height="20"> | HKU. Coding agent for research reproduction and software engineering. Its Paper2Code workflow carries papers and reference repositories through planning, implementation, and experiment-based verification, with resumable sessions and parallel agents. [[paper]](https://arxiv.org/abs/2512.07921) | <b>Tools:</b> Custom agent harness, shared local service, TUI / Desktop / Web, Skills, MCP, Git worktrees<br><b>LLM APIs:</b> OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter, Ollama, vLLM; OpenAI-compatible APIs |
| [mini-swe-agent](https://github.com/SWE-agent/mini-swe-agent)<br><img src="https://img.shields.io/github/stars/SWE-agent/mini-swe-agent?style=flat" alt="GitHub stars" height="20"> | Princeton and Stanford. Minimal coding agent from the SWE-bench / SWE-agent team that has superseded [SWE-agent](https://github.com/SWE-agent/SWE-agent): bash-only actions, a linear message history, and sandboxed execution make it a simple baseline for agent experiments. | <b>Tools:</b> Python CLI, **LiteLLM**, Docker / Podman / Singularity<br><b>LLM APIs:</b> LiteLLM-supported providers; OpenRouter, Portkey |
| [OpenEvolve](https://github.com/algorithmicsuperintelligence/openevolve)<br><img src="https://img.shields.io/github/stars/algorithmicsuperintelligence/openevolve?style=flat" alt="GitHub stars" height="20"> | Open-source implementation of Google DeepMind's AlphaEvolve. LLMs mutate programs, and MAP-Elites with island populations evolves them against a user-defined evaluator for algorithm discovery and code optimization. | <b>Tools:</b> Evolutionary search (MAP-Elites, islands), Python library / CLI, Docker<br><b>LLM APIs:</b> OpenAI-compatible APIs; Claude Code, GitHub Copilot, and Codex CLIs |
| [ClawTeam](https://github.com/HKUDS/ClawTeam)<br><img src="https://img.shields.io/github/stars/HKUDS/ClawTeam?style=flat" alt="GitHub stars" height="20"> | HKU. Multi-agent orchestration for parallel experiments and coding tasks. CLI agents coordinate through shared task state and messages, while Git worktrees isolate changes; includes an autoresearch swarm example. | <b>Tools:</b> Python CLI, tmux, Git worktrees, shared tasks, file / ZeroMQ transport<br><b>LLM APIs:</b> Agent-dependent: Claude Code, Codex, OpenClaw, Cursor, Gemini CLI, and other CLI agents |
| [Paper2Code](https://github.com/going-doer/Paper2Code)<br><img src="https://img.shields.io/github/stars/going-doer/Paper2Code?style=flat" alt="GitHub stars" height="20"> | KAIST. ICLR 2026. Converts machine-learning papers into runnable codebases through planning, analysis, and generation agents. [[paper]](https://arxiv.org/abs/2504.17192) | <b>Tools:</b> Multi-agent planning, analysis, and code generation; vLLM<br><b>LLM APIs:</b> OpenAI; open-weight models through vLLM |
| [Paper2Agent](https://github.com/jmiao24/Paper2Agent)<br><img src="https://img.shields.io/github/stars/jmiao24/Paper2Agent?style=flat" alt="GitHub stars" height="20"> | Stanford. Nature 2026. Turns research papers and their codebases into MCP servers and reusable skills, exposing scientific methods, data, and workflows as callable tools. [[paper]](https://arxiv.org/abs/2509.06917) | <b>Tools:</b> Agent Skills, parallel specialist agents, MCP, paper / codebase analysis<br><b>LLM APIs:</b> Agent-dependent: Claude Code, Codex, and other skill-compatible coding agents |
| [DeepResearchAgent](https://github.com/SkyworkAI/DeepResearchAgent)<br><img src="https://img.shields.io/github/stars/SkyworkAI/DeepResearchAgent?style=flat" alt="GitHub stars" height="20"> | Skywork. Composable self-evolving agent runtime that registers agents, tools, environments, and memory as versioned resources and tracks proposed, assessed, and committed improvements. | <b>Tools:</b> Custom (RSPL / SEPL self-evolution protocol), MMEngine configs, persistent memory, versioned resources<br><b>LLM APIs:</b> OpenRouter, OpenAI, Anthropic, Google Gemini; configurable API bases |
| [AIDE](https://github.com/WecoAI/aideml)<br><img src="https://img.shields.io/github/stars/WecoAI/aideml?style=flat" alt="GitHub stars" height="20"> | Weco AI. Open-source reference implementation of AIDE. Searches a tree of candidate ML programs, using execution results and a user-defined metric to guide drafting, debugging, and improvement. [[paper]](https://arxiv.org/abs/2502.13138) | <b>Tools:</b> Agentic tree search, Python CLI, Streamlit, Docker<br><b>LLM APIs:</b> OpenAI, Anthropic, Gemini; OpenAI-compatible local models such as Ollama |
| [ShinkaEvolve](https://github.com/SakanaAI/ShinkaEvolve)<br><img src="https://img.shields.io/github/stars/SakanaAI/ShinkaEvolve?style=flat" alt="GitHub stars" height="20"> | Sakana AI. ICLR 2026. Evolves programs for scientific discovery, with an ensemble of LLMs as mutation operators, a solution archive shared across islands, and parallel evaluation locally or on Slurm. [[paper]](https://arxiv.org/abs/2509.19349) | <b>Tools:</b> Evolutionary search, Python CLI, Hydra, WebUI, Agent Skills, Slurm<br><b>LLM APIs:</b> OpenAI, Anthropic, Gemini, DeepSeek; OpenAI-compatible local models; Codex and Claude through a headless CLI |
| [MLE-agent](https://github.com/MLSysOps/MLE-agent)<br><img src="https://img.shields.io/github/stars/MLSysOps/MLE-agent?style=flat" alt="GitHub stars" height="20"> | ML engineering agent for baseline construction, local execution, debugging, and Kaggle workflows, with code retrieval and project reports. | <b>Tools:</b> Python CLI, Kaggle, code RAG, local execution<br><b>LLM APIs:</b> OpenAI, Anthropic, Gemini, DeepSeek, Mistral, Ollama, vLLM; optional LiteLLM |
| [CORAL](https://github.com/Human-Agent-Society/CORAL)<br><img src="https://img.shields.io/github/stars/Human-Agent-Society/CORAL?style=flat" alt="GitHub stars" height="20"> | COLM 2026. Infrastructure for autoresearch-style experiment loops. Parallel coding agents share findings and reusable skills, while graders evaluate attempts; supports multi-island exploration and migration. [[paper]](https://arxiv.org/abs/2604.01658) | <b>Tools:</b> Multi-agent Git worktrees, graders, shared state, Docker, optional **LiteLLM**<br><b>LLM APIs:</b> Claude Code, OpenCode, Codex, Cursor Agent, Kiro; optional LiteLLM gateway |

[↑ Back to contents](#-table-of-contents)

## ✍️ Academic Writing & Communication

> Tools focused on reading, polishing, illustrating, presenting, and responding to reviews for scientific work.

| Project & Stars | Description | Framework & LLM APIs |
|---|---|---|
| [GPT Academic](https://github.com/binary-husky/gpt_academic)<br><img src="https://img.shields.io/github/stars/binary-husky/gpt_academic?style=flat" alt="GitHub stars" height="20"> | Academic front end for LLM chat, with one-click plugins that translate arXiv and LaTeX papers, polish manuscripts, check grammar, and summarize or translate PDFs. Supports custom plugins. | <b>Tools:</b> Gradio, LaTeX, Python plugins, Docker<br><b>LLM APIs:</b> OpenAI, Anthropic, Gemini, Qwen, GLM, DeepSeek, OpenRouter, Ollama; local models such as ChatGLM |
| [ChatPaper](https://github.com/kaixindelele/ChatPaper)<br><img src="https://img.shields.io/github/stars/kaixindelele/ChatPaper?style=flat" alt="GitHub stars" height="20"> | Uses ChatGPT to summarize arXiv and local PDF papers, translate and polish manuscripts, analyze reviews, and draft reviewer responses. | <b>Tools:</b> PyMuPDF, arxiv.py, Flask, Gradio, Docker<br><b>LLM APIs:</b> OpenAI |
| [PaperOrchestra](https://github.com/google-research/paper-orchestra)<br><img src="https://img.shields.io/github/stars/google-research/paper-orchestra?style=flat" alt="GitHub stars" height="20"> | Google. COLM 2026. Multi-agent pipeline that turns an idea and experiment logs into a LaTeX manuscript, with agents for outlining, literature review, section writing, refinement, and plotting. [[paper]](https://arxiv.org/abs/2604.05018) | <b>Tools:</b> Python CLI, Streamlit demo, LaTeX conference templates, Semantic Scholar API<br><b>LLM APIs:</b> Google Gemini, OpenAI |
| [PaperBanana](https://github.com/dwzhu-pku/PaperBanana)<br><img src="https://img.shields.io/github/stars/dwzhu-pku/PaperBanana?style=flat" alt="GitHub stars" height="20"> | Peking University and Google. ICML 2026 Spotlight. Reference-driven academic illustration framework with Retriever, Planner, Stylist, Visualizer, and Critic agents. Iteratively generates diagrams and plots from scientific content, with configurable vision-language and image models. [[paper]](https://arxiv.org/abs/2601.23265) | <b>Tools:</b> Five-agent illustration pipeline, Gradio, Streamlit, OpenRouter<br><b>LLM APIs:</b> Google Gemini; OpenAI, Anthropic, and other providers through OpenRouter |
| [Paper2Poster](https://github.com/Paper2Poster/Paper2Poster)<br><img src="https://img.shields.io/github/stars/Paper2Poster/Paper2Poster?style=flat" alt="GitHub stars" height="20"> | NeurIPS 2025. Converts a paper PDF into an editable academic poster (`.pptx`). Also provides a lightweight coding-agent skill for preparing poster-ready content. [[paper]](https://arxiv.org/abs/2505.21497) | <b>Tools:</b> Multi-agent pipeline, editable PowerPoint output, vLLM, Docker<br><b>LLM APIs:</b> OpenAI; open-weight language and vision models through vLLM |

[↑ Back to contents](#-table-of-contents)

## 🔧 Research Skills & Plugin Collections

> Reusable skill sets and plugin ecosystems that integrate with coding agents (Claude Code, Codex, Gemini CLI, etc.) to enable research workflows.

| Project & Stars | Description | Framework & LLM APIs |
|---|---|---|
| [scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills)<br><img src="https://img.shields.io/github/stars/K-Dense-AI/scientific-agent-skills?style=flat" alt="GitHub stars" height="20"> | 177 scientific and research skills covering biology, chemistry, medicine, physics, engineering, Earth science, data analysis, and scientific communication, with reusable guidance for packages, databases, and workflows. [[paper]](https://arxiv.org/abs/2609.00065) | <b>Tools:</b> Agent Skills / Agent Plugins, scientific Python libraries, scientific databases<br><b>LLM APIs:</b> Agent-agnostic: Claude Code, Cursor, Codex, Google Antigravity, and compatible hosts |
| [AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs)<br><img src="https://img.shields.io/github/stars/Orchestra-Research/AI-Research-SKILLs?style=flat" alt="GitHub stars" height="20"> | 98 skills across 23 categories for the AI research lifecycle, including an autoresearch orchestration layer, ideation, training, evaluation, experiments, and paper writing. | <b>Tools:</b> Agent Skills, DeepSpeed, vLLM, LangChain, W&B, MLflow<br><b>LLM APIs:</b> Agent-agnostic: Claude Code, Codex, Gemini CLI, OpenCode, and compatible hosts |
| [zotero-mcp](https://github.com/54yyyu/zotero-mcp)<br><img src="https://img.shields.io/github/stars/54yyyu/zotero-mcp?style=flat" alt="GitHub stars" height="20"> | Connects a Zotero library to AI assistants to search, read, annotate, and add papers, with optional semantic search. Ships as an MCP server, a CLI with an agent skill, and a chat panel inside Zotero. | <b>Tools:</b> MCP, Python CLI, Agent Skills, Zotero plugin<br><b>LLM APIs:</b> Agent-agnostic: Claude, ChatGPT, Codex, Cursor, and compatible hosts |
| [arxiv-mcp-server](https://github.com/blazickjp/arxiv-mcp-server)<br><img src="https://img.shields.io/github/stars/blazickjp/arxiv-mcp-server?style=flat" alt="GitHub stars" height="20"> | Local MCP server for arXiv literature work: search papers, read the original LaTeX section by section, export BibTeX, explore citation graphs, and watch topics for new papers. | <b>Tools:</b> MCP, arXiv API, Semantic Scholar API, bundled research skill<br><b>LLM APIs:</b> Agent-agnostic: Claude Code, Codex, VS Code, Kiro, and compatible hosts |
| [OpenClaw-Medical-Skills](https://github.com/FreedomIntelligence/OpenClaw-Medical-Skills)<br><img src="https://img.shields.io/github/stars/FreedomIntelligence/OpenClaw-Medical-Skills?style=flat" alt="GitHub stars" height="20"> | 869 medical and scientific skills spanning clinical reports, genomics, drug discovery, bioinformatics, structural biology, and biomedical databases, aggregated from multiple skill collections. | <b>Tools:</b> Agent Skills, **OpenClaw** / **NanoClaw**, biomedical tools and databases<br><b>LLM APIs:</b> Host-agent providers through OpenClaw / NanoClaw |

[↑ Back to contents](#-table-of-contents)

## 📋 Awesome Lists & Surveys

> Curated collections and survey papers on the auto-research landscape.

| Project & Stars | Description |
|---|---|
| [awesome-autoresearch](https://github.com/webfuse-com/awesome-autoresearch)<br><img src="https://img.shields.io/github/stars/webfuse-com/awesome-autoresearch?style=flat" alt="GitHub stars" height="20"> | Curated index of autonomous improvement loops and research agents inspired by Karpathy's autoresearch, including platform ports, domain adaptations, evaluations, and case studies. |
| [awesome-ai-for-science](https://github.com/ai4s-research/awesome-ai-for-science)<br><img src="https://img.shields.io/github/stars/ai4s-research/awesome-ai-for-science?style=flat" alt="GitHub stars" height="20"> | Curated list of AI tools, libraries, papers, datasets, and frameworks for scientific discovery across physics, chemistry, biology, and materials. |
| [Autonomous-Agents](https://github.com/tmgthb/Autonomous-Agents)<br><img src="https://img.shields.io/github/stars/tmgthb/Autonomous-Agents?style=flat" alt="GitHub stars" height="20"> | Curated collection of research papers on autonomous LLM agents. Covers multi-agent systems, scientific computing, robotics, and more. |
| [Awesome-Deep-Research](https://github.com/DavidZWZ/Awesome-Deep-Research)<br><img src="https://img.shields.io/github/stars/DavidZWZ/Awesome-Deep-Research?style=flat" alt="GitHub stars" height="20"> | Curated collection of agentic deep research products, open-source implementations, research papers, benchmarks, and applications; includes a position paper on reasoning-driven search. [[paper]](https://arxiv.org/abs/2506.18959) |

[↑ Back to contents](#-table-of-contents)

---

## 💡 How This Differs from General AI Agent Lists

This list focuses specifically on **automating the scientific research process** — not general-purpose AI agents. We include projects that target one or more stages of the research lifecycle:

```
📖 Literature Review → 💡 Idea Generation → 🔍 Novelty Check → 📐 Experiment Design →
💻 Code Implementation → 🚀 Experiment Execution → 📊 Result Analysis → ✍️ Paper Writing → 📝 Peer Review
```

General-purpose coding agents (OpenHands, Aider, mini-swe-agent) are included because they serve as critical infrastructure for the experiment execution stage.

---

## 🤝 Contributing

PRs welcome! Please ensure the project:

- Has **500+ GitHub stars**
- Is directly related to automating scientific research
- Is open-source, and either still maintained or the code of a published paper

Add the entry to both `README.md` and `README_CN.md`, in the same category, and link to the project as `https://github.com/owner/repo`. A check on your PR verifies this and the star count.

Please keep entries sorted by star count (descending) within each category.

---

## 📈 Star History

[View the interactive Star History chart](https://www.star-history.com/?repos=karpathy%2Fautoresearch%2COpenHands%2FOpenHands%2Cbytedance%2Fdeer-flow%2Cbinary-husky%2Fgpt_academic%2CK-Dense-AI%2Fscientific-agent-skills%2CAider-AI%2Faider%2Cstanford-oval%2Fstorm%2Cassafelovic%2Fgpt-researcher%2Cwanshuiyin%2FAuto-claude-code-research-in-sleep%2CAlibaba-NLP%2FDeepResearch&type=date)

---

## 📄 License

[CC0 1.0 Universal](LICENSE)
