// =========================================
// STUDYMATE AI - KNOWLEDGE BASE
// =========================================

const studyKnowledge = {

    // =====================================
    // DBMS
    // =====================================

    dbms: {

        title: "Database Management System (DBMS)",

        definition:
            "A Database Management System (DBMS) is software used to create, store, organize, manage and retrieve data from a database.",

        points: [
            "It manages large amounts of data.",
            "It allows users to insert, update and delete data.",
            "It provides security for stored data.",
            "It reduces data redundancy.",
            "It supports data sharing between users.",
            "Examples include MySQL, Oracle, PostgreSQL and Microsoft SQL Server."
        ],

        example:
            "A college can use a DBMS to store student names, roll numbers, courses and marks.",

        examTip:
            "Remember: DBMS is software that manages databases."
    },


    "primary key": {

        title: "Primary Key",

        definition:
            "A primary key is a field or combination of fields that uniquely identifies each record in a database table.",

        points: [
            "It uniquely identifies each record.",
            "Duplicate values are not allowed.",
            "A primary key cannot contain NULL values.",
            "A table normally has one primary key.",
            "It helps maintain data integrity."
        ],

        example:
            "In a Student table, Roll_No can be used as the primary key because every student has a unique roll number.",

        examTip:
            "Remember: Primary Key = uniquely identifies a record."
    },


    normalization: {

        title: "Normalization",

        definition:
            "Normalization is the process of organizing data in a database to reduce data redundancy and improve data integrity.",

        points: [
            "It reduces duplicate data.",
            "It improves data consistency.",
            "It divides large tables into smaller related tables.",
            "It helps avoid insertion, deletion and update anomalies.",
            "Important normal forms include 1NF, 2NF, 3NF and BCNF."
        ],

        example:
            "Instead of storing student and department information repeatedly in one large table, the information can be separated into Student and Department tables.",

        examTip:
            "Remember: Normalization mainly reduces redundancy and improves data integrity."
    },


    // =====================================
    // OPERATING SYSTEM
    // =====================================

    "operating system": {

        title: "Operating System",

        definition:
            "An Operating System (OS) is system software that manages computer hardware and software resources and provides services to application programs.",

        points: [
            "It manages processes.",
            "It manages memory.",
            "It manages files.",
            "It controls input and output devices.",
            "It provides security.",
            "It provides an interface between the user and computer."
        ],

        example:
            "Windows, Linux, macOS and Android are examples of operating systems.",

        examTip:
            "Remember: OS acts as an interface between the user and computer hardware."
    },


    "process": {

        title: "Process",

        definition:
            "A process is a program that is currently being executed.",

        points: [
            "A process is an active program.",
            "It requires memory and CPU resources.",
            "A process has a process ID.",
            "A process can have different states.",
            "Common states include New, Ready, Running, Waiting and Terminated."
        ],

        example:
            "When you open a calculator application, the running calculator program becomes a process.",

        examTip:
            "Program = passive; Process = program in execution."
    },


    "deadlock": {

        title: "Deadlock",

        definition:
            "Deadlock is a situation in which two or more processes wait indefinitely for resources held by each other.",

        points: [
            "Processes wait for resources.",
            "Each process may hold a resource while waiting for another.",
            "The processes cannot continue.",
            "Four necessary conditions are mutual exclusion, hold and wait, no preemption and circular wait.",
            "Deadlock can be handled using prevention, avoidance, detection and recovery."
        ],

        example:
            "Process P1 holds Resource A and waits for Resource B, while Process P2 holds Resource B and waits for Resource A.",

        examTip:
            "Remember the four conditions: Mutual Exclusion, Hold and Wait, No Preemption and Circular Wait."
    },


    // =====================================
    // COMPUTER ARCHITECTURE
    // =====================================

    "computer architecture": {

        title: "Computer Architecture",

        definition:
            "Computer architecture describes the structure and organization of a computer system and how its components work together.",

        points: [
            "It includes the CPU, memory and input/output systems.",
            "The CPU contains the ALU, Control Unit and registers.",
            "Memory stores programs and data.",
            "Input devices provide data to the computer.",
            "Output devices present processed information."
        ],

        example:
            "A computer system contains a processor, RAM, storage, input devices and output devices that work together.",

        examTip:
            "Remember the major components: CPU, Memory, Input and Output."
    },


    "instruction cycle": {

        title: "Instruction Cycle",

        definition:
            "The instruction cycle is the sequence of operations performed by the CPU to fetch and execute an instruction.",

        points: [
            "Fetch the instruction from memory.",
            "Decode the instruction.",
            "Determine the required operation.",
            "Execute the instruction.",
            "Store the result if required."
        ],

        example:
            "The CPU fetches an ADD instruction, decodes it and performs the addition operation.",

        examTip:
            "Remember: Fetch → Decode → Execute."
    },


    "addressing modes": {

        title: "Addressing Modes",

        definition:
            "Addressing modes specify how an instruction identifies the operand or data required for an operation.",

        points: [
            "Immediate addressing",
            "Direct addressing",
            "Indirect addressing",
            "Register addressing",
            "Register indirect addressing",
            "Indexed addressing"
        ],

        example:
            "In immediate addressing, the actual value of the operand is given directly in the instruction.",

        examTip:
            "Addressing mode tells the CPU where or how to find the operand."
    },


    // =====================================
    // DIGITAL LOGIC
    // =====================================

    "logic gates": {

        title: "Logic Gates",

        definition:
            "Logic gates are electronic circuits that perform logical operations on binary inputs.",

        points: [
            "AND gives 1 only when all inputs are 1.",
            "OR gives 1 when at least one input is 1.",
            "NOT gives the complement of the input.",
            "NAND is the complement of AND.",
            "NOR is the complement of OR.",
            "XOR gives 1 when inputs are different.",
            "XNOR gives 1 when inputs are the same."
        ],

        example:
            "For an AND gate, inputs 1 and 1 produce output 1.",

        examTip:
            "Learn the truth tables of AND, OR, NOT, NAND, NOR, XOR and XNOR."
    },


    "flip flop": {

        title: "Flip-Flop",

        definition:
            "A flip-flop is a sequential digital circuit that can store one bit of binary information.",

        points: [
            "It has two stable states.",
            "It can store either 0 or 1.",
            "Flip-flops are used as memory elements.",
            "Common types are SR, D, JK and T flip-flops.",
            "They are widely used in registers and counters."
        ],

        example:
            "A D flip-flop can store one binary value and is commonly used in registers.",

        examTip:
            "Remember the main types: SR, D, JK and T."
    },


    "half adder": {

        title: "Half Adder",

        definition:
            "A half adder is a combinational circuit used to add two binary bits.",

        points: [
            "It has two inputs.",
            "It produces Sum and Carry outputs.",
            "Sum is produced using an XOR gate.",
            "Carry is produced using an AND gate.",
            "It does not have a carry input."
        ],

        example:
            "For inputs A = 1 and B = 1, Sum = 0 and Carry = 1.",

        examTip:
            "Half Adder = XOR for Sum + AND for Carry."
    },


    // =====================================
    // C PROGRAMMING
    // =====================================

    "c programming": {

        title: "C Programming",

        definition:
            "C is a general-purpose programming language widely used for system programming, application development and learning programming fundamentals.",

        points: [
            "C is a structured programming language.",
            "It supports functions.",
            "It supports pointers.",
            "It provides different data types.",
            "It supports arrays and structures.",
            "C programs are compiled before execution."
        ],

        example:
            "A simple C program can take input from the user, process it and display the result.",

        examTip:
            "Learn data types, operators, loops, functions, arrays and pointers carefully."
    },


    "pointers": {

        title: "Pointers in C",

        definition:
            "A pointer is a variable that stores the memory address of another variable.",

        points: [
            "Pointers store addresses.",
            "The * operator is used to access the value at an address.",
            "The & operator is used to obtain an address.",
            "Pointers are useful for dynamic memory and functions.",
            "Pointers are commonly used with arrays and structures."
        ],

        example:
            "If x stores 10, a pointer can store the memory address of x.",

        examTip:
            "Remember: Pointer stores an address, not the normal data value."
    },


    // =====================================
    // COMPUTER NETWORKS
    // =====================================

    "computer networks": {

        title: "Computer Networks",

        definition:
            "A computer network is a group of interconnected computers and devices that communicate and share resources.",

        points: [
            "Networks allow data sharing.",
            "They allow resource sharing.",
            "They support communication between devices.",
            "LAN, MAN and WAN are common types of networks.",
            "Network devices include switches, routers and access points."
        ],

        example:
            "Computers connected within a college laboratory can form a LAN.",

        examTip:
            "Remember: A network connects devices so they can communicate and share resources."
    },


    "tcp ip": {

        title: "TCP/IP",

        definition:
            "TCP/IP is a collection of communication protocols used for communication over computer networks and the Internet.",

        points: [
            "TCP provides reliable delivery of data.",
            "IP is responsible for addressing and routing packets.",
            "TCP/IP uses layers to organize network communication.",
            "It is the basic protocol suite used by the Internet.",
            "Common protocols include HTTP, HTTPS, DNS, FTP and SMTP."
        ],

        example:
            "When you open a website, several TCP/IP protocols work together to deliver the requested data.",

        examTip:
            "TCP focuses on reliable delivery, while IP focuses on addressing and routing."
    },


    // =====================================
    // WEB DEVELOPMENT
    // =====================================

    html: {

        title: "HTML",

        definition:
            "HTML (HyperText Markup Language) is the standard markup language used to create the structure of web pages.",

        points: [
            "HTML defines the structure of a webpage.",
            "It uses tags and elements.",
            "It can contain headings, paragraphs, images, links and forms.",
            "HTML works with CSS and JavaScript.",
            "HTML files normally use the .html extension."
        ],

        example:
            "The <h1> tag is used to create a main heading on a webpage.",

        examTip:
            "HTML = Structure of a webpage."
    },


    css: {

        title: "CSS",

        definition:
            "CSS (Cascading Style Sheets) is used to control the appearance and layout of HTML webpages.",

        points: [
            "CSS controls colors.",
            "CSS controls fonts.",
            "CSS controls spacing.",
            "CSS creates layouts.",
            "CSS can make websites responsive."
        ],

        example:
            "CSS can change the background color, font size and spacing of an HTML element.",

        examTip:
            "CSS = Style and appearance of a webpage."
    },


    javascript: {

        title: "JavaScript",

        definition:
            "JavaScript is a programming language used to add interactivity and dynamic behavior to webpages.",

        points: [
            "JavaScript can respond to user actions.",
            "It can modify HTML elements.",
            "It can modify CSS styles.",
            "It can validate forms.",
            "It can communicate with servers using web APIs."
        ],

        example:
            "JavaScript can display a message when a user clicks a button.",

        examTip:
            "HTML gives structure, CSS gives style, and JavaScript adds behavior."
    },


    // =====================================
    // DATA STRUCTURES
    // =====================================

    "data structures": {

        title: "Data Structures",

        definition:
            "A data structure is a method of organizing and storing data so that it can be accessed and processed efficiently.",

        points: [
            "Arrays store elements in an indexed structure.",
            "Stacks follow LIFO.",
            "Queues follow FIFO.",
            "Linked lists use connected nodes.",
            "Trees represent hierarchical data.",
            "Graphs represent relationships between objects."
        ],

        example:
            "A stack can be used to store browser history or perform undo operations.",

        examTip:
            "Remember: Stack = LIFO and Queue = FIFO."
    },


    "stack": {

        title: "Stack",

        definition:
            "A stack is a linear data structure that follows the LIFO (Last In, First Out) principle.",

        points: [
            "Insertion is called push.",
            "Deletion is called pop.",
            "The top element can be viewed using peek.",
            "The last inserted element is removed first.",
            "Stacks are used in recursion and expression evaluation."
        ],

        example:
            "A stack of plates is a simple real-world example of LIFO.",

        examTip:
            "Stack = LIFO = Last In, First Out."
    },


    "queue": {

        title: "Queue",

        definition:
            "A queue is a linear data structure that follows the FIFO (First In, First Out) principle.",

        points: [
            "Insertion is called enqueue.",
            "Deletion is called dequeue.",
            "The first inserted element is removed first.",
            "Queues are used in scheduling.",
            "Queues are also used in printer and network systems."
        ],

        example:
            "People standing in a line at a ticket counter form a real-world example of a queue.",

        examTip:
            "Queue = FIFO = First In, First Out."
    },


    // =====================================
    // SOFTWARE ENGINEERING
    // =====================================

    "software engineering": {

        title: "Software Engineering",

        definition:
            "Software engineering is the systematic approach to designing, developing, testing and maintaining software.",

        points: [
            "It focuses on software quality.",
            "It uses systematic development methods.",
            "It includes requirements analysis.",
            "It includes design, coding and testing.",
            "It also includes maintenance."
        ],

        example:
            "Developing a college management system using requirements, design, coding, testing and maintenance is a software engineering process.",

        examTip:
            "Remember the major stages: Requirements → Design → Coding → Testing → Maintenance."
    },


    // =====================================
    // COMPUTER FUNDAMENTALS
    // =====================================

    "computer fundamentals": {

        title: "Computer Fundamentals",

        definition:
            "Computer fundamentals cover the basic concepts of computers, including hardware, software, data processing and computer operations.",

        points: [
            "Hardware refers to physical computer components.",
            "Software refers to programs and instructions.",
            "CPU processes instructions.",
            "Memory stores data and instructions.",
            "Input devices provide data.",
            "Output devices display results."
        ],

        example:
            "Keyboard is an input device, CPU processes data, and monitor is an output device.",

        examTip:
            "Remember: Input → Processing → Output."
    }

};


// =========================================
// SEARCH KNOWLEDGE BASE
// =========================================

function findKnowledge(topic) {

    const searchText =
        topic.toLowerCase().trim();


    // Exact match

    if (studyKnowledge[searchText]) {

        return studyKnowledge[searchText];

    }


    // Partial match

    const keys =
        Object.keys(studyKnowledge);


    for (let key of keys) {

        if (
            searchText.includes(key) ||
            key.includes(searchText)
        ) {

            return studyKnowledge[key];

        }

    }


    // No match

    return null;

}