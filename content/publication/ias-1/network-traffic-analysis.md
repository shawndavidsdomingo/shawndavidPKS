---
title: Network Traffic Analysis
tags: [course/ias-1, type/notes, status/done]
---

> **Summary:** [[publication/concepts/network-traffic-analysis|Network Traffic Analysis]] examines network traffic to characterize ports and protocols, set a baseline and respond to threats. Tools capture the traffic, and [[publication/concepts/wireshark|Wireshark]] decodes it with filters, statistics and stream following.

## $ osi model primer

![[images/ias-1/osi-model.png|OSI model, TCP/IP model and PDUs]]

- The [[publication/concepts/osi-model|OSI Model]] is a 7-layer reference model for network communications.
- Layer 7, Application: user interface (HTTP, FTP).
- Layer 6, Presentation: data formatting (SSL, TLS).
- Layer 5, Session: manages connections.
- Layer 4, Transport: end-to-end connections (TCP, UDP).
- Layer 3, Network: addressing and routing (IP).
- Layer 2, Data Link: frames between devices (Ethernet).
- Layer 1, Physical: shown in the diagram with the network card as its example.

## $ network traffic analysis defined

- [[publication/concepts/network-traffic-analysis|Network Traffic Analysis]] is the act of examining network traffic.
- It characterizes the common ports and protocols used.
- It establishes a baseline for the network environment.
- It monitors and responds to threats.
- It gives the greatest possible insight into the organization's network.

## $ common traffic analysis tools

- [[publication/concepts/tcpdump|tcpdump]]: captures and analyzes network traffic from the command line.
- [[publication/concepts/tshark|Tshark]]: command-line network packet analyzer; captures from a live network or from a file.
- [[publication/concepts/wireshark|Wireshark]]: graphical network traffic analyzer; captures and decodes frames for in-depth analysis.
- [[publication/concepts/ngrep|NGrep]]: pattern-matching tool for network traffic, like grep but for packets.
- [[publication/concepts/tcpick|tcpick]]: command-line packet sniffer specializing in TCP stream tracking and reassembly.
- [[publication/concepts/network-tap|Network Tap]]: copies network traffic for analysis; can be in-line or out of band.
- [[publication/concepts/span-port|Span Port]]: copies frames from networking devices and sends them to a collection point.

## $ the analysis process

1. **Ingest traffic:** capture traffic, use capture filters if needed.
2. **Reduce noise by filtering:** filter out unnecessary traffic after the initial capture.
3. **Analyze and explore:** carve out the data relevant to the issue.
4. **Detect and alert:** look for errors, decide whether traffic is benign or malicious, and use tools like IDS and IPS.

See [[publication/concepts/network-traffic-analysis-process|Network Traffic Analysis Process]].

## $ analysis approaches

- **Descriptive:** describes a data set based on individual characteristics.
- **Diagnostic:** clarifies the causes, effects and interactions of conditions.
- **Predictive:** creates a predictive model for future probabilities.
- **Prescriptive:** narrows down what actions to take to eliminate or prevent a future problem.

See [[publication/concepts/network-traffic-analysis-approaches|Network Traffic Analysis Approaches]].

## $ decoding with wireshark

![[images/ias-1/wireshark-panes.png|Wireshark packet list, details and bytes panes]]

- Wireshark uses a color-coded layout to organize packet data.
- **Packet List (orange):** a summary of each packet, with customizable columns.
- **Packet Details (blue):** in-depth protocol inspection, an OSI model breakdown.
- **Packet Bytes (green):** ASCII or hex output that highlights the selected field.

See [[publication/concepts/wireshark-packet-panes|Wireshark Packet Panes]].

## $ wireshark deep dive

1. Wireshark is a free and open-source network traffic analyzer with a graphical interface.
2. It has both graphical and TTY interfaces and decryption capabilities.
3. It is multi-platform and can capture live data from many different interface types.
4. It allows deep packet inspection for hundreds of different protocols.

## $ wireshark packet details

![[images/ias-1/wireshark-packet-details.png|Packet details mapped to PDU layers]]

