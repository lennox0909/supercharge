---
layout: post
title: "電腦網路核心原理：中英對照教材（2026 校訂與趨勢增補版）"
en_title: "Computer Networking Study Guide (Bilingual Edition: Traditional Chinese & English)"
date: 2026-12-31 22:00:00 +0800
topic: engineering
topic_label: 工程 Engineering
stage: evergreen
summary: "以中英對照方式完整串聯電腦網路五層模型與 18 項核心觀念：從單機 HTTP、Sockets/Ports、DNS/TCP/TLS/QUIC 與路由 NAT，一路延伸至 2025–2026 後量子 TLS、ECH、HTTP/3、ZTNA 與 eBPF/XDP，並附 13 張架構圖解與除錯速查表。"
tags: [networking, tcp-ip, dns, tls, http3, quic, bilingual-guide]
---

![網路五層架構與 18 項核心觀念總覽](/assets/images/networking-bilingual-guide/13_recap_map.jpg)

---

## 課程架構總覽 (Course Map)

| 部分 (Part) | 核心主題 (Core Topics) |
| :--- | :--- |
| **一、單機內部運作**<br>*Inside One Device* | HTTP / HTML、Sockets & Ports、五層網路模型與封裝 (Encapsulation) |
| **二、跨網路傳輸**<br>*Across the Network* | DNS、TCP / TLS / HTTPS、UDP / QUIC、IP 位址 / CIDR / 延遲 |
| **三、路由器內部**<br>*Inside the Routers* | NAT 與路由 (Routing)、ARP 與交換器 (Switches) |
| **四、伺服器端架構**<br>*The Server Side* | Port Forwarding 與監聽位址、憑證與防火牆、負載平衡 / 反向代理 / CDN |
| **五、最新趨勢補充**<br>*Modern Trends (2025–2026)* | 後量子 TLS (`X25519MLKEM768`) / ECH、憑證短效化、DoH/DoQ、`HTTPS` 紀錄、WebTransport、IPv6 / ZTNA、eBPF/XDP |

---

## 第一部分：單機內部運作 (Inside One Device)

### 開場與單機上的 Web 應用
**Intro & A Web App on One Laptop**

![故事與單機 Web 應用概覽](/assets/images/networking-bilingual-guide/01_story_overview.jpg)

| 英文原意精要 (English) | 繁體中文解析 (Traditional Chinese) |
| :--- | :--- |
| **The Big Interview Question**: What actually happens when you type `amysbakery.pt` and press Enter? | **經典面試題**：當你在瀏覽器輸入 `amysbakery.pt` 並按下 Enter 時，底層究竟發生了什麼事？ |
| **HTTP Request & Response**: The browser sends a plain-text request (`GET / HTTP/1.1`), and the web app (`bakery.py` on Flask) returns a status code (`200 OK`, `201 Created`, `404 Not Found`) plus HTML/JSON content. | **HTTP 請求與回應**：瀏覽器送出純文字請求（如 `GET / HTTP/1.1`），後端程式（如執行 Flask 的 `bakery.py`）回傳狀態碼（`200 OK`、`201 Created`、`404 Not Found`）與 HTML 或 JSON 內容。 |
| **Localhost (`127.0.0.1`)**: On a single laptop, the browser and server talk through the loopback address without ever touching a physical wire. | **本機迴環 (`127.0.0.1`)**：在同一台筆電上開發時，瀏覽器與伺服器透過迴環位址溝通，資料完全不經過實體網路線或網卡。 |

**關鍵詞彙 (Key Vocabulary)**
- **HTTP (`Hypertext Transfer Protocol`)**：超文本傳輸協定，定義用戶端與伺服器之間的請求／回應文字格式。
- **Status Code (`200` / `201` / `404` / `503`)**：HTTP 狀態碼，代表成功、已建立、找不到資源、服務暫時無法使用。

---

### Sockets、Ports 與作業系統四層空間
**Inside One Laptop: Sockets and Ports**

