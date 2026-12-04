---
title: "M3: Cloud and Virtualization Fundamentals"
tags: [course/ias-1, type/notes, status/done]
---

> **Summary:** Hypervisors virtualize hardware; cloud storage and CDNs deliver data; deployment models (public, private, hybrid, community) trade cost against control; a CASB enforces security between users and cloud services.

## $ 1. hypervisors
- A [[publication/concepts/hypervisor|Hypervisor]] sits between hardware and virtualized OSes ([[publication/concepts/virtualization|Virtualization]]).
- [[publication/concepts/type-1-hypervisor|Type 1 Hypervisor]]: native/bare-metal; hypervisor on hardware, guest OSes above.
- [[publication/concepts/type-2-hypervisor|Type 2 Hypervisor]]: hosted; runs on a host OS, e.g., VirtualBox (used for the DVWA lab VM).


## $ 2. cloud storage (3 varieties)
- Storage applications: space on a provider server, free or subscription, via website/app.
- [[publication/concepts/file-synchronization|File Synchronization]]: sync across devices with one account.
- [[publication/concepts/cdn|CDN]]: servers worldwide; nearest server reduces delay.

## $ 3. cloud deployment models

| Model | Key points |
|---|---|
| [[publication/concepts/public-cloud\|Public Cloud]] | Most common/cheap; resources over the internet |
| [[publication/concepts/private-cloud\|Private Cloud]] | Internal; organization designs, implements, operates |
| [[publication/concepts/hybrid-cloud\|Hybrid Cloud]] | Own + public resources; strict rules for data in each part |
| [[publication/concepts/community-cloud\|Community Cloud]] | Shared costs among orgs with common need; you inherit connected networks' risks |

Also listed: [[publication/concepts/single-tenancy-and-multitenancy|Single Tenancy and Multitenancy]].


## $ 4. cloud access security broker
- [[publication/concepts/casb|CASB]]: ensures your device connects to the right service with the right security; gives visibility into cloud usage.
- Benefits: single sign-on, access control/authorization, malware and rogue-device scanning, user/resource monitoring, reduced data theft risk.



## $ key takeaways
- Type 1 = on hardware; Type 2 = on an OS.
- Hybrid needs per-segment data rules; community cloud shares risk.
- CASB = visibility + control for cloud use.

---

## $ key terms

- [[publication/concepts/hypervisor|Hypervisor]]
- [[publication/concepts/virtualization|Virtualization]]
- [[publication/concepts/type-1-hypervisor|Type 1 Hypervisor]]
- [[publication/concepts/type-2-hypervisor|Type 2 Hypervisor]]
- [[publication/concepts/cloud-storage|Cloud Storage]]
- [[publication/concepts/file-synchronization|File Synchronization]]
- [[publication/concepts/cdn|CDN]]
- [[publication/concepts/public-cloud|Public Cloud]]
- [[publication/concepts/private-cloud|Private Cloud]]
- [[publication/concepts/hybrid-cloud|Hybrid Cloud]]
- [[publication/concepts/community-cloud|Community Cloud]]
- [[publication/concepts/single-tenancy-and-multitenancy|Single Tenancy and Multitenancy]]
- [[publication/concepts/casb|CASB]]

---

Previous: [[publication/ias-1/m2-encryption-fundamentals|M2: Encryption Fundamentals]] · Next: [[publication/ias-1/m4-web-application-security|M4: Introduction to Web Application Security]]
