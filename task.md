<!-- Part1: Node Internals -->

# What is the Node.js Event Loop ?

The Node.js Event Loop is the mechanism that allows Node.js to handle multiple operations (especially asynchronous operations) without blocking the main thread.

# What is Libuv and What Role Does It Play in Node.js?

Libuv is a C library used by Node.js to provide the Event Loop, asynchronous I/O operations, and a thread pool. It allows Node.js to handle operations like file system access and networking without blocking the main JavaScript thread. It also provides cross-platform support.

# How Does Node.js Handle Asynchronous Operations Under the Hood

The main idea: Node.js doesn't wait for an asynchronous operation to finish. It delegates the work to the appropriate system, continues executing other JavaScript code, and executes the callback when the operation is ready.
with event loop and threadpool

# What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?

Call Stack: Executes JavaScript functions.
Event Queue: Holds callbacks waiting for execution.
Event Loop: Checks whether the Call Stack is available and coordinates callback execution.

# What is the Node.js Thread Pool and How to Set the Thread Pool Size?

The Node.js Thread Pool is provided by Libuv. It allows Node.js to execute certain asynchronous operations, such as file system operations, cryptographic operations, and DNS lookups, in background worker threads without blocking the main JavaScript thread.

By default, the Thread Pool contains 4 worker threads. We can change its size using the UV_THREADPOOL_SIZE environment

# How Does Node.js Handle Blocking and Non-Blocking Code Execution?

Node.js executes JavaScript on a single main thread. Blocking operations prevent the thread from executing other tasks
until the current operation finishes. Non-blocking operations allow Node.js to delegate work to Libuv or the operating
system and continue executing other JavaScript code. When the operation completes, its callback becomes eligible for
execution through the Event Loop. This makes Node.js efficient for handling multiple concurrent I/O operations.