![單機內部：Sockets 與 Ports](/assets/images/networking-bilingual-guide/02_sockets_ports.jpg)

| 英文原意精要 (English) | 繁體中文解析 (Traditional Chinese) |
| :--- | :--- |
| **Four Places Inside a Machine**: Every packet travels through four layers inside a laptop: **Apps** (user programs) → **Kernel** (OS networking stack) → **Drivers** (NIC software) → **Hardware** (Wi-Fi/Ethernet card). | **主機內部的四個區域**：資料進出電腦會依序經過：**應用程式 (Apps)** → **作業系統核心 (Kernel)** → **驅動程式 (Drivers)** → **網路硬體 (Hardware)**。 |
| **Ports Find the Program**: An IP address finds the machine, while a **port** (0–65535) finds the specific program (e.g., `8000` for `bakery.py`, `5432` for PostgreSQL). | **Port 用於定位程式**：IP 位址找到「哪一台電腦」，而 **連接埠 (Port, 0–65535)** 找到「電腦裡的哪一個程式」（例如 `bakery.py` 用 `8000`，PostgreSQL 用 `5432`）。 |
| **Sockets**: A socket is the kernel's mailbox/file descriptor pairing `(IP, Port)` so an app can `listen()`, `accept()`, `send()`, and `recv()`. | **Socket（通訊端）**：作業系統核心提供給應用程式的「信箱」，將 `(IP, Port)` 綁定在一起，讓程式得以收發資料。 |

**關鍵詞彙 (Key Vocabulary)**
- **Well-known Ports (`0–1023`)**：知名連接埠，如 `22` (SSH)、`80` (HTTP)、`443` (HTTPS)。
- **Ephemeral Port（臨時連接埠）**：用戶端發起連線時，由作業系統暫時指派的高編號 Port（如 `51234`）。

---

### 網路五層模型與封裝
**The Five Layers and the Whole Trip**

![網路五層模型與封裝過程](/assets/images/networking-bilingual-guide/03_five_layers.jpg)

| 英文原意精要 (English) | 繁體中文解析 (Traditional Chinese) |
| :--- | :--- |
| **Encapsulation ("Adding Envelopes")**: As data goes down the stack, each layer wraps the payload with its own **header**. Going up on the receiving side, each layer strips off its header. | **封裝（層層加信封）**：資料往下傳遞時，每一層都會加上自己的 **標頭 (Header)**；到達接收端往上拆解時，每一層會讀出並剝除對應的標頭。 |
| **5 Layers (TCP/IP Model)**:<br>5. **Application** (HTTP, DNS — *what you want*)<br>4. **Transport** (TCP, UDP — *ports & reliability*)<br>3. **Network** (IP — *addresses & routing*)<br>2. **Link** (Ethernet, Wi-Fi — *frames on one hop*)<br>1. **Physical** (Radio, Copper, Light — *raw bits*) | **五層架構（由上而下）**：<br>5. **應用層 (Application)**：HTTP、DNS — 決定「要什麼資料」<br>4. **傳輸層 (Transport)**：TCP、UDP — 負責「Port 與可靠傳輸」<br>3. **網路層 (Network)**：IP — 負責「跨網段位址與路由」<br>2. **鏈結層 (Link)**：Ethernet、Wi-Fi — 負責「單一跳點 (Hop) 的訊框 (Frame)」<br>1. **實體層 (Physical)**：無線電波、銅線電流、光纖光脈衝 |

---

## 第二部分：跨網路傳輸 (Across the Network)

### DNS 網域名稱系統
**DNS (Domain Name System)**

![DNS 解析流程](/assets/images/networking-bilingual-guide/04_dns.jpg)

