# Nano4M — Multimodal Foundation Model

The public project site introduces the Nano4M encoder–decoder, aligned visual and text tokens, iterative generation and distributed training. The COM-304 team study on structured masking has a dedicated section with its original benchmark values and contributor credits.

[Project website](https://zyadtajeddine.github.io/nano4m-site/) · [Team study](https://zyadtajeddine.github.io/nano4m-site/extension.html) · [EPFL VILAB reference](https://github.com/EPFL-VILAB/nanoMFM)

| Page | Content |
| --- | --- |
| `index.html` | Base model, architecture, generation, training, examples and sources |
| `extension.html` | Team study overview and quantitative results |
| `graphs.html` | Existing team charts |
| `code.html` | Team methods and credits |
| `slides.html`, `report.html` | Public slides and report outline |
| `nano4m.html` | Original model notes |
| `data.json` | Structured-masking variants and results |
| `assets/` | Original portfolio diagrams |

No build step is required. The legacy team pages load JSON over HTTP.

```bash
python -m http.server 8080
```

Open [localhost:8080](http://localhost:8080) or use the GitHub Pages deployment.

## Context and credits

This site documents the Nano4M educational model and a team extension from **EPFL COM-304 Foundation Models**. The separate team project was completed by Ayman Belbachir, Ali Tahri Hassani, Nour Alaoui Ismaili and Zyad Tajeddine. EPFL VILAB provides the teaching code and examples. The original 4M work is by EPFL and Apple. [EPFL reference](https://github.com/EPFL-VILAB/nanoMFM) · [4M research](https://4m.epfl.ch/)
