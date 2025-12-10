🧠 How JavaScript Code Executes (Simple & Interview Version)
⚙️ Step 1: Parsing Phase

Before JavaScript runs your code, let first understands it.

! 🔹 Lexical Analysis (Tokenizing)

The code is broken into small pieces called tokens
Example:

let x = 5;

→ tokens: let, x, =, 5, ;

! 🔹 Syntax Analysis (Parsing)

The engine checks if the tokens form valid syntax.

Then it creates an AST (Abstract Syntax Tree) — a structure showing how your code is organized.

⚡ Step 2: Compilation Phase (JIT - Just-In-Time)

JavaScript engines (like V8) don’t just interpret, they compile your code.

The code is converted into bytecode or machine code for faster execution.

JIT compilation means:
The engine compiles while running the code and keeps optimizing it based on how often parts of code are used.

🟢 This makes JavaScript much faster.

🚀 Step 3: Execution Phase
a) Creation Phase

Before running any line, the engine prepares:

Creates the Global Object (window or global)

Sets up this

Allocates memory for variables and functions

Performs hoisting

var → undefined

function → stored with full definition

let / const → memory reserved (but not usable yet)

b) Execution Phase

Now, code runs line-by-line:

Variables get their real values

Functions are executed

Each function call creates a new execution context, which is managed by the Call Stack

🧩 Important Parts Inside the JS Engine
1️⃣ Call Stack

Keeps track of where the program currently is.

Each time a function runs → a new execution context is added to the stack.

When the function ends → it’s removed from the stack.
🌀 Rule: Last In, First Out (LIFO)

Example:

function a() { b(); }
function b() { console.log("Hi"); }
a();

🧱 Stack order:

global()

a()

b()
→ then b() finishes, removed → a() removed → only global remains.

2️⃣ Heap Memory

A large area in memory for storing objects, arrays, and functions (dynamic data).

JavaScript’s garbage collector automatically removes unused memory.

Think of it as:
📦 “A storage room” where data lives, while the call stack is the “to-do list” for what to run.

🌍 JavaScript Runtime Environment (Beyond the Engine)

JavaScript itself is single-threaded, meaning it runs one line at a time.
But browsers (and Node.js) add extra tools to handle async tasks.

These tools work with the JS engine.

3️⃣ Web APIs

Provided by browsers (or Node.js APIs in backend).

Handle async tasks like:

setTimeout

DOM events

HTTP requests (fetch)

File system operations

These run outside the JS engine.

Example:

setTimeout(() => console.log("Timer done"), 1000);

→ setTimeout handled by Web API, not by JS engine.

4️⃣ Task Queue (Macrotask Queue)

After Web APIs finish their work (like timer or event),
the callback function goes to the Task Queue waiting to be executed.

Examples:
setTimeout, setInterval, DOM events, etc.

5️⃣ Microtask Queue

Stores callbacks from Promises or MutationObservers.

Microtasks have higher priority than macrotasks.

Example:

setTimeout(() => console.log("Timeout"), 0);
Promise.resolve().then(() => console.log("Promise"));

✅ Output:

Promise
Timeout

Because microtask queue (Promise) runs before macrotask queue (Timeout).

6️⃣ Event Loop

The Event Loop connects everything together.
It continuously checks:

Is the Call Stack empty?
→ If yes, move tasks from queues to the stack.

First, run all microtasks (Promise jobs).

Then, run one macrotask (like setTimeout callback).

Repeat forever.

🌀 This is what makes JavaScript asynchronous but single-threaded.

🧾 Final Summary (Interview Answer)

“When JavaScript runs, it first parses the code into tokens and builds an AST. Then it compiles it to bytecode using JIT for performance. During execution, the engine creates a global execution context and manages functions using a call stack (LIFO). Objects and data live in the heap memory. For async operations, browsers provide Web APIs. Once those APIs finish, callbacks go into the Task Queue or Microtask Queue. The Event Loop constantly checks if the call stack is empty — if it is, it moves microtasks first, then macrotasks, ensuring non-blocking asynchronous execution.”

✅ In one line (for interviews):

“JavaScript runs single-threaded using a call stack for execution, heap for memory, and event loop to handle async code using Web APIs, microtask queue, and task queue.”