| 英文原意精要 (English) | 繁體中文解析 (Traditional Chinese) |
| :--- | :--- |
| **Phonebook of the Internet**: Humans remember names (`amysbakery.pt`), but routers only understand IP addresses (`203.0.113.7`). | **網際網路的電話簿**：人類記網域名稱，但路由器只認得 IP 位址；DNS 負責將名稱翻譯為 IP。 |
| **Hierarchy & Recursive Resolver**: Your device asks a **Resolver** (e.g., ISP or `1.1.1.1`), which walks the tree: **Root (`.`)** → **TLD (`.pt`)** → **Authoritative Name Server (`amysbakery.pt`)**. | **階層查詢與遞迴解析器**：裝置詢問 **遞迴解析器 (Resolver)**，若無快取，解析器會依序詢問：**根伺服器 (`.`)** → **頂級域 (`.pt`)** → **權威名稱伺服器**。 |
| **Caching & TTL**: Results are cached for a **TTL (Time to Live)** in seconds so every request doesn't traverse the whole tree. | **快取與 TTL**：查詢結果會依據 **TTL（存活時間）** 暫存，避免每次連線都要重新走完整棵查詢樹。 |

**常見 DNS 紀錄類型與工具**
- **`A` / `AAAA`**：對應 IPv4 / IPv6 位址；**`CNAME`**：網域別名；**`NS`**：指定負責的名稱伺服器；**`HTTPS` (Type 65)**：現代瀏覽器用來預先取得 HTTP/3 與 ECH 連線參數的紀錄。
- **除錯指令**：`dig amysbakery.pt`（可查看解析出的 IP、TTL 與查詢耗時）。

---

### TCP、TLS 與 HTTPS
**TCP, TLS and HTTPS**

![TCP 三向交握與 TLS 加密](/assets/images/networking-bilingual-guide/05_tcp_tls.jpg)

| 英文原意精要 (English) | 繁體中文解析 (Traditional Chinese) |
| :--- | :--- |
| **TCP Three-Way Handshake**: Before sending data, client and server agree to talk via **SYN → SYN-ACK → ACK** (costing 1 round trip). | **TCP 三向交握**：傳送資料前先透過 **SYN → SYN-ACK → ACK** 建立連線（需耗時 1 個往返時間 RTT）。 |
| **Reliability (Seq, ACK, Retransmit)**: TCP chops data into numbered segments. Missing segments trigger retransmission; out-of-order segments are reassembled in order. | **可靠傳輸機制**：TCP 將資料切片並編號（Sequence Number），遺失封包會重傳、亂序抵達會重新排序，確保完整無誤。 |
| **TLS & HTTPS**: TLS sits above TCP to provide **Encryption** (key exchange in public via Diffie-Hellman / ECDHE), **Integrity**, and **Identity** (certificates). | **TLS 與 HTTPS**：TLS 位於 TCP 之上，提供 **加密**（公開協商金鑰）、**完整性驗證** 與 **身份驗證**（數位憑證），加上 HTTP 即構成 HTTPS。 |

---

### UDP 與 QUIC
**UDP and QUIC**

![UDP 與 QUIC 架構比較](/assets/images/networking-bilingual-guide/06_udp_quic.jpg)

| 英文原意精要 (English) | 繁體中文解析 (Traditional Chinese) |
| :--- | :--- |
| **UDP ("Right Now")**: Connectionless, no handshake, no retransmission, no ordering. Ideal for live video/audio, gaming, and DNS where old packets are useless. | **UDP（「立刻送出」）**：無連線、不交握、不重傳、不保證順序。適合視訊通話、線上遊戲與 DNS 等「寧可掉包也不要卡頓」的場景。 |
| **Head-of-Line (HoL) Blocking in TCP**: If packet #2 is lost in TCP, packets #3 and #4 must wait in line even if they belong to a different file. | **TCP 的隊頭阻塞 (HoL Blocking)**：若封包 #2 遺失，即使封包 #3、#4 屬於不同資源，也必須排隊等 #2 重傳完成。 |
| **QUIC (HTTP/3)**: Built on top of UDP, QUIC integrates TLS 1.3 handshake (fewer round trips) and **independent streams** so one lost packet only stalls its own stream. | **QUIC（HTTP/3 基礎）**：建構在 UDP 之上，內建 TLS 1.3 加速交握，並支援 **多條獨立資料流 (Streams)**，單一封包遺失不會卡住其他資料流。 |

