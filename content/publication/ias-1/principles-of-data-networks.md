---
title: Principles of Data Networks
tags: [course/ias-1, type/notes, status/done]
---

> **Summary:** The Internet works as four layers ([[publication/concepts/four-layer-internet-model|Four-Layer Internet Model]]) that turn software requests into signals. Addresses ([[publication/concepts/mac-address|MAC Address]], [[publication/concepts/ip-address|IP Address]]), ports and routing move the data, three kinds of media carry it, [[publication/concepts/domain-name-system|DNS]] maps names to numbers, and cloud computing adds security benefits. (Deck footer: Unit 2 | Personal IT Security.)

## $ topics covered

- Understanding IP networks and the Internet
- MAC and link-layer addresses, IP addresses, protocols and ports
- The value of IP routing and network providers
- Three types of network media (wired, Wi-Fi and cellular)
- The Domain Name System (DNS) process
- Security benefits of using cloud computing

## $ understanding ip networks and the internet

Think of the Internet as four layers that build on top of each other, constantly passing data back and forth: [[publication/concepts/four-layer-internet-model|Four-Layer Internet Model]].

| Layer | What it does |
| ----- | ------------ |
| [[publication/concepts/application-layer\|Application Layer]] (top) | The layer your software interacts with. It tells programs how to use the network layer, based on protocols: HTTP for web browsing, SSL/TLS for encryption, DNS for domain name resolution, FTP for file sharing, SMTP for sending mail, TELNET for issuing remote commands. |
| [[publication/concepts/transport-layer\|Transport Layer]] | Reliable communication between your computer and another computer. It defines the priority of service each program receives and the status of the connections. Above all it prioritizes network traffic. |
| [[publication/concepts/internet-layer\|Internet Layer]] (or Network) | Takes outgoing data, separates it and puts it into small bundles called IP datagrams, each with the source and destination addresses of the computers that are talking. Routing: datagrams created, sorted, delivered. |
| [[publication/concepts/network-interface-layer\|Network Interface Layer]] (bottom) | The physical and electrical characteristics of the connection. It converts datagrams into signals: electrical signals on wires, radio waves on Wi-Fi, light pulses on fibre optic cables. |

## $ mac addresses

A [[publication/concepts/mac-address|MAC Address]] sits at the network interface layer. The slide shows a device on a local network asking "What is the MAC address of 10.0.0.4?" and the device answering with its MAC address (`00:12:3a:00:45:bc`).

## $ ip addresses

- At the Internet layer we need a different set of logical addresses that are not permanently tied to a device like a MAC address.
- An [[publication/concepts/ip-address|IP Address]] is a unique string of figures that identifies internet and network devices so they can send or receive messages (example: `12.143.7.212`).
- [[publication/concepts/ipv4|IPv4]]: established 1981, 32-bit address, for example `172.16.254.1`.
- [[publication/concepts/ipv6|IPv6]]: established 2012 (per the slide), 128-bit address, for example `2345:0425:2CA1:0000:0000:0567:5673:23b5`.
- Every computer on the Internet has at least one IP address and one MAC address, but computers can have more than one IP address.

## $ protocols and ports

There are 65,535 ports associated with every IPv4 address, and each port is allocated to a protocol (see [[publication/concepts/port|Port]]): HTTP for web browsing, SSL/TLS for encryption (443), DNS for domain name resolution, FTP for file sharing, SMTP for sending mail, TELNET for issuing remote commands.

## $ ip routing and network providers

- An IPv4 address has four sets of numbers separated by dots, called dotted-octet notation.
- [[publication/concepts/ip-routing|IP Routing]]: the slides name three main ways to route data, packet switching, message switching and circuit switching (the slide spells the first one "Package Switching"). See [[publication/concepts/packet-switching|Packet Switching]].
- **Packet switching analogy**, writing an old-fashioned letter to your mom: the mail is written and posted, put in the mailbox, delivered by the carrier to a central location, delivered to the mother's state, arrives at the state-level post office, is sent to the city-level post office, and the carrier delivers it to her house.

## $ three types of network media

[[publication/concepts/network-media|Network Media]]:

- [[publication/concepts/wired-ethernet|Wired Ethernet]]: a flexible standard that can operate over many different types of cables. The challenge is giving access to transmit on a shared medium. Two options avoid collisions: collision detection and collision avoidance.
- [[publication/concepts/wi-fi|Wi-Fi]]: three physical modes of operation: infrastructure, ad hoc and mesh topology.
- [[publication/concepts/cellular-network|Cellular Network]]: smartphones, tablets and wireless access points known as hotspots; 2G, 3G, LTE/4G and 5G. 5G is deployed in layers: low-band for wide coverage, mid-band, and high-band for high speed.

## $ domain name system (dns)

- The DNS protocol helps your web browser find a website using human-readable names instead of numeric IP addresses. It is like having a contact list on your phone.
- A DNS server turns names into numbers and numbers into names (the slide shows a browser asking a DNS server for `www.google.com` and then reaching the web server at the returned IP address). See [[publication/concepts/domain-name-system|Domain Name System (DNS)]].

## $ what is cloud computing?

[[publication/concepts/cloud-computing|Cloud Computing]] is the practice of using a network of remote servers hosted on the internet to store, manage and process data rather than on a local server or personal computer.

Security benefits:

- Public cloud providers have the resources to prevent physical theft of data.
- Large cloud providers employ 24/7 security teams.
- High availability through large-scale redundancy of servers, load balancers, geographic distribution and so on.

## $ key terms

- [[publication/concepts/four-layer-internet-model|Four-Layer Internet Model]]
- [[publication/concepts/application-layer|Application Layer]]
- [[publication/concepts/transport-layer|Transport Layer]]
- [[publication/concepts/internet-layer|Internet Layer]]
- [[publication/concepts/network-interface-layer|Network Interface Layer]]
- [[publication/concepts/mac-address|MAC Address]]
- [[publication/concepts/ip-address|IP Address]]
- [[publication/concepts/ipv4|IPv4]]
- [[publication/concepts/ipv6|IPv6]]
- [[publication/concepts/port|Port]]
- [[publication/concepts/ip-routing|IP Routing]]
- [[publication/concepts/network-media|Network Media]]
- [[publication/concepts/wired-ethernet|Wired Ethernet]]
- [[publication/concepts/wi-fi|Wi-Fi]]
- [[publication/concepts/cellular-network|Cellular Network]]
- [[publication/concepts/domain-name-system|Domain Name System (DNS)]]
- [[publication/concepts/cloud-computing|Cloud Computing]]

---

Back to the [[publication/ias-1/index|course page]].
