// Paper 1 flashcard rows: [topic code, front, back].
export const P1_CARDS = [
  // 1.1.1 Architecture of the CPU
  [
    "1.1.1",
    "What is the main purpose of the CPU?",
    "To fetch, decode and execute instructions. It carries out the fetch-execute cycle for every instruction in a program.",
  ],
  [
    "1.1.1",
    "What does the Arithmetic Logic Unit (ALU) do?",
    "It performs arithmetic calculations (such as +, −, × and ÷) and logical comparisons (such as AND, OR and NOT) during the execute stage.",
  ],
  [
    "1.1.1",
    "What does the Control Unit (CU) do?",
    "It directs the flow of data through the CPU. It decodes instructions and sends control signals to the ALU, memory and other components so each step happens at the right time.",
  ],
  [
    "1.1.1",
    "What is the CPU cache?",
    "A small amount of very fast memory inside (or close to) the CPU. It stores frequently used instructions and data so the CPU does not have to wait for slower RAM.",
  ],
  [
    "1.1.1",
    "What is a register?",
    "A tiny, very fast storage location inside the CPU. Registers hold the instructions and data that the CPU is working on at that moment.",
  ],
  [
    "1.1.1",
    "What is von Neumann architecture?",
    "A computer design where instructions and data are stored together in the same main memory and travel over the same buses. The CPU fetches both from memory using the same set of registers.",
  ],
  [
    "1.1.1",
    "What does the Memory Address Register (MAR) hold?",
    "The address of the memory location that is about to be read from or written to.",
  ],
  [
    "1.1.1",
    "What does the Memory Data Register (MDR) hold?",
    "The data or instruction that has just been read from memory, or the data that is about to be written to memory.",
  ],
  [
    "1.1.1",
    "What does the Program Counter (PC) hold?",
    "The address of the next instruction to be fetched. It increases by one after each fetch so the program runs in order (unless a jump changes it).",
  ],
  [
    "1.1.1",
    "What does the Accumulator hold?",
    "The result of calculations and logical operations carried out by the ALU. It is a temporary working register.",
  ],
  [
    "1.1.1",
    "Describe the fetch-execute cycle.",
    "1. Fetch: the address in the PC is copied to the MAR, and the instruction at that address is read from memory into the MDR.\n2. Decode: the instruction is copied to the Control Unit, which works out what it means.\n3. Execute: the CU sends signals to carry out the instruction (for example, the ALU does a calculation).\n4. The cycle repeats for the next instruction.",
  ],

  // 1.1.2 CPU performance
  [
    "1.1.2",
    "How does clock speed affect CPU performance?",
    "Clock speed is the number of fetch-execute cycles the CPU can do per second, measured in hertz (Hz) or gigahertz (GHz). A higher clock speed means more cycles per second, so more instructions are processed per second.",
  ],
  [
    "1.1.2",
    "How does cache size affect CPU performance?",
    "A larger cache can store more frequently used instructions and data. This gives more cache hits and fewer slow requests to RAM, so the CPU works faster.",
  ],
  [
    "1.1.2",
    "How does the number of cores affect CPU performance?",
    "Each core can carry out its own fetch-execute cycle. More cores let the CPU run several instructions or programs at the same time (parallel processing), which speeds up multitasking and software written to use multiple cores.",
  ],

  // 1.1.3 Embedded systems
  [
    "1.1.3",
    "What is an embedded system?",
    "A small computer built into another device to carry out one dedicated function. It usually has limited hardware and software, low power use and a single purpose. The program is often stored in ROM or flash memory.",
  ],
  [
    "1.1.3",
    "Give examples of embedded systems.",
    "Washing machines, microwaves, digital cameras, car engine management systems, traffic lights, smart thermostats, pacemakers and fitness trackers. Each is built into a device to do one job.",
  ],

  // 1.2.1 Primary storage (memory)
  [
    "1.2.1",
    "Why does a computer need primary storage?",
    "The CPU can only work on instructions and data that it can reach very quickly. Primary storage (RAM, ROM, cache and registers) holds the programs and data currently in use and allows much faster access than secondary storage.",
  ],
  [
    "1.2.1",
    "What is RAM and how does it work?",
    "Random Access Memory is volatile, read/write primary memory. It temporarily stores the operating system, open programs and the data they are using. Its contents are lost when the power is turned off.",
  ],
  [
    "1.2.1",
    "What is ROM and what is it used for?",
    "Read Only Memory is non-volatile primary memory that keeps its contents when power is off. It stores the start-up instructions (the bootstrap loader or BIOS) that test the hardware and load the operating system into RAM. Normal programs cannot overwrite it.",
  ],
  [
    "1.2.1",
    "What is virtual memory?",
    "When RAM is full, part of secondary storage (usually the SSD or hard drive) is used as an extension of RAM. Sections of memory called pages are swapped between RAM and virtual memory. It stops programs crashing when RAM runs out, but it is much slower than RAM.",
  ],
  [
    "1.2.1",
    "What is the role of cache in memory?",
    "Cache is small, very fast memory that sits between the CPU and RAM. It stores instructions and data that are used often, so the CPU can fetch them faster than from RAM. It is much smaller and more expensive per byte than RAM.",
  ],
  // 1.2.2 Secondary storage
  [
    "1.2.2",
    "Why does a computer need secondary storage?",
    "Secondary storage is non-volatile, so it keeps the operating system, programs and files when the power is off. It has a much larger capacity than primary storage and costs less per gigabyte, though it is slower to access.",
  ],
  [
    "1.2.2",
    "Describe magnetic storage, with an example.",
    "Magnetic storage (for example a hard disk drive, HDD) stores data as magnetised areas on spinning metal platters, read and written by moving heads. It is cheap per GB and has a high capacity, which suits servers and backups. It is slower than solid state and can be damaged by knocks because it has moving parts.",
  ],
  [
    "1.2.2",
    "Describe optical storage, with an example.",
    "Optical storage (for example CD, DVD or Blu-ray) stores data as tiny pits and lands on a disc that a laser reads by reflecting light. It is cheap and portable, good for distributing films, music and software. It has a fairly low capacity, is slower than other types and is easily scratched.",
  ],
  [
    "1.2.2",
    "Describe solid-state storage, with an example.",
    "Solid-state storage (for example an SSD, USB flash drive or SD card) stores data in flash memory with no moving parts. It is fast, durable, silent and low power, which suits phones and laptops. It costs more per GB and each cell can only be written a limited number of times.",
  ],
  [
    "1.2.2",
    "Which factors help you choose a storage device or medium?",
    "Capacity (how much it holds), speed (how fast data is read and written), portability (how easy it is to carry), durability (how well it survives knocks and conditions), reliability (how unlikely it is to lose data) and cost.",
  ],
  [
    "1.2.2",
    "Choose storage for: a laptop used on the move, a large archive backup, and a music album sent by post.",
    "Laptop on the move: SSD — fast, light, no moving parts, survives knocks. Archive backup: magnetic hard drive — high capacity and cheap per GB. Music album to post: optical disc (CD) — cheap to produce and easy to post. A USB flash drive is also good for carrying files between computers.",
  ],

  // 1.2.3 Units of data storage
  [
    "1.2.3",
    "Put these units in order from smallest to largest: byte, bit, gigabyte, nibble, kilobyte, megabyte, petabyte, terabyte. How many bits are in a nibble and a byte?",
    "bit → nibble (4 bits) → byte (8 bits) → kilobyte (KB) → megabyte (MB) → gigabyte (GB) → terabyte (TB) → petabyte (PB). A nibble is 4 bits and a byte is 8 bits.",
  ],
  [
    "1.2.3",
    "How many bytes are in each unit in the OCR specification?",
    "1 KB = 1,000 bytes\n1 MB = 1,000 KB\n1 GB = 1,000 MB\n1 TB = 1,000 GB\n1 PB = 1,000 TB.\nOCR uses powers of 1,000 for these units, not 1,024.",
  ],
  [
    "1.2.3",
    "Why must all data be converted into binary for a computer to process it?",
    "A computer is built from electronic circuits and transistors that have two stable states: on or off (high or low voltage). Binary has only two digits, 1 and 0, so it matches those two states. Text, images and sound are all encoded as patterns of bits so they can be stored and processed.",
  ],
  [
    "1.2.3",
    "How do you convert between bits and bytes, and bytes and kilobytes?",
    "Divide bits by 8 to get bytes (multiply bytes by 8 to get bits). Divide bytes by 1,000 to get kilobytes. For example, 4,000 bits = 500 bytes = 0.5 KB.",
  ],
  [
    "1.2.3",
    "How do you calculate the data capacity needed for a file?",
    "Image: width × height × colour depth (in bits), then ÷ 8 for bytes.\nSound: sample rate × duration in seconds × bit depth (in bits), then ÷ 8 for bytes.\nText: number of characters × bits per character, then ÷ 8 for bytes.\nThen divide by 1,000 to change bytes into KB, and by 1,000 again for MB.",
  ],
  [
    "1.2.3",
    "Calculate the size of a 4,000 × 3,000 pixel image with a colour depth of 24 bits.",
    "4,000 × 3,000 × 24 = 288,000,000 bits.\n÷ 8 = 36,000,000 bytes.\n÷ 1,000,000 = 36 MB.",
  ],

  // 1.2.4a Data storage: numbers
  [
    "1.2.4a",
    "How do you convert a denary number to 8-bit binary?",
    "Write the place values 128, 64, 32, 16, 8, 4, 2, 1. Take the largest place value that fits, put a 1 there, subtract it, and repeat. Put 0 where a place value is not used.\nExample: 53 = 32 + 16 + 4 + 1 = 0011 0101.",
  ],
  [
    "1.2.4a",
    "How do you convert 8-bit binary to denary?",
    "Add the place values of every bit that is 1. Example: 0110 1110 = 64 + 32 + 8 + 4 + 2 = 110.",
  ],
  [
    "1.2.4a",
    "What are the rules for binary addition?",
    "0 + 0 = 0\n0 + 1 = 1\n1 + 0 = 1\n1 + 1 = 10 (write 0, carry 1)\n1 + 1 + 1 = 11 (write 1, carry 1).\nExample: 0101 (5) + 0011 (3) = 1000 (8).",
  ],
  [
    "1.2.4a",
    "What is an overflow error in binary addition?",
    "It happens when the result is too large to fit in the number of bits available. Adding two 8-bit numbers can give a carry out of the most significant bit. That ninth bit is lost, so the stored answer is wrong. For example, 200 + 100 = 300, which cannot fit in 8 bits (maximum 255).",
  ],
  [
    "1.2.4a",
    "What are hexadecimal digits and why is hexadecimal used?",
    "Hexadecimal is base 16 and uses 0–9 plus A=10, B=11, C=12, D=13, E=14, F=15. One hex digit holds exactly 4 bits (a nibble), so two hex digits hold one byte. Hex is a shorter, more readable way to write long binary strings, which makes errors easier to spot. It is used for colour codes, MAC addresses and memory addresses.",
  ],
  [
    "1.2.4a",
    "How do you convert between denary and 2-digit hexadecimal?",
    "Denary to hex: divide by 16. The remainder is the second digit; the quotient is the first digit. Example: 173 ÷ 16 = 10 remainder 13, so 173 = AD.\nHex to denary: multiply the first digit by 16 and add the second. Example: 2F = (2 × 16) + 15 = 47.",
  ],
  [
    "1.2.4a",
    "How do you convert between binary and hexadecimal?",
    "Split the binary into groups of four bits from the right, then convert each group to one hex digit. Example: 1011 1101 = BD.\nTo go from hex to binary, turn each hex digit into four bits. Example: 3F = 0011 1111. Pad with zeros on the left if needed.",
  ],
  [
    "1.2.4a",
    "What does a binary shift do?",
    "A left shift moves every bit left and fills the empty right-hand bits with 0. Each place moved left multiplies the value by 2 (two places = ×4).\nA right shift moves every bit right; the bits that fall off the right end are lost, and zeros fill the left. Each place moved right divides the value by 2 (integer division).\nExample: 0000 1010 (10) shifted left 2 = 0010 1000 (40); shifted right 2 = 0000 0010 (2).",
  ],

  // 1.2.4b Data storage: characters
  [
    "1.2.4b",
    "What is a character set?",
    "A list of all the characters that a computer can represent, where every character has its own unique binary code. Examples include ASCII and Unicode.",
  ],
  [
    "1.2.4b",
    "Compare ASCII and Unicode.",
    "ASCII uses 7 bits (128 characters; 8-bit extended ASCII gives 256), enough for English letters, digits and basic punctuation. Unicode uses a much larger range of codes (for example 8, 16 or 32 bits per character) so it can represent characters from almost every language, plus symbols and emoji. Unicode needs more storage per character than ASCII.",
  ],
  [
    "1.2.4b",
    "How is the number of characters a character set can represent linked to bits per character?",
    "With n bits per character you can represent 2ⁿ different characters. 7 bits gives 2⁷ = 128 characters; 8 bits gives 2⁸ = 256; 16 bits gives 2¹⁶ = 65,536. More bits per character means more possible characters but more storage needed for each character.",
  ],
  // 1.2.4c Data storage: images
  [
    "1.2.4c",
    "How is a bitmap image stored in binary?",
    "The image is divided into a grid of pixels. Each pixel is given a binary code that represents its colour. The codes are stored in order, row by row, along with metadata. Resolution is the number of pixels (width × height) and colour depth is the number of bits used per pixel.",
  ],
  [
    "1.2.4c",
    "What is image metadata?",
    "Data about the image file rather than its pixels, such as its width and height, resolution, colour depth, file format and date created. It is stored with the file so software knows how to display it.",
  ],
  [
    "1.2.4c",
    "How does resolution affect image quality and file size?",
    "Higher resolution means more pixels, so the image looks sharper and more detailed — but the file is larger. Lower resolution gives a blocky, pixelated image and a smaller file.",
  ],
  [
    "1.2.4c",
    "How does colour depth affect image quality and file size?",
    "Higher colour depth means more bits per pixel, so there are more possible colours (2ⁿ), smoother gradients and better quality — but a larger file. Lower colour depth means fewer colours, which can cause banding or a posterised look, and a smaller file.",
  ],
  [
    "1.2.4c",
    "How do you calculate the file size of an uncompressed bitmap image?",
    "File size in bits = width in pixels × height in pixels × colour depth in bits. Divide by 8 for bytes.\nExample: 1920 × 1080 at 24-bit = 49,766,400 bits ÷ 8 = 6,220,800 bytes ≈ 6.22 MB.",
  ],

  // 1.2.4d Data storage: sound
  [
    "1.2.4d",
    "How is sound sampled and stored in digital form?",
    "A microphone converts sound into an analogue electrical wave. An analogue-to-digital converter measures the wave's amplitude at regular intervals (the sample rate) and records each measurement as a binary number using a fixed number of bits (the bit depth). The computer can then store and play back the samples.",
  ],
  [
    "1.2.4d",
    "How does sample rate affect sound quality and file size?",
    "Sample rate is the number of samples taken per second (measured in Hz). A higher sample rate captures the wave more accurately, giving better playback quality, but creates more samples and therefore a larger file. A lower sample rate gives lower quality and a smaller file.",
  ],
  [
    "1.2.4d",
    "How does bit depth affect sound quality and file size?",
    "Bit depth is the number of bits used for each sample. A higher bit depth gives more possible amplitude values, so the recording is more accurate with less background noise, but each sample takes more space. Lower bit depth gives poorer quality (more quantisation noise) and a smaller file.",
  ],
  [
    "1.2.4d",
    "How does duration affect a sound file?",
    "A longer recording contains more samples at the same sample rate, so its file size increases in proportion to its length. Duration does not change the playback quality.",
  ],
  [
    "1.2.4d",
    "How do you calculate the size of an uncompressed sound file?",
    "File size in bits = sample rate (Hz) × duration (seconds) × bit depth (bits). Divide by 8 for bytes.\nExample: 44,100 Hz × 10 s × 16 bits = 7,056,000 bits ÷ 8 = 882,000 bytes (882 KB).",
  ],

  // 1.2.5 Compression
  [
    "1.2.5",
    "Why is compression needed?",
    "Compression makes files smaller. That saves storage space and reduces the time and bandwidth needed to send files over a network, so downloads, uploads and streaming are faster.",
  ],
  [
    "1.2.5",
    "What is lossy compression?",
    "A method that permanently removes some data, usually details people are unlikely to notice. The file becomes much smaller, but the original cannot be restored exactly and quality drops. Examples: JPEG images, MP3 audio. Good for photos, music and video where some loss is acceptable.",
  ],
  [
    "1.2.5",
    "What is lossless compression?",
    "A method that reduces file size without throwing any data away, so the original file can be rebuilt exactly. Files are larger than with lossy compression, but no quality is lost. Examples: PNG images, ZIP files, FLAC audio. Good for text, code, medical images and backups.",
  ],
  [
    "1.2.5",
    "How does run-length encoding (RLE) work?",
    "RLE is a lossless method. It replaces runs of the same value with one value and a count. Example: AAAABBBCCD becomes 4A 3B 2C 1D. It works very well when data repeats in long runs, but can make random data larger.",
  ],

  // 1.3.1 Networks and topologies
  [
    "1.3.1",
    "What is a LAN and what is a WAN?",
    "A Local Area Network covers a small geographical area such as a home, school or office. The organisation owns and manages its equipment (switches, cables, wireless access points).\nA Wide Area Network covers a large geographical area such as a country or the world. It uses communication infrastructure leased from telecom companies. The Internet is the largest WAN.",
  ],
  [
    "1.3.1",
    "What factors affect the performance of a network?",
    "The number of devices and how much data they send (congestion), the bandwidth available, wired versus wireless connections, signal quality, distance and interference, the quality of hardware such as the router, switch and NIC, and the network topology.",
  ],
  [
    "1.3.1",
    "How does a client-server network work? Give its advantages and disadvantages.",
    "Clients (laptops, phones) request files, web pages or services from a central server, which stores resources and manages access. Advantages: central management, easier backups, central security and user accounts. Disadvantages: the server is expensive, can become a bottleneck, and is a single point of failure — if it goes down, clients lose access.",
  ],
  [
    "1.3.1",
    "How does a peer-to-peer network work? Give its advantages and disadvantages.",
    "All computers (peers) are equal and connect directly to share files, printers or processing power; there is no central server. Advantages: cheap and easy to set up, no single point of failure, no expensive server. Disadvantages: harder to manage security and backups, data is spread across devices, and performance varies because a peer may be switched off.",
  ],
  [
    "1.3.1",
    "What is a Network Interface Controller (NIC) and what does it do?",
    "A hardware component (often built into the motherboard) that connects a device to a network. It converts data into signals for the transmission medium and back again, and provides the device with its unique MAC address.",
  ],
  [
    "1.3.1",
    "What is a wireless access point (WAP)?",
    "A device that lets wireless devices (using Wi-Fi) connect to a wired LAN. It receives and sends radio signals and acts as a bridge between the wireless and wired parts of the network.",
  ],
  [
    "1.3.1",
    "What does a switch do in a LAN?",
    "A switch connects several devices in a LAN. It receives data and forwards it only to the device it is addressed to, using MAC addresses. This is more efficient than sending data to every device, and reduces unnecessary traffic and collisions.",
  ],
  [
    "1.3.1",
    "What does a router do?",
    "A router connects two or more different networks, for example a home LAN to the Internet. It examines the destination IP address of each data packet and forwards it along the best route. Many home routers also include a switch, wireless access point and firewall.",
  ],
  [
    "1.3.1",
    "What is transmission media?",
    "The physical material that carries data between devices. Wired media include copper cables (such as Ethernet twisted pair or coaxial cable) and fibre-optic cable, which carries data as pulses of light. Wireless media use radio waves, microwaves or infrared (for example Wi-Fi, Bluetooth).",
  ],
  [
    "1.3.1",
    "What are the Internet, DNS, hosting and the cloud?",
    "The Internet is a worldwide collection of interconnected networks. DNS (Domain Name System) translates a domain name such as example.com into the IP address of its server.\nHosting means storing website files and data on a web server connected to the Internet. The cloud means using remote servers owned by a provider, over the Internet, for storage, software or processing. Users rent what they need and can access it from anywhere.",
  ],
  [
    "1.3.1",
    "What is the difference between a web server and a web client?",
    "A web client is software (usually a browser) on a user's device. It requests web pages from a server and renders the HTML and other files it receives. A web server stores the website files and responds to client requests, sending the pages back using HTTP or HTTPS.",
  ],
  [
    "1.3.1",
    "Describe a star network topology and give its advantages and disadvantages.",
    "Every device is connected to a central switch or hub, and all data passes through the centre. Advantages: fast connections, easy to add or remove devices, and a failure of one device or cable does not affect the others. Disadvantages: extra cabling, and if the central device fails the whole network goes down.",
  ],
  [
    "1.3.1",
    "Describe a mesh network topology and give its advantages and disadvantages.",
    "Devices are connected to several others (or every other device), so there are multiple routes for data. Advantages: no single point of failure — data can take another route if one connection fails; good fault tolerance and wireless coverage. Disadvantages: many connections and cables, so it is expensive and harder to set up and manage.",
  ],
  // 1.3.2 Wired and wireless networks, protocols and layers
  [
    "1.3.2",
    "What is Ethernet?",
    "A wired network connection using cables (usually twisted-pair copper, or fibre-optic for longer distances). It is fast, reliable and hard to intercept without physical access, so it is common in LANs. Its disadvantage is that devices are tied to cables and need a port.",
  ],
  [
    "1.3.2",
    "What is Wi-Fi?",
    "A wireless LAN technology that uses radio waves to connect devices to a wireless access point. It lets devices move around without cables and is easy to add devices to. It can suffer from interference, weakened signal with distance and walls, and is less secure if encryption is weak.",
  ],
  [
    "1.3.2",
    "What is Bluetooth used for?",
    "A short-range wireless technology for connecting devices directly, such as headphones, keyboards, speakers or phones in a car. It uses little power and is good for personal devices, but has a very short range (about 10 metres) and a lower data rate than Wi-Fi. Devices must be paired.",
  ],
  [
    "1.3.2",
    "What is encryption?",
    "Scrambling data using a key so it becomes unreadable to anyone without the matching key. If data is intercepted in transit or a device is stolen, the data stays protected. Encryption is used in HTTPS, Wi-Fi security (WPA2/WPA3), VPNs and encrypted drives.",
  ],
  [
    "1.3.2",
    "What is an IP address and what is a MAC address?",
    "An IP address is a unique address given to a device on a network. It shows which network the device is on so routers can deliver packets; it can change when the device joins another network. IPv4 is 32-bit (for example 192.168.1.10) and IPv6 is 128-bit hexadecimal.\nA MAC address is a unique 48-bit hexadecimal address fixed to a NIC by the manufacturer. It does not change and switches use it to deliver data to the right device on a LAN.",
  ],
  [
    "1.3.2",
    "What is a protocol?",
    "A set of rules that defines how devices communicate over a network. Protocols set out how data is formatted, the order messages are sent, how errors are detected and how fast data can be sent. Both devices must use the same protocol.",
  ],
  [
    "1.3.2",
    "What is a network standard and why are standards important?",
    "A standard is an agreed specification that hardware and software should follow, for example IEEE 802.11 for Wi-Fi or IEEE 802.3 for Ethernet. Standards let equipment from different manufacturers work together on the same network, and help ensure quality, safety and compatibility.",
  ],
  [
    "1.3.2",
    "What do TCP and IP each do?",
    "TCP (Transmission Control Protocol) breaks data into packets, puts them in order, checks for errors and requests lost packets again. IP (Internet Protocol) adds the source and destination IP addresses and routes packets across networks to their destination.",
  ],
  [
    "1.3.2",
    "What are HTTP and HTTPS used for?",
    "HTTP (HyperText Transfer Protocol) is the set of rules a web browser and web server use to request and send web pages.\nHTTPS (HTTP Secure) does the same but over an encrypted connection. It protects data such as passwords, messages and card details from interception, so it is used for online banking and shopping.",
  ],
  [
    "1.3.2",
    "What is FTP used for?",
    "File Transfer Protocol is used to upload and download files between a client and a server over a network. It is often used to move website files from a developer's computer to a web server.",
  ],
  [
    "1.3.2",
    "What is the difference between POP and IMAP?",
    "Both are email protocols for retrieving messages from a mail server. POP downloads messages to one device and usually removes them from the server, so other devices do not see them and changes are not synced. IMAP keeps messages on the server and syncs them across devices, including folders and read status, but needs a connection to view mail.",
  ],
  [
    "1.3.2",
    "What is SMTP used for?",
    "Simple Mail Transfer Protocol is used to send (push) outgoing email: from an email client to a mail server, and between mail servers on the way to the recipient. POP or IMAP is then used to retrieve the message.",
  ],
  [
    "1.3.2",
    "What is a layer in networking and why are layers useful?",
    "Layers split networking into separate levels, each responsible for one part of the job (for example, one layer handles physical signals while another handles web pages). Each layer only interacts with the layers above and below it. Benefits: it is easier to design, change or fix one layer without affecting the others; different manufacturers' products can work together; and complex communication is simpler to manage.",
  ],

  // 1.4.1 Threats to computer systems and networks
  [
    "1.4.1",
    "What is malware? Name common types and what they do.",
    "Malicious software installed without permission to cause harm or gain access. Types include:\n• Virus — attaches to a legitimate file and spreads when the file is opened or run.\n• Worm — copies itself and spreads across networks on its own.\n• Trojan — hides inside software that looks useful or legitimate.\n• Spyware — secretly monitors activity and collects data.\n• Ransomware — encrypts files and demands payment for the key.\n• Keylogger — records keystrokes to steal passwords and messages.",
  ],
  [
    "1.4.1",
    "What is social engineering? Give examples.",
    "Tricking people into giving away confidential information or access, rather than attacking the technology. People are often the weakest point in security. Examples: phishing emails or texts that pretend to be a bank and lead to fake login pages, phone calls (vishing), baiting with free USBs, shoulder surfing and impersonation.",
  ],
  [
    "1.4.1",
    "What is a brute-force attack?",
    "An attacker tries many possible passwords or keys, often automatically using a list of common passwords, until one works. Long, complex, unique passwords make this take too long; account lockouts, multi-factor authentication and rate limiting also help stop it.",
  ],
  [
    "1.4.1",
    "What is a denial of service (DoS) attack?",
    "An attacker floods a server or network with a huge number of requests or data from one source, so it cannot respond to legitimate users. A DDoS (distributed DoS) uses many compromised devices (a botnet) to send the traffic at once. The aim is to make a service unavailable, not usually to steal data.",
  ],
  [
    "1.4.1",
    "What is data interception and theft?",
    "Interception means catching data while it travels over a network, for example by eavesdropping on unsecured Wi-Fi or placing a man-in-the-middle device. Theft means stealing data directly, such as taking a laptop, USB drive or backup. Encryption, VPNs and physical security reduce the risk.",
  ],
  [
    "1.4.1",
    "What is SQL injection?",
    "An attacker types SQL commands into an input box (for example `' OR '1'='1`) so the program runs them as part of a database query. This can reveal, change or delete data, or let the attacker log in without a password. It happens when input is not checked or sanitised. Prevention includes input validation, parameterised queries and giving the database account only the permissions it needs.",
  ],
  // 1.4.2 Identifying and preventing vulnerabilities
  [
    "1.4.2",
    "What is penetration testing?",
    "Authorised security specialists try to break into a system, simulating the methods real attackers use, to find weaknesses before criminals do. They report the vulnerabilities so they can be fixed. It can be done with or without inside knowledge of the system (white-box or black-box testing).",
  ],
  [
    "1.4.2",
    "How does anti-malware software protect a system?",
    "It scans files, programs, downloads and network traffic for known malware patterns (signatures) and suspicious behaviour. It can block, quarantine or remove threats. Its definitions must be kept up to date to catch new malware.",
  ],
  [
    "1.4.2",
    "How does a firewall help protect a network?",
    "A firewall sits between a network and the outside world and checks incoming and outgoing traffic against rules. It can block unauthorised connections, suspicious packets, certain ports or applications. It can be software or a separate hardware device.",
  ],
  [
    "1.4.2",
    "How do user access levels improve security?",
    "Each user is given only the permissions their role needs (least privilege). For example, a student can read files but not delete them, while an administrator can manage accounts. This limits the damage from mistakes, stolen accounts or malware and protects confidential data.",
  ],
  [
    "1.4.2",
    "How do passwords help protect a system, and how should they be managed?",
    "Passwords prove a user's identity. Strong passwords are long, use a mix of characters, avoid personal details and are different for each account. Systems should store passwords hashed and salted (not in plain text), limit failed login attempts and offer multi-factor authentication. Users should change a password if they think it is known.",
  ],
  [
    "1.4.2",
    "How does encryption prevent data theft?",
    "Encryption scrambles data using a key so it is meaningless without the matching key. It protects data while it is being sent (for example HTTPS) and while it is stored (for example an encrypted drive). If a device or message is stolen, the thief still cannot read the data.",
  ],
  [
    "1.4.2",
    "What is physical security and why is it needed?",
    "Measures that stop people physically reaching or taking equipment and data. Examples: locked server rooms and cabinets, keycards, biometric scanners, security guards, CCTV, locked device cases, screen locks and disabling unused ports. Physical security prevents direct theft, damage and tampering.",
  ],

  // 1.5.1 Operating systems
  [
    "1.5.1",
    "What is the purpose of an operating system?",
    "An operating system manages the computer's hardware and software resources and provides a way for users and programs to use the hardware. It controls memory, peripherals, users and files, and provides a user interface.",
  ],
  [
    "1.5.1",
    "Compare a GUI and a CLI as user interfaces.",
    "A Graphical User Interface uses windows, icons, menus and a pointer. It is easy for beginners and good for multitasking, but needs more memory and processing power. A Command Line Interface uses typed text commands. It is powerful, precise and uses few resources, and can be automated with scripts, but users must learn the commands and it is less visual.",
  ],
  [
    "1.5.1",
    "What is memory management and multitasking?",
    "Memory management: the OS decides where each program and its data are stored in RAM, allocates and frees memory, and moves pages to virtual memory when RAM is full. Multitasking: the OS shares CPU time between open programs (time-slicing), switching quickly between them so they appear to run at the same time.",
  ],
  [
    "1.5.1",
    "What is peripheral management and what is a driver?",
    "The OS controls input and output devices such as printers, keyboards, mice and screens. A driver is a small program that tells the OS how to communicate with a particular device, translating general commands into signals the device understands. The OS also manages queues, such as a print queue, and buffers data.",
  ],
  [
    "1.5.1",
    "What does user management involve?",
    "The OS creates and manages user accounts, checks logins and passwords, and gives each user the right access level and permissions. It keeps separate settings and files for each user, can log activity and lets an administrator add, change or remove accounts.",
  ],
  [
    "1.5.1",
    "What does file management involve?",
    "The OS organises how files and folders are stored on secondary storage: creating, naming, moving, copying, renaming and deleting files; keeping a directory structure; managing permissions; and tracking where each file's data is stored.",
  ],

  // 1.5.2 Utility software
  [
    "1.5.2",
    "What is utility software and why is it needed?",
    "Utility software carries out extra maintenance, protection or housekeeping tasks that the operating system may not do itself. It helps keep the computer secure, efficient and well organised. The OCR examples are encryption software, defragmentation and data compression.",
  ],
  [
    "1.5.2",
    "What does defragmentation software do?",
    "On a magnetic hard drive, files can become split into pieces stored in different places (fragmented). Defragmentation rearranges the pieces so each file is stored together, which reduces the distance the read/write head must move and speeds up access. It is not needed on SSDs, which have no moving parts.",
  ],
  [
    "1.5.2",
    "What does data compression software do?",
    "It uses a compression method (lossy or lossless) to make files smaller. This saves storage space and makes files faster to send or back up. Examples: zipping a folder of documents, or compressing images and videos.",
  ],
  [
    "1.5.2",
    "What does encryption software do?",
    "It scrambles files or whole drives using a key so the data cannot be read without the key or password. It can decrypt the data again for an authorised user. This protects data if a device is lost or stolen or a file is intercepted.",
  ],

  // 1.6.1 Ethical, legal, cultural and environmental impacts
  [
    "1.6.1",
    "What are ethical issues in computing?",
    "Questions about what is right, fair and moral, even when no law is broken. Examples: bias in AI systems, surveillance and tracking, use of personal data without proper consent, accessibility for disabled users, the digital divide, automation replacing jobs, and the spread of misinformation or harmful content.",
  ],
  [
    "1.6.1",
    "What does the Data Protection Act 2018 require?",
    "It protects personal data held by organisations. Personal data must be used lawfully, fairly and transparently; collected for a specific purpose; limited to what is needed; accurate and kept up to date; kept no longer than necessary; and kept secure. People have rights, including to see their data, correct it and have it erased. The Information Commissioner's Office (ICO) enforces the Act.",
  ],
  [
    "1.6.1",
    "What offences does the Computer Misuse Act 1990 cover?",
    "It makes it illegal to: access computer material without permission (for example guessing someone's password or viewing their files); access a computer without permission with the intent to commit another crime; and carry out unauthorised acts that damage or impair a computer's operation (for example spreading malware or a DoS attack). Convictions can lead to fines or prison.",
  ],
  [
    "1.6.1",
    "What does the Copyright, Designs and Patents Act 1988 protect?",
    "It protects original creative works, including software, music, films, books, images and designs. It is illegal to copy, share, download or use these works without permission or a valid licence from the copyright owner. It protects the owner's right to control and earn money from their work.",
  ],
  [
    "1.6.1",
    "Compare open source and proprietary software licences.",
    "Open source software makes its source code available, so users can inspect, modify and share it under the licence terms (often free; examples: Linux, Firefox). Support usually comes from the community, and the licence may require shared changes to stay open.\nProprietary software is owned by a company and sold under a restrictive licence. Source code is hidden, copying or modifying is not allowed, and support is provided by the company (examples: Windows, Microsoft Office).",
  ],
  [
    "1.6.1",
    "What cultural issues can digital technology cause or solve?",
    "It can widen the digital divide: people without devices, internet access or skills are left behind in education and work, especially in poorer or rural areas. It changes how people communicate, work and spend free time, and can spread global culture or threaten local languages and traditions. It can also improve access to education, health information and culture.",
  ],
  [
    "1.6.1",
    "What environmental issues are linked to digital technology?",
    "Devices and data centres use large amounts of electricity, often from fossil fuels, which adds carbon emissions. Manufacturing devices uses scarce metals and energy. Discarded electronics create e-waste that can leak toxic chemicals into soil and water. Solutions include recycling, energy-efficient hardware, renewable power, and repairing or keeping devices for longer.",
  ],
  [
    "1.6.1",
    "What privacy issues does digital technology raise?",
    "Organisations and websites collect personal data such as names, locations, browsing habits and images. This can lead to tracking, targeted advertising, profiling, surveillance, identity theft or data breaches. People may not know what is collected or how it is used, so consent, privacy settings and laws such as the Data Protection Act matter.",
  ],
];