---

### IP 位址、CIDR 與延遲
**IP Addresses, CIDR and Latency**

![IP 位址與 CIDR 遮罩](/assets/images/networking-bilingual-guide/07_ip_cidr.jpg)

| 英文原意精要 (English) | 繁體中文解析 (Traditional Chinese) |
| :--- | :--- |
| **IPv4 & CIDR (`/24`)**: An IPv4 address has 32 bits (4 bytes). CIDR notation like `192.168.1.0/24` means the first 24 bits identify the **network**, and the remaining 8 bits identify **hosts** (`256` addresses). | **IPv4 與 CIDR (`/24`)**：IPv4 由 32 位元組成。`192.168.1.0/24` 代表前 24 位元是 **網路前綴 (Network)**，後 8 位元是 **主機編號 (Host)**（共 `256` 個位址）。 |
| **Latency & Speed of Light**: Latency is bounded by physical distance and the speed of light in fiber (~200,000 km/s, slower than vacuum). Tokyo ↔ Lisbon is ~267 ms round trip; every extra handshake multiplies that wait. | **延遲與光速極限**：延遲受限於光纖中的光速（約每秒 20 萬公里）。東京到里斯本一次往返約 `267 ms`，因此「減少往返次數 (RTT)」是加速網頁載入的關鍵。 |

**除錯指令**：`ping`（測量往返延遲與封包遺失率）、`traceroute`（觀察封包經過的每一跳路由器）。

---

## 第三部分：路由器內部 (Inside the Routers)

### NAT 與路由
**NAT and Routing**

![NAT 位址轉換與路由表](/assets/images/networking-bilingual-guide/08_nat_routing.jpg)

| 英文原意精要 (English) | 繁體中文解析 (Traditional Chinese) |
| :--- | :--- |
| **Private IPs vs Public IPs**: Private ranges (`10.0.0.0/8`, `192.168.0.0/16`, `172.16.0.0/12`) can be reused inside every home/cafe, because they are invisible to the public internet. | **私有 IP 與公網 IP**：私有網段可在各家庭或咖啡廳重複使用，無法直接在公網路由。 |
| **NAT (`Network Address Translation`)**: The router rewrites your private `(IP, Port)` to its single **public IP** plus a unique **external port** in a translation table, and translates replies back to you. | **NAT（網路位址轉換）**：路由器將內網的 `(私有 IP, Port)` 改寫為自己的 `(公網 IP, 臨時 Port)` 並記錄於對照表，收到回傳封包時再換回原本的內網裝置。 |
| **Routing & Longest Prefix Match**: Each router looks up the destination IP in its **routing table** and picks the most specific matching rule (longest prefix, e.g., `/24` beats `0.0.0.0/0` default route). | **路由與最長前綴匹配**：路由器查閱 **路由表 (Routing Table)**，永遠選擇前綴最長、最精確的規則（例如 `/24` 優先於預設路由 `0.0.0.0/0`）。 |

---

### 路由器內部、ARP 與交換器
**Inside a Router: ARP and Switches**

![路由器內部與 ARP 協定](/assets/images/networking-bilingual-guide/09_arp_switch.jpg)

