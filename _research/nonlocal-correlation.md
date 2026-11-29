---
title: Efficiently Modeling Nonlocal Correlation
short_title: Nonlocal Correlation
slug: nonlocal-correlation
order: 3
img: /assets/img/research/nonlocal_correlation.png
img_caption: Bridging the efficiency of semi-local DFT with the nonlocal correlation physics of correlated wavefunction theory.
summary: Integrating nonlocal electron correlation models into DFT for accurate condensed-phase bandgaps, transition metals, and open-shell chemistry.
pub_topic: wavefunction-theory
pub_topic_label: Wavefunction Theory
---

Density functional theory (DFT) is widely utilized to model the electronic structure of chemical systems, as it is computationally efficient compared to methods directly simulating the many-electron wavefunction. Most existing density functionals describe electron correlation using a local approach—*i.e.*, utilizing information about the electron density at a single point in space independent of all other points.

As a result, DFT is typically challenged in describing long-range correlations between electrons and related many-body effects, such as condensed-phase screening of bandgaps. Correlated wavefunction methods like coupled cluster theory can describe nonlocal electron correlation, but only at prohibitive computational cost due to explicit dependence on unoccupied molecular orbitals. This makes use of such methods challenging for large condensed-phase problems, precisely where the effects of long-range electron correlation matter the most.

Our group develops efficient models for nonlocal correlation—including resummed perturbation theories, periodic GPU-accelerated quantum chemistry, and DFT error diagnostics—that seamlessly integrate with density functional theory, enabling more accurate simulations of condensed-phase systems and open-shell species.
