# COVEX: Stateful Distributed Vision-Language Inference for Mobile CPS Applications

Pragya Sharma, Kang Yang, Mani Srivastava
Networked and Embedded Systems Laboratory, University of California, Los Angeles

**Project page:** https://nesl.github.io/covex-web/
**Status:** Manuscript under review.

COVEX is a scheduling framework that lets a fleet of mobile cyber-physical devices share one cloud-hosted vision-language model under strict deadlines. Each device answers every query with its own compact VLM, and the cloud model improves that answer only when its response arrives in time. COVEX jointly schedules query admission and the management of each device's cloud-held sensing history (its evidence), valuing every action by the timely improvement it brings over the device's own response. It runs beside an unmodified vLLM engine.

With 20 devices, COVEX attains 2.7× the gain in correct, on-time responses of the strongest of twelve stateful and stateless baselines, and its advantage widens as the fleet grows.

## Contents

- The project page, with the evaluation results, characterization measurements, and testbed description.
- `assets/fig/`: all result figures shown on the page.

The implementation of COVEX, the emulation harness, and the baseline policies will be released here.

## Citation

```bibtex
@misc{sharma2026covex,
  title  = {{COVEX}: Stateful Distributed Vision-Language Inference
            for Mobile {CPS} Applications},
  author = {Sharma, Pragya and Yang, Kang and Srivastava, Mani},
  year   = {2026},
  note   = {Manuscript under review}
}
```

## Contact

Pragya Sharma, pragyasharma@ucla.edu