| 英文原意精要 (English) | 繁體中文解析 (Traditional Chinese) |
| :--- | :--- |
| **MAC Address**: A hardware address burned into each NIC, used only for delivery within **one local network hop**. | **MAC 位址**：燒錄在網卡上的硬體位址，僅用於 **同一個區域網路跳點內** 的傳遞。 |
| **ARP (`Address Resolution Protocol`)**: To get the next hop's MAC address, a device broadcasts: *"Who has `192.168.0.10`?"* and caches the answer in its ARP table. | **ARP（位址解析協定）**：當裝置知道目標 IP 卻不知道對方 MAC 時，會在區網廣播詢問「誰是 `192.168.0.10`？」，取得回應後存入 ARP 快取表。 |
| **Switch vs Router**: A **Switch** forwards Layer-2 frames by MAC address within a local LAN; a **Router** forwards Layer-3 packets by IP address across different networks. | **交換器 vs 路由器**：**交換器 (Switch)** 運作於鏈結層，依 MAC 位址在區網內轉發訊框；**路由器 (Router)** 運作於網路層，依 IP 位址跨網段轉發封包。 |

---

## 第四部分：伺服器端架構 (The Server Side)

### Port Forwarding 與監聽位址
**Port Forwarding and Listening Addresses**

![Port Forwarding 與監聽位址](/assets/images/networking-bilingual-guide/10_port_forwarding.jpg)

| 英文原意精要 (English) | 繁體中文解析 (Traditional Chinese) |
| :--- | :--- |
| **Port Forwarding**: Because NAT blocks unsolicited inbound traffic by default, Sam configures Amy's router to forward external port `443` → `192.168.0.10:8000`. | **連接埠轉發 (Port Forwarding)**：NAT 預設阻擋外部主動連入的請求，因此需在路由器設定「將外部 `443` 轉發至內網 `192.168.0.10:8000`」。 |
| **`127.0.0.1` vs `0.0.0.0`**: Listening on `127.0.0.1` only accepts local connections from the same laptop; `0.0.0.0` listens on **all network interfaces** (including Wi-Fi/Ethernet). | **`127.0.0.1` 與 `0.0.0.0` 的差異**：監聽 `127.0.0.1` 僅接受本機內部連線；監聽 `0.0.0.0` 才會接受來自所有網卡的外部連線。 |
| **`Address already in use`**: Only one process can bind to a given `(IP, Port)` at a time. Use `lsof` to find which process holds the port. | **常見錯誤 `Address already in use`**：同時間只能有一個程式監聽同一個 `(IP, Port)`，可用 `lsof` 查出佔用程式。 |

---

### 憑證、防火牆與 VPN
**Certificates and Firewalls**

![防火牆規則與預設拒絕](/assets/images/networking-bilingual-guide/11_certs_firewall.jpg)

| 英文原意精要 (English) | 繁體中文解析 (Traditional Chinese) |
| :--- | :--- |
| **TLS Certificates & Renewal**: Sam uses **Certbot / Let's Encrypt** to prove domain control (via DNS/HTTP) and get a signed certificate (traditionally valid for 90 days; now phasing down toward 64/45 days). Forgetting auto-renewal causes `"Your connection is not private"`. | **TLS 憑證與自動續約**：透過 **Certbot / Let's Encrypt** 驗證網域控制權並取得憑證（傳統有效期為 90 天，2026–2028 年起逐步縮短至 64／45 天）；若未自動續約，瀏覽器會跳出隱私權警告（`openssl` 可檢查到期日）。 |
| **Internet Scanners (e.g., ZMap)**: Scanners probe every IPv4 address continuously (~45 min at 1 Gbps; under 5 min at 10 Gbps), so leaving a database port (`5432`) open invites immediate brute-force attacks. | **全網掃描器（如 ZMap）**：掃描器可在 45 分鐘內（1 Gbps）甚至 5 分鐘內（10 Gbps）掃遍全網 IPv4，因此絕不可將資料庫 Port（`5432`）直接暴露在公網。 |
| **Stateful Firewall & Default Deny**: Only allow required inbound ports (e.g., `443`) and drop everything else (**Default Deny**). **Stateful** means replies to outbound requests initiated by the server are automatically allowed back in. | **狀態防火牆與預設拒絕**：採用 **Default Deny（預設拒絕）**，只放行必要連接埠（如 `443`）；**Stateful（狀態感知）** 代表伺服器主動發出的請求，其回傳封包會自動放行。 |
| **VPN (`WireGuard`)**: Creates an encrypted tunnel so Ben can access private internal services (like port `5432`) without exposing them to the public internet. | **VPN 加密通道**：透過如 **WireGuard** 建立加密隧道，讓遠端成員安全存取內網資料庫，無須對公網開孔。 |

