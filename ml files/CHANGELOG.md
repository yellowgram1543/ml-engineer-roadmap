# ML Roadmap Upgrade Changelog

Summary of curriculum, engineering, and data upgrades across Tasks 1–17:

- **Phase 1 (Foundations):** Renamed `phase-03-deep-learning.md`; removed duplicated statistics modules `2.6.2–2.6.4` and consolidated unique material into Level 3 (`3.3`, `3.4`, `3.6`); added **0.10 Containers & CI** (Docker + GitHub Actions) to Level 0 (capstone → `0.11`); added **PySpark** basics & 5 GB benchmark to `1.3`; expanded `3.7` with **PGMs, MCMC (NUTS), variational inference (ELBO), and PyMC**.
- **Phase 2 (Core ML):** Added **5.6.4 Gaussian Mixtures & EM**, **5.6.5 HMMs & Kalman Filtering**, **AutoML baseline discipline** (`5.7.3`), **6.1.4 Learning Theory Essentials** (PAC, VC dimension, Hoeffding), and **Differential Privacy & Federated Learning** (`4.10`); promoted Level 5 serving stretch goal to acceptance criteria.
- **Phase 3 (Deep Learning):** Added **9.3.4 State-Space Models (S4/Mamba)**, **9.4.6 Sparse Mixture of Experts**, and **Chinchilla compute-optimal vs inference-optimal scaling** (`9.7.1`).
- **Phase 4 (Advanced ML & Research):** Added **11.7.4 Online & Continual Learning**, **11.11 Reinforcement Learning Foundations** (MDPs, Bellman, Q-learning, DQN), and **11.12 Policy Optimisation** (REINFORCE, GAE, PPO) (capstone → `11.13`).
- **Phase 5 (Specialization):** Added **13.12 Pretraining, Post-Training RL (RLHF/GRPO/RLVR), Reasoning Models & Test-Time Compute, and Synthetic Data** (capstone → `13.13`), plus **model merging** (`13.4.2`), **speculative decoding & PagedAttention/vLLM** (`13.10.1`), and **LLM interpretability** (`13.11`).
- **Phase 6 (Engineering):** Added **15.11 Cloud Platforms, Kubernetes & Terraform IaC** (capstone → `15.12`) and Cloud deployment criteria to the Phase 6 capstone.
- **Phase 7 (Career Prep) & Capstones:** Required public **Shipped** artefacts (README, Dockerfile, green CI, live API/demo) across L4–L16 and Phase 2–6 capstones; expanded Phase 7 drills and Appendix A to the **115-question master bank** with updated hints.
- **App Data, Durations & Migration:** Updated engineer-first role tracks (`General ML Engineer` jumps to L15 right after L8), recalibrated level/phase durations and theme labels, and added automatic Zustand v1→v2 progress ID migration (`idMigration.json`).
