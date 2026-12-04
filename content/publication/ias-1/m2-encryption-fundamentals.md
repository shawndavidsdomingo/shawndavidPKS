---
title: "M2: Encryption Fundamentals"
tags: [course/ias-1, type/notes, status/done]
---

> **Summary:** Cryptography delivers encryption, authentication, integrity and non-repudiation. Hashes are one-way; symmetric ciphers are fast with one shared key; asymmetric ciphers use a key pair and enable key exchange and signatures. TLS/HTTPS combines these, with Certificate Authorities and X.509 certificates establishing trust.

## $ 1. principles of cryptography

| Principle | Meaning |
|---|---|
| [[publication/concepts/encryption\|Encryption]] | Converts data into unreadable ciphertext |
| [[publication/concepts/authentication\|Authentication]] | Verifies identity of users/systems |
| [[publication/concepts/integrity\|Integrity]] | Data unaltered in transit |
| [[publication/concepts/non-repudiation\|Non-repudiation]] | Parties cannot deny actions/messages |


## $ 2. hash functions
- Input → **one-way** [[publication/concepts/hash-function|Hash Function]] (e.g., [[publication/concepts/sha-256|SHA-256]]) → fixed-length **digest**.
- Computationally infeasible to reverse; a one-letter change gives a completely different digest.
- Uses (supplementary txt): store passwords securely, ensure data integrity, blockchains (Bitcoin, Ethereum).
- Encryption is reversible; hashing is not.


## $ 3. ciphers

| | [[publication/concepts/symmetric-encryption\|Symmetric Encryption]] | [[publication/concepts/asymmetric-encryption\|Asymmetric Encryption]] |
|---|---|---|
| Keys | One shared secret key | Linked [[publication/concepts/public-key\|Public Key]] + [[publication/concepts/private-key\|Private Key]] |
| Speed | Fast; good for large data | Slower |
| Role | Bulk data encryption | Key exchange, signatures |

> Slide note: the slide says "two different session keys" for asymmetric; strictly, the pair is public/private keys, and a *session key* is the symmetric key negotiated for a connection.


## $ 4. key exchange: diffie-hellman
1. Alice and Bob agree on prime **p** and generator **q**.
2. Each picks a private key (a, b < p).
3. Each computes a public value: a* = q^a mod p, b* = q^b mod p, and they swap them.
4. Each computes the shared secret x = (b*)^a mod p = (a*)^b mod p.
5. They use x with a symmetric algorithm; x was never transmitted.


## $ 5. algorithms
**Asymmetric:** [[publication/concepts/rsa|RSA]] (encryption + signatures, factoring-based, 2048/4096-bit), [[publication/concepts/dsa|DSA]] (signatures only; slow sign, fast verify), [[publication/concepts/ecdsa|ECDSA]] (elliptic-curve; 256-bit ≈ 3072-bit RSA; good for mobile).


**Symmetric:**

| Algorithm | Key facts |
|---|---|
| [[publication/concepts/des\|DES]] | 56-bit key, 64-bit blocks, Feistel; brute-forceable. 3DES applies DES 3x (168-bit) |
| IDEA | 64-bit blocks, 128-bit key; used in early PGP |
| [[publication/concepts/aes\|AES]] | 128/192/256-bit; current standard; wireless, databases, web |
| RC | RC4 stream cipher (SSL/WEP, deprecated); RC5/RC6 block ciphers |


## $ 6. transport vs end-to-end encryption

| | [[publication/concepts/transport-encryption\|Transport Encryption]] | [[publication/concepts/end-to-end-encryption\|End-to-End Encryption]] |
|---|---|---|
| Protected | Device ↔ server only | Whole journey |
| Provider access | Holds keys, can read data | No third party has keys |
| Examples | HTTPS, [[publication/concepts/tls\|TLS]] | Signal, PGP |


## $ 7. certificate authorities and X.509
- A [[publication/concepts/certificate-authority|Certificate Authority]] verifies identity and signs certificates; its signature proves authenticity and integrity.
- Flow: applicant creates a [[publication/concepts/csr|CSR]] (identity info + public key) → CA validates → CA issues signed certificate.
- Trust chain: [[publication/concepts/root-ca|Root CA]] → intermediate CA → site (e.g., SSL.com example).
- [[publication/concepts/x509-certificate|X.509 Certificate]] purpose: bind a public key to an identity for encryption and signatures.
- Requesting one: have correct website info → choose certificate type → choose CA → generate CSR → submit → earn validation → install. [[publication/concepts/lets-encrypt|Let's Encrypt]] offers free automated certificates.

## $ key takeaways
- Hash = integrity; symmetric = speed; asymmetric = key exchange/signatures.
- DES is obsolete; use AES. RC4 is deprecated.
- HTTPS protects the transit leg only; E2E protects against the provider.

## $ supplementary notes
- **DES:** older method on 64-bit blocks; weak because the 56-bit key is brute-forceable; replaced by AES.
- **RSA:** public key encrypts, private key decrypts; secure because it uses large primes and the difficulty of factoring large numbers.
- **Hashing (SHA-256):** one-way; used to store passwords and ensure integrity; fixed-length output regardless of input size; used in blockchains.

---

## $ key terms

- [[publication/concepts/encryption|Encryption]]
- [[publication/concepts/authentication|Authentication]]
- [[publication/concepts/non-repudiation|Non-repudiation]]
- [[publication/concepts/hash-function|Hash Function]]
- [[publication/concepts/sha-256|SHA-256]]
- [[publication/concepts/symmetric-encryption|Symmetric Encryption]]
- [[publication/concepts/asymmetric-encryption|Asymmetric Encryption]]
- [[publication/concepts/public-key|Public Key]]
- [[publication/concepts/private-key|Private Key]]
- [[publication/concepts/diffie-hellman|Diffie-Hellman]]
- [[publication/concepts/rsa|RSA]]
- [[publication/concepts/dsa|DSA]]
- [[publication/concepts/ecdsa|ECDSA]]
- [[publication/concepts/digital-signature|Digital Signature]]
- [[publication/concepts/des|DES]]
- [[publication/concepts/aes|AES]]
- [[publication/concepts/transport-encryption|Transport Encryption]]
- [[publication/concepts/end-to-end-encryption|End-to-End Encryption]]
- [[publication/concepts/tls|TLS]]
- [[publication/concepts/certificate-authority|Certificate Authority]]
- [[publication/concepts/root-ca|Root CA]]
- [[publication/concepts/csr|CSR]]
- [[publication/concepts/x509-certificate|X.509 Certificate]]
- [[publication/concepts/lets-encrypt|Let's Encrypt]]

---

Previous: [[publication/ias-1/m1-career-opportunities|M1: Career Opportunities in IT Security]] · Next: [[publication/ias-1/m3-cloud-and-virtualization|M3: Cloud and Virtualization Fundamentals]]