---

### 負載平衡、反向代理、CDN 與全流程總結
**Load Balancers, Reverse Proxies, CDNs and Recap**

![負載平衡器、反向代理與 CDN](/assets/images/networking-bilingual-guide/12_lb_cdn.jpg)

| 英文原意精要 (English) | 繁體中文解析 (Traditional Chinese) |
| :--- | :--- |
| **Reverse Proxy & Load Balancer (`Nginx`)**: Sits in front of multiple backend servers under one public IP, distributing traffic (e.g., **Round Robin**). | **反向代理與負載平衡器**：位於多台後端伺服器前方共用單一公網 IP，依策略（如 **輪詢 Round Robin**）分派請求。 |
| **L4 vs L7 Load Balancing**: **L4** routes by IP/Port without opening TLS; **L7** terminates TLS, reads HTTP paths/headers (e.g., sending `/orders` and `/images` to different servers). | **L4 與 L7 負載平衡**：**L4（傳輸層）** 僅看 IP 與 Port 轉發，速度極快；**L7（應用層）** 會先解密 TLS 並讀取 HTTP 路徑與標頭，可依路徑分流。 |
| **CDN (`Content Delivery Network`)**: Places **Edge** servers near users worldwide (e.g., Tokyo Edge). Static assets (menu, cake photos) are cached on the edge's SSD (`Cache Hit`, `~41 ms`), while dynamic writes (`POST /orders`) still go upstream to Lisbon (`Cache Miss`). | **CDN（內容傳遞網路）**：透過 DNS 將用戶導向最近的 **邊緣節點 (Edge)**。靜態資源快取命中（`Cache Hit`）可在數十毫秒內回應；動態下單請求則轉往里斯本源站處理。 |

---

## 第五部分：2025–2026 最新網路技術趨勢補充 (Modern Networking Trends Supplement)

> **趨勢補充：** 以下內容為針對原影片架構的 **2025–2026 年最新業界標準與技術演進補充**，協助將教材觀念對齊當代生產環境。

