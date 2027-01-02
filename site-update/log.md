# Weekly update log

Newest run first. Each entry gives the date, what was added or changed, what was excluded and why, and what is pending.

## 2027-01-02 (local session)

[The evolution of regulation in Daisyworld](https://doi.org/10.5281/zenodo.25896159) (WP0288; Ruffini, Castaldo) became public today. It is listed at the top of /kt with its [code and data](https://github.com/giulioruffini/WP0288-daisyworld-regulation) and the simulator, and in News. The four Daisyworld pages and the simulator's Read me, which named the paper as in preparation under its earlier title, now cite the preprint; the simulator carries manual v1.5.2. `seen.json` is unchanged, so the next scheduled run reports WP0288 as new and already on the site.

## 2026-12-28 (scheduled run)

Retitled WP0218 on /kt and in News: version 0.5.0 (December 24, [version DOI](https://doi.org/10.5281/zenodo.25609878)) is titled "Stable Patterns under Information Exchange: The Algorithmic Persistence Balance" (formerly "What Flows When Information Is Conserved?"). The /kt entry keeps the [concept DOI](https://doi.org/10.5281/zenodo.21976830), states the version and the former title, and has a summary rewritten from the new abstract, which now centers on the proof of the Algorithmic Persistence Balance. A December News item announces the new title; the August News item and its link label name the new title.

WP0006 (Compositional Symmetry as Compression) has version 1.0.0 in Calliope with its PMLR 282 venue; /kt already lists the PMLR paper and its Zenodo concept DOI and states no version, so nothing changed. The paper is not in All Publications on /stimulation; whether a workshop proceedings paper with an arXiv preprint belongs there is left for Giulio.

Sources: Calliope (61 public records with Ruffini among the authors), the Paper Fox tracker (no new rows), PubMed in place of OpenAlex (2 records entered since October 29, both already listed: JAMA Network Open ADHD trial and the Entropy regulator paper), and the bioRxiv tool for the 11 listed preprints (api.openalex.org and api.biorxiv.org are blocked from the cloud environment). None of the preprints has a new journal version; the medRxiv depression trial reports its Molecular Psychiatry version, already listed.

Excluded: nothing. Pending: the question on WP0006 in All Publications.

## 2026-12-21 (scheduled run)

Added the [JAMA Network Open trial of home-based tDCS in children and adolescents with ADHD](https://doi.org/10.1001/jamanetworkopen.2026.46972) (9, e2646972, December 2026) to All Publications on /stimulation, with a summary from the PubMed abstract, and to News. Updated WP0184 to [version 0.5.2](https://doi.org/10.5281/zenodo.25297571) on /neuroscience, in All Publications and in News; the title is unchanged, and the summary still matches the current abstract.

Sources: Calliope (61 public records with Ruffini among the authors), the Paper Fox tracker, PubMed in place of OpenAlex (3 records entered since October 22; the two Entropy papers are already listed), and the bioRxiv tool for the 11 listed preprints (api.openalex.org and api.biorxiv.org are blocked from the cloud environment). None of the preprints has a new journal version. The medRxiv depression trial (2025.02.12.25322157) reports its Molecular Psychiatry version, which All Publications already lists under 2026; the 2025 section still also lists the preprint as a separate entry, left for the publication-list cleanup in todo.md.

Excluded: nothing new. Pending: nothing new.

## 2026-12-18 (local publication)

The [December preprint of WP0185](https://doi.org/10.5281/zenodo.25395408) includes the supplement. News and the two research lists now show version 0.14.0 with seven authors. The concept DOI resolves to this version. The [interactive essay](https://www.giulioruffini.com/blogs/the-beat-between-two-currents-blog.html) links to the specific version and its [own print edition](https://doi.org/10.5281/zenodo.25395029). These updates affect only WP0185 and WP0289.

## 2026-12-18 (first test run of the scheduled task, not published)

The run read Calliope, the Paper Fox tracker and the bioRxiv tool, prepared both held-back items (the JAMA Network Open ADHD trial in All Publications and News; WP0184 version 0.5.2) and built the site, but GitHub refused the push with 403: the Claude GitHub App has no access to this repository. OpenAlex and the bioRxiv API were unreachable from the cloud environment; the bioRxiv tool covered the 11 listed preprints. Nothing reached main, so the next run finds the same two items.

## 2026-12-18 (baseline, set up by hand)

`seen.json` records the 60 public Calliope records with Ruffini among the authors as of today, the Paper Fox rows with Ruffini among the authors, and the OpenAlex works since 2025-11-13. Two items were left out of the baseline on purpose, so that the first scheduled run has real work: the JAMA Network Open paper on home-based tDCS in children and adolescents with ADHD (10.1001/jamanetworkopen.2026.46972, in Paper Fox, missing from the site) and version 0.5.2 of WP0184 (the site states 0.5.1).

Excluded by policy: the posters WP0225 (ICMNS 2025) and WP0259 (BARCCSYN 2022); the correction to the Molecular Psychiatry multichannel tDCS trial (10.1038/s41380-026-03780-4).