| Section | What it shows |
| ------- | ------------- |
| Frame | the packet as captured (OSI layers 2, and potentially 1) |
| Ethernet | Ethernet frame information (layer 2) |
| IP | IP packet details, including source and destination addresses (layer 3) |
| TCP or UDP | the transport layer protocol used (layer 4) |
| Data | the actual data carried by the packet (layer 7) |

## $ display filters and capture filters

A [[publication/concepts/display-filter|Display Filter]] is applied after capturing traffic, is based on packet content (IP addresses, ports, protocols) and refines the data already captured. Example: `http.request.method == GET`.

A [[publication/concepts/capture-filter|Capture Filter]] is used while capturing, based on criteria such as IP addresses, ports and protocols. It reduces the captured data volume, improves analysis efficiency and prevents buffer overflows. Example: `tcp port 80`.

| Capture filter | Result |
| -------------- | ------ |
| `host x.x.x.x` | only traffic for a certain host |
| `net x.x.x.x/24` | traffic to or from a specific network (slash notation sets the mask) |
| `src net` / `dst net x.x.x.x/24` | only traffic sourced from, or destined to, the network |
| `port #` | filters out all traffic except the port you specify |
| `not port #` | captures everything except the port |
| `port # and #` | joins ports with AND |
| `portrange x-x` | all ports within the range only |

| Display filter | Result |
| -------------- | ------ |
| `ip.addr == x.x.x.x` | traffic for a certain host (an OR statement) |
| `ip.addr == x.x.x.x/24` | traffic for a specific network (an OR statement) |
| `ip.src` / `ip.dst == x.x.x.x` | traffic to or from a specific host |
| `dns` / `tcp` / `ftp` / `arp` / `ip` | filter by protocol (many more options) |
| `tcp.port == x` | filter by a specific TCP port |
| `tcp.port` / `udp.port != x` | everything except the port |
| `and` / `or` / `not` | AND joins, OR finds either, NOT excludes |

> Slide note: in the deck the titles of the two filter tables are swapped. The tables above follow the column headings (the `host`/`net`/`port` syntax is for capture filters, the `ip.addr`/`tcp.port` syntax is for display filters).

## $ wireshark statistics

![[images/ias-1/wireshark-statistics.png|Wireshark source and destination address statistics]]

- Gives insight into the examined data and has many built-in plugins.
- Detailed reports on network traffic: top talkers, conversations between two specific hosts, and a breakdown by IP and protocol.
- Menu path shown on the slide: Statistics → IPv4 Statistics → Source and Destination Addresses.

See [[publication/concepts/wireshark-statistics|Wireshark Statistics]].

## $ following tcp streams

- Wireshark can recreate TCP streams in a readable format, which allows data (images, files and so on) to be extracted from the capture.
- Right-click a packet and select Follow → TCP Stream. A new window shows the entire conversation.

See [[publication/concepts/follow-tcp-stream|Follow TCP Stream]].

## $ conclusion

- Network traffic analysis is key to understanding and securing modern networks.
- Many tools are available for capturing and analyzing traffic.
- Wireshark is a powerful and versatile tool for deep packet inspection.
- Capture and display filters allow targeted analysis.
- Statistics and stream following provide additional insights.

## $ key terms

- [[publication/concepts/osi-model|OSI Model]]
- [[publication/concepts/network-traffic-analysis|Network Traffic Analysis]]
- [[publication/concepts/network-traffic-analysis-process|Network Traffic Analysis Process]]
- [[publication/concepts/network-traffic-analysis-approaches|Network Traffic Analysis Approaches]]
- [[publication/concepts/tcpdump|tcpdump]]
- [[publication/concepts/tshark|Tshark]]
- [[publication/concepts/ngrep|NGrep]]
- [[publication/concepts/tcpick|tcpick]]
- [[publication/concepts/network-tap|Network Tap]]
- [[publication/concepts/span-port|Span Port]]
- [[publication/concepts/wireshark|Wireshark]]
- [[publication/concepts/wireshark-packet-panes|Wireshark Packet Panes]]
- [[publication/concepts/capture-filter|Capture Filter]]
- [[publication/concepts/display-filter|Display Filter]]
- [[publication/concepts/wireshark-statistics|Wireshark Statistics]]
- [[publication/concepts/follow-tcp-stream|Follow TCP Stream]]

---

Back to the [[publication/ias-1/index|course page]].