| 技術領域 (Domain) | 英文最新趨勢精要 (English) | 繁體中文趨勢解析 (Traditional Chinese) |
| :--- | :--- | :--- |
| **Post-Quantum TLS & ECH** | **Hybrid PQC (`X25519MLKEM768`, RFC 10024)** defends against *"Harvest Now, Decrypt Later"* attacks. **Encrypted ClientHello (ECH)** hides the plaintext SNI domain in the first TLS packet using keys published in DNS. | **後量子加密與 ECH**：TLS 1.3 預設逐步導入結合傳統 `X25519` 與抗量子 `ML-KEM-768`（NIST FIPS 203）的混合金鑰交換，防範「先竊取、後解密」威脅；**ECH** 則加密 `ClientHello` 中的 SNI 網域名稱，避免 ISP 或中間設備窺探造訪網站。 |
| **Shorter TLS Lifespans** | Under **CA/Browser Forum Ballot SC-081v3**, max TLS certificate validity shrinks from 398 days → **200 days (2026)** → **100 days (2027)** → **47 days (2029)**. Let's Encrypt is also rolling out **45-day** and **6-day** profiles, making full ACME automation mandatory. | **憑證生命週期大幅縮短**：依 CA/Browser Forum 規範，公開 TLS 憑證最長效期自 2026 年 3 月降至 **200 天**，並將於 2029 年降至 **47 天**；Let's Encrypt 亦推出 **45 天**與 **6 天**短期憑證，手動續約已正式走入歷史，全面依賴 ACME 自動化。 |
| **Encrypted DNS & `HTTPS` Record** | **DoH (DNS over HTTPS)** and **DoQ (DNS over QUIC)** replace plaintext UDP port 53. **DNS `HTTPS` records (Type 65, RFC 9460)** deliver HTTP/3 ALPN hints and ECH keys in the initial DNS reply, cutting extra round trips. | **加密 DNS 與 `HTTPS` 紀錄**：DoH 與 DoQ 取代明文 Port 53 查詢，防止 DNS 監聽與竄改；**DNS `HTTPS` 紀錄（RFC 9460）** 可在首次查詢直接回傳 HTTP/3 支援資訊與 ECH 公鑰，省去額外試探往返（RTT）。 |
| **HTTP/3 & WebTransport** | **HTTP/3 (QUIC)** now carries >35–40% of global web traffic and supports seamless Wi-Fi ↔ 5G **Connection Migration**. **WebTransport** builds on QUIC to offer multiplexed streams and unreliable datagrams, succeeding WebSocket for real-time apps. | **HTTP/3 與 WebTransport 普及**：HTTP/3 全球流量占比突破 35%–40%，透過 Connection ID 讓手機切換 Wi-Fi 與 5G 時不斷線；**WebTransport** 則於 QUIC 之上同時提供可靠串流與不可靠資料報（Datagram），成為雲端遊戲、即時協作與 AI/AR 串流的新一代標準。 |
| **IPv6 >50% & Zero Trust (ZTNA)** | Global **IPv6** traffic peaked past **50%** (Google stats). Because **CGNAT** breaks traditional Port Forwarding, **WireGuard Mesh VPNs** (e.g., Tailscale) and **Cloudflare Tunnel + ZTNA** use outbound-only encrypted tunnels with identity-based MFA/SSO. | **IPv6 破半與零信任穿透**：Google 統計全球 IPv6 流量峰值已跨越 **50%**。針對電信商 CGNAT 導致傳統 Port Forwarding 失效，業界改採 **WireGuard Mesh VPN**（如 Tailscale）或 **Cloudflare Tunnel + ZTNA**，以「純外撥連線」搭配身份驗證（SSO/MFA），無須在路由器開孔。 |
| **eBPF & XDP Datapath** | To handle massive UDP/QUIC packet rates and L4 load balancing without kernel bottlenecks, modern Linux edge servers use **eBPF** and **XDP / `AF_XDP`** to route packets directly at the NIC driver level. | **eBPF 與 XDP 核心加速**：面對大量 QUIC/UDP 小封包與高併發負載平衡，現代 Linux 邊緣伺服器透過 **eBPF** 與 **XDP** 在網卡驅動層直接解析與轉發封包，繞過傳統核心網路堆疊瓶頸，大幅降低 CPU 消耗。 |

---

## 實戰除錯速查表 (Troubleshooting Cheat Sheet)

| 現象 / 錯誤訊息 (Symptom / Error) | 所屬層級 (Layer) | 常見原因與排查指令 (Cause & CLI Tool) |
| :--- | :--- | :--- |
| **Name not found / NXDOMAIN** | 應用層 (DNS) | 網域拼錯、DNS 紀錄未生效 → `dig <domain>` |
| **Your connection is not private / Code 10** | TLS 層 | 憑證過期或網域不符 → `openssl s_client -connect <host>:443` |
| **404 Not Found / 503 Service Unavailable** | 應用層 (HTTP) | 路徑錯誤或後端過載／當機 → `curl -v <url>` |
| **Address already in use** | 傳輸層 (Port) | 舊程式未關閉佔用 Port → `lsof -i :<port>` |
| **Connection Refused** | 傳輸層 (Port) | 目標機器有回應，但沒有程式在該 Port 監聽（或只監聽 `127.0.0.1`） |
| **Timed Out** | 網路層 / 防火牆 | 路由中斷，或封包被防火牆靜默丟棄 → `ping`、`traceroute` |
